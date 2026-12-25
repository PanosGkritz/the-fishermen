import Link from 'next/link'

import { FishSchool } from './components/FishSchool'
import {
  ArticleRow,
  EntryMeta,
  ScoutingCard,
  SectionHead,
  StoryHeader,
  button,
  container,
  displayTitle,
  entryHref,
  getHomepage,
  leadPhoto,
} from './components/story'
import { home, pageMetadata } from './lib/metadata'

export const metadata = pageMetadata({ ...home, path: '/' })

export default async function Home() {
  const { posts, scouting } = await getHomepage()
  const [lead, ...latest] = posts

  return (
    <main className="overflow-x-clip">
      {lead && (
        <StoryHeader
          entry={lead}
          meta={<EntryMeta entry={lead} />}
          photo={leadPhoto(lead.mainImage)}
          href={entryHref(lead)}
        >
          <a href="#latest" className={`${button} group inline-flex! items-center gap-2.5`}>
            Explore the latest
            <svg
              aria-hidden="true"
              viewBox="0 0 16 16"
              className="size-4 fill-none stroke-current stroke-2 transition-transform duration-300 motion-safe:group-hover:translate-y-0.5"
            >
              <path d="M8 2v11M3 8.5l5 5 5-5" />
            </svg>
          </a>
        </StoryHeader>
      )}

      {latest.length > 0 && (
        <section id="latest" className={`${container} scroll-mt-6 pb-14 md:pb-22`}>
          <SectionHead title="Latest" href="/analysis" link="Όλα τα άρθρα" />
          <ul>
            {latest.map((entry) => (
              <ArticleRow key={entry._id} entry={entry} />
            ))}
          </ul>
        </section>
      )}

      {scouting.length > 0 && (
        <section className="bg-raised py-14 md:py-20">
          <div className={container}>
            <SectionHead title="Scouting" href="/scouting" link="Όλο το scouting" />
            <ul className="grid gap-9 md:grid-cols-3 md:gap-8">
              {scouting.map((entry) => (
                <ScoutingCard key={entry._id} entry={entry} />
              ))}
            </ul>
          </div>
        </section>
      )}

      <FishSchool className="relative left-1/2 mt-16 w-[max(100%,900px)] -translate-x-1/2 md:mt-24" />
      <section
        className={`${container} grid gap-6 pb-16 pt-10 md:grid-cols-[1.35fr_1fr] md:items-end md:gap-16 md:pb-26 md:pt-12`}
      >
        <h2 className={`${displayTitle} text-[clamp(42px,4.7vw,68px)] leading-[0.9]`}>
          <span className="block">Η θάλασσα έχει πολλά ψάρια.</span>
          <span className="block text-catch">Φρόντισε να ξεχωρίσεις.</span>
        </h2>
        <div>
          <p className="max-w-[44ch] text-[17px] leading-relaxed text-soft md:text-[19px]">
            Φτιάχνουμε scouting reports για παίκτες και ατζέντηδες. Στείλε μας μήνυμα για
            περισσότερες λεπτομέρειες και για να βρούμε το πακέτο που σου ταιριάζει.
          </p>
          <p className="mt-6">
            <Link href="/report-packages" className={`${button} bg-chalk text-navy`}>
              Δες τα πακέτα
            </Link>
          </p>
        </div>
      </section>
    </main>
  )
}
