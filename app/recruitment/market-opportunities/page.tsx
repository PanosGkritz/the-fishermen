import type { Metadata } from 'next'

import { RecruitmentPage } from '../RecruitmentPage'

export const metadata: Metadata = { title: 'Market opportunities' }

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
