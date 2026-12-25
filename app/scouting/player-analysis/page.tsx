import FilterableGrid from '@/app/components/FilterableGrid'
import { EmptyNote, PageHeader, cardGrid, type Player } from '@/app/components/listing'
import { ScoutingCard, container, type Entry } from '@/app/components/story'
import { pageMetadata } from '@/app/lib/metadata'
import { fetchContent } from '@/sanity/lib/fetch'
import { playerAnalysisListQuery } from '@/sanity/lib/queries'

export const metadata = pageMetadata({
  title: 'Player analysis',
  path: '/scouting/player-analysis',
  description:
    'Σε βάθος ανάλυση των χαρακτηριστικών και των εμφανίσεων των παικτών.',
})

type PlayerAnalysis = Entry & { analysisType?: string; player?: Pick<Player, 'name' | 'club'> }

const types = [
  { value: 'playingStyle', label: 'Playing style' },
  { value: 'tactical', label: 'Tactical analysis' },
  { value: 'technical', label: 'Technical analysis' },
  { value: 'matchBased', label: 'Match analysis' },
]

export default async function PlayerAnalysisPage() {
  const analyses = await fetchContent<PlayerAnalysis[]>(playerAnalysisListQuery)

  return (
    <main>
      <PageHeader title="Player analysis">
        Σε βάθος ανάλυση των χαρακτηριστικών των παικτών, των τεχνικών τους ικανοτήτων, της τακτικής
        τους συμπεριφοράς και των εμφανίσεών τους στους αγώνες.
      </PageHeader>
      <div className={`${container} pb-14 md:pb-22`}>
        {analyses.length ? (
          <>
            <h2 className="sr-only">Αναλύσεις</h2>
            <FilterableGrid
              searchLabel="Αναζήτηση παίκτη ή ομάδας"
              types={types}
              className={cardGrid}
              items={analyses.map((analysis) => ({
                key: analysis._id,
                text: `${analysis.title} ${analysis.player?.name ?? ''} ${analysis.player?.club ?? ''}`,
                type: analysis.analysisType,
                card: <ScoutingCard entry={analysis} />,
              }))}
            />
          </>
        ) : (
          <EmptyNote>Οι πρώτες αναλύσεις παικτών ετοιμάζονται.</EmptyNote>
        )}
      </div>
    </main>
  )
}
