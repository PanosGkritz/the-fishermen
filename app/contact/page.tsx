import Link from 'next/link'

import { PageHeader } from '../components/listing'
import { email, socialLinks } from '../components/navigation'
import { button, container } from '../components/story'
import ContactForm from './ContactForm'
import { pageMetadata } from '@/app/lib/metadata'

export const metadata = pageMetadata({
  title: 'Contact',
  path: '/contact',
  description:
    'Επικοινώνησε μαζί μας για ερωτήσεις, συνεργασίες ή ένα scouting report.',
})

const heading = 'font-display text-[32px] font-bold leading-[1.02] md:text-4xl'

export default function ContactPage() {
  return (
    <main>
      <PageHeader title="Contact">
        Για ερωτήσεις, συνεργασίες ή συζητήσεις γύρω από το ποδόσφαιρο, θα χαρούμε να επικοινωνήσεις
        μαζί μας.
      </PageHeader>

      <div className={`${container} grid gap-14 pb-16 md:grid-cols-[1fr_1.35fr] md:gap-16 md:pb-24`}>
        <div className="space-y-12">
          <section>
            <h2 className={heading}>Email και social</h2>
            <a
              href={`mailto:${email}`}
              className="mt-4 inline-block break-all text-[19px] font-semibold underline underline-offset-4"
            >
              {email}
            </a>
            <ul className="mt-6 flex flex-wrap gap-3">
              {socialLinks.map((social) => (
                <li key={social.label}>
                  <a href={social.href} target="_blank" rel="noopener noreferrer" className={button}>
                    {social.label}
                  </a>
                </li>
              ))}
            </ul>
          </section>
          <section>
            <h2 className={heading}>Θέλεις scouting report;</h2>
            <p className="mb-6 mt-3 max-w-[44ch] text-[17px] leading-relaxed text-soft">
              Δες πρώτα τα πακέτα για παίκτες και ατζέντηδες.
            </p>
            <Link href="/report-packages" className={button}>
              Δες τα πακέτα
            </Link>
          </section>
        </div>

        <section>
          <h2 className={`${heading} mb-6`}>Στείλε μας μήνυμα</h2>
          <ContactForm />
        </section>
      </div>
    </main>
  )
}
