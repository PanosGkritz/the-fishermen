import Link from 'next/link'

import {
  ArticleRow,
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

export default async function Home() {
  const { posts, scouting } = await getHomepage()
  const [lead, ...latest] = posts

  return (
    <main>
      {lead && (
        <StoryHeader entry={lead} photo={leadPhoto(lead.mainImage)} href={entryHref(lead)}>
          <Link href={entryHref(lead)} className={`${button} bg-chalk text-navy`}>
            Διάβασε την ανάλυση
          </Link>
        </StoryHeader>
      )}

      {latest.length > 0 && (
        <section className={`${container} pb-14 md:pb-22`}>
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

      <section
        className={`${container} grid gap-6 py-16 md:grid-cols-[1.35fr_1fr] md:items-end md:gap-16 md:py-26`}
      >
        <h2 className={`${displayTitle} text-[clamp(42px,4.7vw,68px)] leading-[0.9]`}>
          <span className="block">Η θάλασσα έχει πολλά ψάρια.</span>
          <span className="block">Φρόντισε να ξεχωρίσεις.</span>
        </h2>
        <div>
          <p className="max-w-[44ch] text-[17px] leading-relaxed text-soft md:text-[19px]">
            Φτιάχνουμε scouting reports για παίκτες και ατζέντηδες. Στείλε μας μήνυμα για
            περισσότερες λεπτομέρειες και για να βρούμε το πακέτο που σου ταιριάζει.
          </p>
          <div className="mt-6 flex flex-wrap gap-3">
            <a
              href="https://www.instagram.com/thefsrmen/"
              target="_blank"
              rel="noopener noreferrer"
              className={`${button} bg-chalk text-navy`}
            >
              Μήνυμα στο Instagram
            </a>
            <a href="mailto:thefishermen2026@gmail.com" className={button}>
              Στείλε email
            </a>
          </div>
        </div>
      </section>
    </main>
  )
}
