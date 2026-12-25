import { ContactButtons } from '@/app/components/ContactButtons'
import { FishSchool } from '@/app/components/FishSchool'
import { email, socialLinks } from '@/app/components/navigation'
import { container, displayTitle } from '@/app/components/story'

import { PackageArt, type PackageArtKind } from './PackageArt'
import { pageMetadata } from '@/app/lib/metadata'

export const metadata = pageMetadata({
  title: 'Report packages',
  path: '/report-packages',
  description:
    'Προσωπικά scouting reports για παίκτες και ατζέντηδες, από μία σελίδα μέχρι πλήρες report με βίντεο.',
})

const packages: { kind: PackageArtKind; name: string; summary: string; contents: string[] }[] = [
  {
    kind: 'basic',
    name: 'Basic Player Card',
    summary: 'Το προφίλ σου σε μία σελίδα.',
    contents: ['Φωτογραφία και προφίλ', '8 στατιστικά', 'Heatmap', '3 δυνατά σημεία'],
  },
  {
    kind: 'pro',
    name: 'Pro Scouting Report',
    summary: 'Περίπου 7 σελίδες, με όλη την εικόνα σου.',
    contents: [
      'Καριέρα και στατιστικά ανά 90΄',
      'Heatmap και shot map',
      'Φόρμα ανά μήνα',
      'Δυνατά σημεία και τι θέλει βελτίωση',
      'Ρόλος και εκτίμηση',
    ],
  },
  {
    kind: 'premium',
    name: 'Premium',
    summary: 'Το Pro report μαζί με κάθετο βίντεο με τις φάσεις σου.',
    contents: ['Ό,τι έχει το Pro', 'Βίντεο ανάλυσης, έτοιμο για κινητό', 'Spotlight, slow motion και captions'],
  },
  {
    kind: 'video',
    name: 'Μόνο βίντεο',
    summary: 'Το κάθετο βίντεο ανάλυσης, χωρίς το report.',
    contents: ['Οι φάσεις σου σε ένα βίντεο', 'Spotlight, slow motion και captions'],
  },
  {
    kind: 'agent',
    name: 'Πακέτο Agent',
    summary: 'Για ατζέντηδες: 5 Premium, για 5 παίκτες.',
    contents: ['Ένα Pro report για κάθε παίκτη', 'Ένα βίντεο για κάθε παίκτη'],
  },
]

const steps = [
  {
    title: 'Στείλε μας «REPORT»',
    text: 'Στο Instagram ή με email. Γράψε μας ηλικία, ομάδα και θέση, και βίντεο αν έχεις.',
  },
  {
    title: 'Βρίσκουμε το πακέτο',
    text: 'Σου λέμε ποιο σου ταιριάζει, όλες τις λεπτομέρειες και τι υλικό χρειαζόμαστε.',
  },
  {
    title: 'Παίρνεις το report',
    text: 'Σε 48 ώρες από τη στιγμή που έχουμε όλο το υλικό σου. Για το πακέτο Agent, τον χρόνο τον συμφωνούμε μαζί.',
  },
]

const heading = `${displayTitle} text-[42px] leading-none md:text-[52px]`

export default function ReportPackagesPage() {
  return (
    <main>
      <header className="overflow-hidden pb-12 pt-4 md:pb-16 md:pt-9">
        <div className={container}>
          <h1
            className={`${displayTitle} text-[clamp(50px,13.5vw,72px)] leading-[0.9] md:text-[clamp(64px,7.4vw,108px)]`}
          >
            <span className="block">Η θάλασσα έχει πολλά ψάρια.</span>
            <span className="block text-catch">Φρόντισε να ξεχωρίσεις.</span>
          </h1>
        </div>

        <FishSchool className="relative left-1/2 my-9 w-[max(100%,900px)] -translate-x-1/2 md:my-12" />

        <div className={`${container} grid gap-8 md:grid-cols-[1.35fr_1fr] md:items-end md:gap-16`}>
          <div className="max-w-[56ch] space-y-4 text-[17px] leading-relaxed text-soft md:text-[19px]">
            <p className="font-semibold text-chalk">Παίζεις καλά. Το ξέρουν όσοι πρέπει; 🎣</p>
            <p>
              Ένας ατζέντης ή μια ομάδα βλέπει δεκάδες παίκτες. Με ένα scouting report τούς δίνεις μια
              καθαρή εικόνα για σένα: ποιος είσαι, πού ξεχωρίζεις και τι λένε τα νούμερά σου.
            </p>
          </div>
          <ContactButtons primaryClass="border-catch bg-catch text-navy" />
        </div>
      </header>

      <section className={container}>
        <h2 className={`${heading} mb-6`}>Τα πακέτα</h2>
        <ul>
          {packages.map((item) => (
            <li
              key={item.kind}
              className="grid items-center gap-x-16 gap-y-6 border-t border-line py-10 md:grid-cols-[1fr_1.35fr] md:py-14"
            >
              <PackageArt kind={item.kind} />
              <div>
                <h3 className="font-display text-[40px] font-extrabold leading-none md:text-[52px]">
                  {item.name}
                </h3>
                <p className="mt-3 text-[17px] text-soft md:text-[19px]">{item.summary}</p>
                <ul className="mb-7 mt-5 list-disc space-y-1.5 pl-5 text-[17px] text-soft marker:text-catch">
                  {item.contents.map((line) => (
                    <li key={line}>{line}</li>
                  ))}
                </ul>
                <ContactButtons packageName={item.name} />
              </div>
            </li>
          ))}
        </ul>
        <p className="border-t border-line pt-6 text-soft">
          Τα reports είναι PDF στα αγγλικά, έτοιμα να τα στείλεις σε ομάδες και ατζέντηδες. Αν είσαι
          κάτω από 18, χρειαζόμαστε την άδεια του γονέα σου.
        </p>
      </section>

      <section className={`${container} py-16 md:py-24`}>
        <h2 className={`${heading} mb-8`}>Πώς γίνεται</h2>
        <ol className="grid gap-10 md:grid-cols-3 md:gap-12">
          {steps.map((step, index) => (
            <li key={step.title}>
              <h3 className="font-display text-[32px] font-bold leading-[1.02] md:text-4xl">
                {index + 1}. {step.title}
              </h3>
              <p className="mt-3 text-[17px] leading-relaxed text-soft">{step.text}</p>
            </li>
          ))}
        </ol>
      </section>

      <section className="bg-catch py-12 text-navy md:py-16">
        <div className={`${container} grid gap-8 md:grid-cols-[1.35fr_1fr] md:items-end md:gap-16`}>
          <div>
            <h2 className={`${displayTitle} text-[clamp(50px,6vw,84px)] leading-[0.9]`}>
              Στείλε μας μήνυμα 📩
            </h2>
            <p className="mt-4 max-w-[48ch] text-[17px] font-medium md:text-[19px]">
              Για περισσότερες λεπτομέρειες και για να βρούμε το πακέτο που σου ταιριάζει. Οι 5
              πρώτοι κερδίζουν κάτι παραπάνω.
            </p>
          </div>
          <ul className="flex flex-wrap gap-3">
            {[...socialLinks, { href: `mailto:${email}`, label: 'Email' }].map((link) => (
              <li key={link.label}>
                <a
                  href={link.href}
                  {...(link.href.startsWith('https') && { target: '_blank', rel: 'noopener noreferrer' })}
                  className="inline-block rounded-full bg-navy px-[26px] py-3.5 font-semibold text-chalk transition-colors hover:bg-raised"
                >
                  {link.label}
                </a>
              </li>
            ))}
          </ul>
        </div>
      </section>
    </main>
  )
}
