import Link from 'next/link'

import { PageHeader } from './components/listing'
import { button, container } from './components/story-styles'

export default function NotFound() {
  return (
    <main>
      <PageHeader title="404">Αυτή η σελίδα δεν υπάρχει ή έχει αλλάξει διεύθυνση.</PageHeader>
      <div className={`${container} flex flex-wrap gap-3 pb-22`}>
        <Link href="/" className={button}>
          Στην αρχική
        </Link>
        <Link href="/analysis" className={button}>
          Όλα τα άρθρα
        </Link>
      </div>
    </main>
  )
}
