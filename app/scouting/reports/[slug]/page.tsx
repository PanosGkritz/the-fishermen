import type { Metadata } from 'next'
import { notFound } from 'next/navigation'
import { Suspense } from 'react'
import type { PortableTextBlock } from '@portabletext/react'

import { ArticleBody, ReadNext, prose } from '@/app/components/ArticleBody'
import { Facts, PlayerLink, type Player } from '@/app/components/listing'
import {
  EntryMeta,
  PageFallback,
  StoryHeader,
  VideoLink,
  leadPhoto,
  shortTitle,
  type Entry,
} from '@/app/components/story'
import { cleanText } from '@/app/lib/format'
import { pageMetadata } from '@/app/lib/metadata'
import { fetchContent, publishedSlugs } from '@/sanity/lib/fetch'
import { scoutingReportBySlugQuery } from '@/sanity/lib/queries'

type Report = Entry & {
  lastWatchedMatch?: string
  season?: string
  strengths?: string[]
  weaknesses?: string[]
  developmentAreas?: string[]
  roleFit?: string
  recommendation?: string
  ratings?: { technical?: number; tactical?: number; physical?: number; mental?: number }
  videoUrl?: string
  body?: PortableTextBlock[]
  player?: Player
}

type PageProps = { params: Promise<{ slug: string }> }

function ListSection({ title, items }: { title: string; items?: string[] }) {
  const lines = items?.map(cleanText).filter(Boolean)
  if (!lines?.length) return null

  return (
    <>
      <h2>{title}</h2>
      <ul>
        {lines.map((line, index) => (
          <li key={index}>{line}</li>
        ))}
      </ul>
    </>
  )
}

function TextSection({ title, text }: { title: string; text?: string }) {
  const lines = text?.split('\n').map(cleanText).filter(Boolean)
  if (!lines?.length) return null

  return (
    <>
      <h2>{title}</h2>
      {/* Μια σύντομη γραμμή που τελειώνει σε «:» είναι υπότιτλος. */}
      {lines.map((line, index) =>
        line.length <= 60 && line.endsWith(':') ? (
          <h3 key={index}>{line.slice(0, -1)}</h3>
        ) : (
          <p key={index}>{line}</p>
        ),
      )}
    </>
  )
}

const score = (value?: number) => (value == null ? undefined : `${value}/10`)

const getReport = (slug: string) => fetchContent<Report | null>(scoutingReportBySlugQuery, { slug })

export const generateStaticParams = () => publishedSlugs('scoutingReport')

export async function generateMetadata({ params }: PageProps): Promise<Metadata> {
  const { slug } = await params
  const report = await getReport(slug)
  if (!report) return {}

  return pageMetadata({
    title: `${shortTitle(report)}: scouting report`,
    description: report.excerpt,
    path: `/scouting/reports/${slug}`,
    image: report.mainImage,
    publishedAt: report.publishedAt,
  })
}

async function ReportContent({ params }: PageProps) {
  const { slug } = await params
  const report = await getReport(slug)

  if (!report) notFound()

  return (
    <>
      <article>
        <StoryHeader
          entry={{ title: shortTitle(report), excerpt: report.excerpt }}
          meta={<EntryMeta entry={report} />}
          photo={leadPhoto(report.mainImage)}
        >
          <PlayerLink player={report.player} />
        </StoryHeader>

        <ArticleBody body={report.body} />

        <div className={`${prose} mt-12`}>
          <Facts
            items={[
              ['Season', report.season],
              ['Last watched match', report.lastWatchedMatch],
              ['Technical', score(report.ratings?.technical)],
              ['Tactical', score(report.ratings?.tactical)],
              ['Physical', score(report.ratings?.physical)],
              ['Mental', score(report.ratings?.mental)],
            ]}
          />
          <ListSection title="Strengths" items={report.strengths} />
          <ListSection title="Weaknesses" items={report.weaknesses} />
          <ListSection title="Development areas" items={report.developmentAreas} />
          <TextSection title="Role fit" text={report.roleFit} />
          <TextSection title="Recommendation" text={report.recommendation} />
        </div>
        <VideoLink href={report.videoUrl} />
      </article>
      <ReadNext currentSlug={slug} />
    </>
  )
}

export default function ScoutingReportPage({ params }: PageProps) {
  return (
    <main>
      <Suspense fallback={<PageFallback />}>
        <ReportContent params={params} />
      </Suspense>
    </main>
  )
}
