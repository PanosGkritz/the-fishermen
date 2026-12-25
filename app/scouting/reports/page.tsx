import { EmptyNote, PageHeader, cardGrid } from '@/app/components/listing'
import { ScoutingCard, container, type Entry } from '@/app/components/story'
import { pageMetadata } from '@/app/lib/metadata'
import { fetchContent } from '@/sanity/lib/fetch'
import { scoutingReportsQuery } from '@/sanity/lib/queries'

export const metadata = pageMetadata({
  title: 'Scouting reports',
  path: '/scouting/reports',
  description:
    'Αναλυτικές αξιολογήσεις παικτών, τεχνικές παρατηρήσεις και συμπεράσματα scouting.',
})

export default async function ScoutingReportsPage() {
  const reports = await fetchContent<Entry[]>(scoutingReportsQuery)

  return (
    <main>
      <PageHeader title="Scouting reports">
        Αναλυτικές αξιολογήσεις παικτών, τεχνικές παρατηρήσεις και συμπεράσματα scouting.
      </PageHeader>
      <div className={`${container} pb-14 md:pb-22`}>
        {reports.length ? (
          <>
            <h2 className="sr-only">Reports</h2>
            <ul className={cardGrid}>
              {reports.map((report) => (
                <ScoutingCard key={report._id} entry={report} />
              ))}
            </ul>
          </>
        ) : (
          <EmptyNote>Τα πρώτα scouting reports ετοιμάζονται.</EmptyNote>
        )}
      </div>
    </main>
  )
}
