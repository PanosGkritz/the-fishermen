import Link from 'next/link'

import { PageHeader, PlayerCard, cardGrid, type Player } from '@/app/components/listing'
import {
  ScoutingCard,
  SectionHead,
  button,
  container,
  displayTitle,
  type Entry,
} from '@/app/components/story'
import { pageMetadata } from '@/app/lib/metadata'
import { fetchContent } from '@/sanity/lib/fetch'
import {
  featuredPlayersQuery,
  playerAnalysisListQuery,
  scoutingReportsQuery,
} from '@/sanity/lib/queries'

export const metadata = pageMetadata({
  title: 'Scouting',
  path: '/scouting',
  description:
    'Προφίλ παικτών, scouting reports και ανάλυση αγωνιστικού ρόλου.',
})

export default async function ScoutingPage() {
  const [reports, analyses, players] = await Promise.all([
    fetchContent<Entry[]>(scoutingReportsQuery),
    fetchContent<Entry[]>(playerAnalysisListQuery),
    fetchContent<Player[]>(featuredPlayersQuery),
  ])
  const sections = [
    { title: 'Scouting reports', href: '/scouting/reports', link: 'Όλα τα reports', entries: reports },
    { title: 'Player analysis', href: '/scouting/player-analysis', link: 'Όλες οι αναλύσεις', entries: analyses },
  ]

  return (
    <main>
      <PageHeader title="Scouting">
        Προφίλ παικτών, ανάλυση αγωνιστικού ρόλου και οι λεπτομέρειες που βοηθούν στον εντοπισμό
        ταλέντων πριν τα ανακαλύψουν όλοι οι υπόλοιποι.
      </PageHeader>

      {sections.map(
        ({ entries, ...head }) =>
          entries.length > 0 && (
            <section key={head.href} className={`${container} pb-16 md:pb-22`}>
              <SectionHead {...head} />
              <ul className={cardGrid}>
                {entries.slice(0, 3).map((entry) => (
                  <ScoutingCard key={entry._id} entry={entry} />
                ))}
              </ul>
            </section>
          ),
      )}

      {players.length > 0 && (
        <section className="bg-raised py-14 md:py-20">
          <div className={container}>
            <SectionHead title="Players" href="/scouting/players" link="Όλοι οι παίκτες" />
            <ul className={cardGrid}>
              {players.map((player) => (
                <PlayerCard key={player._id} player={player} />
              ))}
            </ul>
          </div>
        </section>
      )}

      <section className={`${container} py-16 md:py-26`}>
        <h2 className={`${displayTitle} text-[clamp(42px,4.7vw,68px)] leading-[0.9]`}>
          Κοιτάμε τον παίκτη πίσω από τα νούμερα.
        </h2>
        <p className="mt-6 max-w-[56ch] text-[17px] leading-relaxed text-soft md:text-[19px]">
          Ο ρόλος, το πλαίσιο, η συμπεριφορά και οι αποφάσεις μετράνε. Οι αριθμοί λένε ένα μέρος της
          ιστορίας. Το ποδόσφαιρο λέει το υπόλοιπο.
        </p>
        <p className="mt-8">
          <Link href="/report-packages" className={button}>
            Θέλω report για μένα
          </Link>
        </p>
      </section>
    </main>
  )
}
