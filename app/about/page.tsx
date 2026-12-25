import Link from 'next/link'

import { email, socialLinks } from '../components/navigation'
import { button, container, displayTitle } from '../components/story'
import { pageMetadata } from '@/app/lib/metadata'

export const metadata = pageMetadata({
  title: 'About',
  path: '/about',
  description:
    'Ποιοι είμαστε: ανεξάρτητη ανάλυση, scouting και τεκμηριωμένες μεταγραφικές προτάσεις για το ποδόσφαιρο.',
})

const areas = [
  {
    href: '/analysis',
    title: 'Analysis',
    text: 'Κατανόηση της τακτικής δομής, της συμπεριφοράς των ομάδων και των στιγμών που αλλάζουν την εξέλιξη ενός αγώνα.',
  },
  {
    href: '/scouting',
    title: 'Scouting',
    text: 'Κοιτάζουμε πέρα από τα στατιστικά για να κατανοήσουμε τους αγωνιστικούς ρόλους, τη συμπεριφορά, τα δυνατά σημεία και τις προοπτικές των παικτών.',
  },
  {
    href: '/recruitment',
    title: 'Recruitment',
    text: 'Συνδέουμε τα προφίλ των παικτών με την αγωνιστική ταυτότητα των ομάδων, τις τακτικές τους ανάγκες και τον μακροπρόθεσμο σχεδιασμό της στελέχωσής τους.',
  },
]

const text = 'max-w-[60ch] space-y-5 text-[17px] leading-relaxed text-soft md:text-[19px]'
const heading = `${displayTitle} text-[clamp(42px,4.7vw,68px)] leading-[0.9]`

export default function AboutPage() {
  return (
    <main>
      <header
        className={`${container} grid items-center gap-x-16 gap-y-10 pb-16 pt-4 md:grid-cols-[1.45fr_1fr] md:pb-22 md:pt-9`}
      >
        <div>
          <h1
            className={`${displayTitle} text-[clamp(52px,14vw,72px)] leading-[0.9] md:text-[clamp(64px,7.4vw,108px)]`}
          >
            About us
          </h1>
          <div className={`${text} mt-6`}>
            <p>
              Εδώ δεν περιοριζόμαστε απλώς στην αναπαραγωγή ειδήσεων. Αναλύουμε ποδοσφαιριστές που
              αξίζει να παρακολουθήσεις, προτείνουμε λύσεις σε ομάδες που αναζητούν συγκεκριμένα
              αγωνιστικά χαρακτηριστικά και αναδεικνύουμε ευκαιρίες στην αγορά μεταγραφών.
            </p>
            <p>
              Στόχος μας είναι να συνδέουμε τις ανάγκες των ομάδων με τους κατάλληλους
              ποδοσφαιριστές, μέσα από το scouting, την ανάλυση και την ποδοσφαιρική λογική.
            </p>
            <p>
              Αν αγαπάς το scouting και τις έξυπνες, τεκμηριωμένες μεταγραφικές προτάσεις,
              ακολούθησέ μας.
            </p>
          </div>
        </div>
        <img
          src="/THEFSRMEN.jpg"
          alt="Το σήμα του THE FISHERMEN: ένας scout ψαρεύει μια μπάλα από τη βάρκα του"
          width={981}
          height={981}
          className="mx-auto h-auto w-full max-w-[420px] rounded-full"
        />
      </header>

      <section className="bg-raised py-14 md:py-20">
        <div className={`${container} grid gap-x-16 gap-y-6 md:grid-cols-2`}>
          <h2 className={heading}>Ανακαλύπτοντας όσα οι άλλοι δεν προσέχουν.</h2>
          <div className={text}>
            <p>
              Δεν είναι μόνο τα αποτελέσματα, οι σχηματισμοί και τα στατιστικά που καθορίζουν το
              ποδόσφαιρο. Πίσω από κάθε ομάδα υπάρχει μια δομή. Πίσω από κάθε ποδοσφαιριστή, ένας
              ρόλος. Και πίσω από κάθε απόφαση στελέχωσης, ένας συγκεκριμένος λόγος.
            </p>
            <p>
              Το THE FISHERMEN εξερευνά αυτές τις λεπτομέρειες μέσα από την τακτική ανάλυση, το
              scouting και τη φιλοσοφία της στελέχωσης ομάδων, από τον αγωνιστικό χώρο μέχρι τη
              μεταγραφική αγορά.
            </p>
          </div>
        </div>
      </section>

      <section className={`${container} py-14 md:py-20`}>
        <h2 className={`${heading} mb-8`}>What we do</h2>
        <ul>
          {areas.map((area) => (
            <li key={area.href} className="border-t border-line">
              <Link
                href={area.href}
                className="group grid gap-x-16 gap-y-2 py-6 md:grid-cols-[1fr_2fr] md:py-8"
              >
                <h3 className="font-display text-4xl font-bold leading-none decoration-2 underline-offset-[5px] group-hover:underline md:text-5xl">
                  {area.title}
                </h3>
                <p className="max-w-[60ch] text-[17px] leading-relaxed text-soft">{area.text}</p>
              </Link>
            </li>
          ))}
        </ul>
      </section>

      <section className={`${container} pb-16 md:pb-26`}>
        <h2 className={heading}>Το ποδόσφαιρο κρίνεται στις λεπτομέρειες.</h2>
        <p className="mb-8 mt-5 max-w-[56ch] text-[17px] leading-relaxed text-soft md:text-[19px]">
          Εμείς είμαστε εδώ για να τις ανακαλύψουμε. Για ερωτήσεις, συνεργασίες ή συζητήσεις γύρω από
          το ποδόσφαιρο, επικοινώνησε μαζί μας.
        </p>
        <ul className="flex flex-wrap gap-3">
          <li>
            <a href={`mailto:${email}`} className={`${button} bg-chalk text-navy`}>
              Στείλε email
            </a>
          </li>
          {socialLinks.map((social) => (
            <li key={social.label}>
              <a href={social.href} target="_blank" rel="noopener noreferrer" className={button}>
                {social.label}
              </a>
            </li>
          ))}
        </ul>
      </section>
    </main>
  )
}
