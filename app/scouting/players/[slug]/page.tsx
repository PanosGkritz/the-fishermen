import type { Metadata } from 'next'
import { notFound } from 'next/navigation'
import { Suspense } from 'react'

import { Facts, cardGrid, playerLine, type Player } from '@/app/components/listing'
import {
  PageFallback,
  ScoutingCard,
  SectionHead,
  StoryHeader,
  container,
  leadPhoto,
  type Entry,
} from '@/app/components/story'
import { cleanText, formatDate } from '@/app/lib/format'
import { pageMetadata } from '@/app/lib/metadata'
import { fetchContent, publishedSlugs } from '@/sanity/lib/fetch'
import { playerProfileBySlugQuery } from '@/sanity/lib/queries'

type PlayerProfile = Player & {
  secondaryPositions?: string[]
  dateOfBirth?: string
  nationality?: string
  preferredFoot?: string
  heightCm?: number
  lastScoutedAt?: string
  profileNotes?: string
  entries: Entry[]
}

type PageProps = { params: Promise<{ slug: string }> }

const feet: Record<string, string> = { right: 'Δεξί', left: 'Αριστερό', both: 'Και τα δύο' }

const getPlayer = (slug: string) => fetchContent<PlayerProfile | null>(playerProfileBySlugQuery, { slug })

export const generateStaticParams = () => publishedSlugs('player')

export async function generateMetadata({ params }: PageProps): Promise<Metadata> {
  const { slug } = await params
  const player = await getPlayer(slug)
  if (!player) return {}

  return pageMetadata({
    title: player.name,
    description: player.profileNotes || `Προφίλ παίκτη: ${playerLine(player)}`,
    path: `/scouting/players/${slug}`,
    image: player.photo,
  })
}

async function PlayerContent({ params }: PageProps) {
  const { slug } = await params
  const player = await getPlayer(slug)

  if (!player) notFound()

  return (
    <>
      <StoryHeader
        entry={{ title: player.name, excerpt: player.profileNotes }}
        meta={
          <p className="text-[15px] text-muted">
            <span className="mr-3 font-semibold text-chalk">Player profile</span>
            {playerLine(player)}
          </p>
        }
        photo={leadPhoto(player.photo)}
      >
        <div className="max-w-[48ch]">
          <Facts
            items={[
              ['Nationality', cleanText(player.nationality)],
              ['Date of birth', player.dateOfBirth && formatDate(player.dateOfBirth)],
              ['Height', player.heightCm && `${player.heightCm} cm`],
              ['Preferred foot', feet[player.preferredFoot ?? '']],
              ['Other positions', player.secondaryPositions?.map(cleanText).join(', ')],
              ['Last scouted', player.lastScoutedAt && formatDate(player.lastScoutedAt)],
            ]}
          />
        </div>
      </StoryHeader>

      {player.entries.length > 0 && (
        <section className={`${container} pb-14 md:pb-22`}>
          <SectionHead title="Reports & analysis" href="/scouting" link="Όλο το scouting" />
          <ul className={cardGrid}>
            {player.entries.map((entry) => (
              <ScoutingCard key={entry._id} entry={entry} />
            ))}
          </ul>
        </section>
      )}
    </>
  )
}

export default function PlayerPage({ params }: PageProps) {
  return (
    <main>
      <Suspense fallback={<PageFallback />}>
        <PlayerContent params={params} />
      </Suspense>
    </main>
  )
}
