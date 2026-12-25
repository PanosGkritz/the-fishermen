import Link from 'next/link'
import type { ReactNode } from 'react'

import { cleanText } from '@/app/lib/format'
import type { SanityImage } from '@/sanity/lib/image'

import { ArticleRow, Thumbnail, container, displayTitle, type Entry } from './story'

export type Player = {
  _id: string
  name: string
  slug: string
  club?: string
  league?: string
  primaryPosition?: string
  photo?: SanityImage
}

export function PageHeader({ title, children }: { title: string; children?: ReactNode }) {
  return (
    <header className={`${container} pb-10 pt-4 md:pb-14 md:pt-9`}>
      <h1 className={`${displayTitle} text-[clamp(52px,14vw,72px)] leading-[0.9] md:text-[clamp(64px,7.4vw,108px)]`}>
        {title}
      </h1>
      {children && (
        <p className="mt-5 max-w-[56ch] text-[17px] leading-relaxed text-soft md:text-[19px]">
          {children}
        </p>
      )}
    </header>
  )
}

export function Tabs({
  label,
  items,
  current,
}: {
  label: string
  items: { href: string; label: string }[]
  current: string
}) {
  return (
    <nav aria-label={label} className="mb-8 flex flex-wrap gap-2.5 md:mb-10">
      {items.map((item) => (
        <Link
          key={item.href}
          href={item.href}
          aria-current={item.href === current ? 'page' : undefined}
          className="rounded-full border border-[#4a5a78] px-[18px] py-2.5 font-medium transition-colors hover:border-chalk aria-[current=page]:border-chalk aria-[current=page]:bg-chalk aria-[current=page]:text-navy"
        >
          {item.label}
        </Link>
      ))}
    </nav>
  )
}

export function EmptyNote({ children }: { children: ReactNode }) {
  return (
    <p className="max-w-[56ch] border-t border-line pt-6 text-[17px] leading-relaxed text-soft [&_a]:text-chalk [&_a]:underline [&_a]:underline-offset-4">
      {children}
    </p>
  )
}

export function ArticleList({ entries, empty }: { entries: Entry[]; empty: ReactNode }) {
  if (!entries.length) return <EmptyNote>{empty}</EmptyNote>

  return (
    <>
      <h2 className="sr-only">Άρθρα</h2>
      <ul>
        {entries.map((entry) => (
          <ArticleRow key={entry._id} entry={entry} />
        ))}
      </ul>
    </>
  )
}

export const cardGrid = 'grid gap-x-8 gap-y-12 sm:grid-cols-2 lg:grid-cols-3'

export function playerLine(player: Pick<Player, 'primaryPosition' | 'club' | 'league'>) {
  return [player.primaryPosition, player.club, player.league].map(cleanText).filter(Boolean).join(', ')
}

export function PlayerCard({ player }: { player: Player }) {
  return (
    <li>
      <Link href={`/scouting/players/${player.slug}`} className="group block">
        <Thumbnail image={player.photo} width={800} height={900} className="mb-[18px] aspect-[8/9]" />
        <h3 className="text-balance font-display text-[32px] font-bold leading-[1.02] decoration-2 underline-offset-[5px] group-hover:underline md:text-4xl md:leading-[1.02]">
          {cleanText(player.name)}
        </h3>
        <p className="mt-1.5 text-muted">{playerLine(player)}</p>
      </Link>
    </li>
  )
}

export function PlayerLink({ player }: { player?: Partial<Player> | null }) {
  if (!player?.name) return null

  return (
    <p className="text-muted">
      {player.slug ? (
        <Link
          href={`/scouting/players/${player.slug}`}
          className="font-semibold text-chalk underline underline-offset-4"
        >
          {cleanText(player.name)}
        </Link>
      ) : (
        <span className="font-semibold text-chalk">{cleanText(player.name)}</span>
      )}
      <span className="block">{playerLine(player)}</span>
    </p>
  )
}

export function Facts({ items }: { items: [label: string, value?: string | number | null][] }) {
  const known = items.filter(([, value]) => value)
  if (!known.length) return null

  return (
    <dl>
      {known.map(([label, value]) => (
        <div key={label} className="flex justify-between gap-6 border-t border-line py-3">
          <dt className="text-muted">{label}</dt>
          <dd className="text-right font-semibold text-chalk">{value}</dd>
        </div>
      ))}
    </dl>
  )
}
