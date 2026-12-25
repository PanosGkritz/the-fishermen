import { notFound } from 'next/navigation'
import { Suspense } from 'react'
import type { PortableTextBlock } from '@portabletext/react'

import { ArticleBody, ReadNext } from '@/app/components/ArticleBody'
import { PlayerLink, type Player } from '@/app/components/listing'
import {
  EntryMeta,
  PageFallback,
  StoryHeader,
  VideoLink,
  leadPhoto,
  type Entry,
} from '@/app/components/story'
import { client } from '@/sanity/lib/client'
import { playerAnalysisBySlugQuery } from '@/sanity/lib/queries'

type PlayerAnalysis = Entry & {
  videoUrl?: string
  body?: PortableTextBlock[]
  player?: Player
}

type PageProps = { params: Promise<{ slug: string }> }

async function PlayerAnalysisContent({ params }: PageProps) {
  const { slug } = await params
  const analysis = await client.fetch<PlayerAnalysis | null>(playerAnalysisBySlugQuery, { slug })

  if (!analysis) notFound()

  return (
    <>
      <article>
        <StoryHeader
          entry={analysis}
          meta={<EntryMeta entry={analysis} />}
          photo={leadPhoto(analysis.mainImage)}
        >
          <PlayerLink player={analysis.player} />
        </StoryHeader>
        <ArticleBody body={analysis.body} />
        <VideoLink href={analysis.videoUrl} />
      </article>
      <ReadNext currentSlug={slug} />
    </>
  )
}

export default function PlayerAnalysisDetailPage({ params }: PageProps) {
  return (
    <main>
      <Suspense fallback={<PageFallback />}>
        <PlayerAnalysisContent params={params} />
      </Suspense>
    </main>
  )
}
