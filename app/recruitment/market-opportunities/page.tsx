import { RecruitmentPage } from '../RecruitmentPage'
import { pageMetadata } from '@/app/lib/metadata'

export const metadata = pageMetadata({
  title: 'Market opportunities',
  path: '/recruitment/market-opportunities',
  description:
    'Παίκτες και ευκαιρίες στην αγορά μεταγραφών που αξίζει να προσέξουν οι ομάδες.',
})

export default function Page() {
  return (
    <RecruitmentPage
      title="Market opportunities"
      category="marketOpportunities"
      href="/recruitment/market-opportunities"
    >
      Ανακάλυψη υποτιμημένων ταλέντων, παικτών που περνούν απαρατήρητοι και περιπτώσεων που μπορούν
      να προσφέρουν περισσότερα από όσα εκτιμά η αγορά.
    </RecruitmentPage>
  )
}
