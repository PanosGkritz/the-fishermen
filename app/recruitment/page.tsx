import { RecruitmentPage } from './RecruitmentPage'
import { pageMetadata } from '@/app/lib/metadata'

export const metadata = pageMetadata({
  title: 'Recruitment',
  path: '/recruitment',
  description:
    'Αποφάσεις στελέχωσης ομάδων με βάση την τακτική συμβατότητα και τις ανάγκες του ρόστερ.',
})

export default function Page() {
  return (
    <RecruitmentPage title="Recruitment" category="recruitmentAnalysis" href="/recruitment">
      Αποφάσεις στελέχωσης ομάδων με βάση την τακτική συμβατότητα, τις ανάγκες του ρόστερ και
      μια ξεκάθαρη αγωνιστική ταυτότητα.
    </RecruitmentPage>
  )
}
