import type { Metadata } from 'next'

import FilterableGrid from '@/app/components/FilterableGrid'
import { EmptyNote, PageHeader, PlayerCard, cardGrid, type Player } from '@/app/components/listing'
import { container } from '@/app/components/story'
import { fetchContent } from '@/sanity/lib/fetch'
import { playerProfilesQuery } from '@/sanity/lib/queries'

export const metadata: Metadata = { title: 'Player profiles' }

export default async function PlayerProfilesPage() {
  const players = await fetchContent<Player[]>(playerProfilesQuery)

  return (
    <main>
      <PageHeader title="Player profiles">
        Λεπτομερές scouting παικτών, τεχνικές και τακτικές αξιολογήσεις, δυνατά και αδύναμα σημεία,
        καθώς και καταλληλότητα για συγκεκριμένους αγωνιστικούς ρόλους.
      </PageHeader>
      <div className={`${container} pb-14 md:pb-22`}>
        {players.length ? (
          <>
            <h2 className="sr-only">Παίκτες</h2>
            <FilterableGrid
              searchLabel="Αναζήτηση παίκτη ή ομάδας"
              className={cardGrid}
              items={players.map((player) => ({
                key: player._id,
                text: `${player.name} ${player.club ?? ''}`,
                card: <PlayerCard player={player} />,
              }))}
            />
          </>
        ) : (
          <EmptyNote>Τα πρώτα προφίλ παικτών ετοιμάζονται.</EmptyNote>
        )}
      </div>
    </main>
  )
}
