import { cacheLife } from 'next/cache'
import Link from 'next/link'
import type { SanityImageSource } from '@sanity/image-url'

import { cleanText, formatDate, formatTitle } from '@/app/lib/format'
import { client } from '@/sanity/lib/client'
import { urlFor } from '@/sanity/lib/image'
import { homepageQuery } from '@/sanity/lib/queries'

type Image = {
  asset?: { _ref?: string }
  alt?: string
  dimensions?: { width: number; height: number }
}

type Entry = {
  _id: string
  _type: 'post' | 'scoutingReport' | 'playerAnalysis'
  title: string
  slug: string
  excerpt?: string
  section?: string
  publishedAt: string
  mainImage?: Image
}

type Homepage = { posts: Entry[]; scouting: Entry[] }

const container = 'mx-auto max-w-[1360px] px-5 md:px-10 lg:px-14'
const displayTitle = 'font-display font-extrabold uppercase text-balance'
const button =
  'inline-block rounded-full border border-chalk px-[26px] py-3.5 font-semibold transition-colors hover:bg-soft hover:text-navy'

// Αν το Sanity δεν απαντήσει, το Next.js κρατάει την τελευταία σωστή εκδοχή της σελίδας.
async function getHomepage(): Promise<Homepage> {
  'use cache'
  cacheLife({ stale: 300, revalidate: 60 })

  return client.fetch<Homepage>(homepageQuery)
}

function entryHref(entry: Entry) {
  if (entry._type === 'scoutingReport') return `/scouting/reports/${entry.slug}`
  if (entry._type === 'playerAnalysis') return `/scouting/player-analysis/${entry.slug}`
  return `/articles/${entry.slug}`
}

function entryLabel(entry: Entry) {
  if (entry._type === 'scoutingReport') return 'Scouting report'
  if (entry._type === 'playerAnalysis') return 'Player analysis'
  if (entry.section === 'scouting') return 'Scouting'
  if (entry.section === 'recruitment') return 'Recruitment'
  return 'Analysis'
}

function EntryMeta({ entry, stacked }: { entry: Entry; stacked?: boolean }) {
  return (
    <p className="text-[15px] text-muted">
      <span className={`mr-3 font-semibold text-chalk ${stacked ? 'md:block' : ''}`}>
        {entryLabel(entry)}
      </span>
      <time dateTime={entry.publishedAt}>{formatDate(entry.publishedAt)}</time>
    </p>
  )
}

function Thumbnail({
  image,
  width,
  height,
  className,
}: {
  image?: Image
  width: number
  height: number
  className: string
}) {
  return (
    <div className={`overflow-hidden rounded bg-line ${className}`}>
      {image?.asset && (
        <img
          src={urlFor(image as SanityImageSource).width(width).height(height).auto('format').url()}
          alt=""
          loading="lazy"
          className="h-full w-full object-cover object-[50%_25%]"
        />
      )}
    </div>
  )
}

