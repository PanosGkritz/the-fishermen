import type { Metadata } from 'next'

import { RecruitmentPage } from './RecruitmentPage'

export const metadata: Metadata = { title: 'Recruitment' }

export default function Page() {
  return (
    <RecruitmentPage title="Recruitment" category="recruitmentAnalysis" href="/recruitment">
      Αποφάσεις στελέχωσης ομάδων με βάση την τακτική συμβατότητα, τις ανάγκες του ρόστερ και
      μια ξεκάθαρη αγωνιστική ταυτότητα.
    </RecruitmentPage>
  )
}