function LeadStory({ entry }: { entry: Entry }) {
  const image = entry.mainImage
  const { width, height } = image?.dimensions ?? { width: 1200, height: 800 }
  const landscape = width > height
  // Ολόκληρη η φωτογραφία, χωρίς το crop του Studio, για να μην κόβονται πρόσωπα.
  const imageUrl = (size: number) =>
    urlFor(image as SanityImageSource)
      .ignoreImageParams()
      .width(size)
      .fit('max')
      .auto('format')
      .url()

  return (
    <section
      className={`${container} grid gap-x-16 pb-15 pt-4 md:grid-rows-[auto_1fr] md:pb-22 md:pt-9 ${
        landscape ? 'md:grid-cols-[1fr_1.1fr]' : 'md:grid-cols-[1.45fr_1fr]'
      }`}
    >
      <div>
        <EntryMeta entry={entry} />
        <h1
          className={`${displayTitle} mt-2.5 text-[clamp(42px,12.4vw,72px)] leading-[0.9] md:mt-4 ${
            landscape
              ? 'md:text-[clamp(46px,5.8vw,86px)]'
              : 'md:text-[clamp(46px,6.3vw,92px)]'
          }`}
        >
          <Link href={entryHref(entry)}>{formatTitle(entry.title)}</Link>
        </h1>
      </div>

      {image?.asset && (
        <div className="mt-6 md:col-start-2 md:row-span-2 md:row-start-1 md:mt-0">
          <img
            src={imageUrl(1000)}
            srcSet={[480, 800, 1200, 1600].map((size) => `${imageUrl(size)} ${size}w`).join(', ')}
            sizes={landscape ? '(min-width: 768px) 50vw, 100vw' : '(min-width: 768px) 38vw, 100vw'}
            width={width}
            height={height}
            alt={image.alt || ''}
            fetchPriority="high"
            className="h-auto w-full rounded"
          />
        </div>
      )}

      <div className="mt-6 md:mt-7">
        {entry.excerpt && (
          <p className="mb-6 max-w-[48ch] text-[17px] leading-relaxed text-soft md:text-[19px]">
            {cleanText(entry.excerpt)}
          </p>
        )}
        <Link href={entryHref(entry)} className={`${button} bg-chalk text-navy`}>
          Διάβασε την ανάλυση
        </Link>
      </div>
    </section>
  )
}

function SectionHead({ title, href, link }: { title: string; href: string; link: string }) {
  return (
    <div className="mb-6 flex items-baseline justify-between gap-4">
      <h2 className={`${displayTitle} text-[42px] leading-none md:text-[52px]`}>{title}</h2>
      <Link href={href} className="text-muted underline-offset-[6px] hover:text-chalk hover:underline">
        {link}
      </Link>
    </div>
  )
}

function ArticleRow({ entry }: { entry: Entry }) {
  return (
    <li className="border-t border-line">
      <Link
        href={entryHref(entry)}
        className="group grid grid-cols-[1fr_108px] items-center gap-x-[18px] gap-y-2 py-[18px] md:grid-cols-[150px_1fr_220px] md:gap-x-8 md:py-6"
      >
        <div className="col-span-2 md:col-span-1">
          <EntryMeta entry={entry} stacked />
        </div>
        <div>
          <h3 className="text-balance font-display text-[27px] font-bold leading-[1.02] decoration-2 underline-offset-[5px] group-hover:underline md:text-4xl md:leading-[1.02]">
            {formatTitle(entry.title)}
          </h3>
          {/* Το line-clamp ορίζει δικό του display, γι' αυτό το hidden μπαίνει στο εξωτερικό div. */}
          <div className="hidden md:block">
            <p className="mt-2 line-clamp-2 max-w-[66ch] text-muted">{cleanText(entry.excerpt)}</p>
          </div>
        </div>
        <Thumbnail
          image={entry.mainImage}
          width={640}
          height={400}
          className="aspect-square md:aspect-[16/10]"
        />
      </Link>
    </li>
  )
}

function ScoutingCard({ entry }: { entry: Entry }) {
  return (
    <li>
      <Link href={entryHref(entry)} className="group block">
        <Thumbnail
          image={entry.mainImage}
          width={960}
          height={720}
          className="mb-[18px] aspect-[4/3]"
        />
        <EntryMeta entry={entry} />
        <h3 className="mt-1 text-balance font-display text-[32px] font-bold leading-[1.02] decoration-2 underline-offset-[5px] group-hover:underline md:text-4xl md:leading-[1.02]">
          {/* «Lutfi Dalipi | SCOUTING REPORT»: το είδος φαίνεται ήδη από πάνω. */}
          {formatTitle(entry.title.split(/\s[|/]\s/)[0])}
        </h3>
        <p className="mt-2.5 line-clamp-3 text-soft">{cleanText(entry.excerpt)}</p>
      </Link>
    </li>
  )
}

export default async function Home() {
  const { posts, scouting } = await getHomepage()
  const [lead, ...latest] = posts

  return (
    <main>
      {lead && <LeadStory entry={lead} />}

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
