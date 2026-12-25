import Link from 'next/link'
import type { ReactNode } from 'react'

import { cleanText, formatDate, formatTitle } from '@/app/lib/format'
import { fetchContent } from '@/sanity/lib/fetch'
import { imageSize, urlFor, type SanityImage } from '@/sanity/lib/image'
import { homepageQuery } from '@/sanity/lib/queries'

import { button, container, displayTitle, zoom } from './story-styles'

export type Entry = {
  _id: string
  _type: 'post' | 'scoutingReport' | 'playerAnalysis'
  title: string
  slug: string
  excerpt?: string
  section?: string
  analysisCategory?: string
  publishedAt: string
  mainImage?: SanityImage
  localImage?: string
}

export type Photo = {
  src: string
  srcSet?: string
  width: number
  height: number
  alt: string
}

export { button, container, displayTitle }

export function getHomepage() {
  return fetchContent<{ posts: Entry[]; scouting: Entry[] }>(homepageQuery)
}

export function entryHref(entry: Entry) {
  if (entry._type === 'scoutingReport') return `/scouting/reports/${entry.slug}`
  if (entry._type === 'playerAnalysis') return `/scouting/player-analysis/${entry.slug}`
  // Τα άρθρα με εικόνα από το public είναι σελίδες γραμμένες στον κώδικα.
  if (entry.localImage) return `/analysis/${entry.slug}`
  return `/articles/${entry.slug}`
}

function entryLabel(entry: Entry) {
  if (entry._type === 'scoutingReport') return 'Scouting report'
  if (entry._type === 'playerAnalysis') return 'Player analysis'
  if (entry.section === 'scouting') return 'Scouting'
  if (entry.section === 'recruitment') return 'Recruitment'
  if (entry.analysisCategory === 'teamAnalysis') return 'Team analysis'
  if (entry.analysisCategory === 'matchAnalysis') return 'Match analysis'
  if (entry.analysisCategory === 'dataPerformance') return 'Data & performance'
  return 'Analysis'
}

// «Lutfi Dalipi | SCOUTING REPORT»: το είδος φαίνεται ήδη πάνω από τον τίτλο.
export function shortTitle(entry: Entry) {
  return formatTitle(entry.title.replace(/\s*[|/]\s*scouting report\s*$/i, ''))
}

export function EntryMeta({ entry, stacked }: { entry: Entry; stacked?: boolean }) {
  return (
    <p className="text-[15px] text-muted">
      <span className={`mr-3 font-semibold text-chalk ${stacked ? 'md:block' : ''}`}>
        {entryLabel(entry)}
      </span>
      <time dateTime={entry.publishedAt}>{formatDate(entry.publishedAt)}</time>
    </p>
  )
}

export function Thumbnail({
  image,
  width,
  height,
  src = image?.asset && urlFor(image).width(width).height(height).auto('format').url(),
  className,
}: {
  image?: SanityImage
  src?: string
  width: number
  height: number
  className: string
}) {
  return (
    <div className={`overflow-hidden rounded bg-line ${className}`}>
      {src && (
        <img
          src={src}
          alt=""
          loading="lazy"
          className={`h-full w-full object-cover object-[50%_25%] ${zoom}`}
        />
      )}
    </div>
  )
}

// Ολόκληρη η φωτογραφία, χωρίς το crop του Studio, για να μην κόβονται πρόσωπα.
export function leadPhoto(image?: SanityImage): Photo | undefined {
  if (!image?.asset?._ref) return undefined

  const url = (width: number) =>
    urlFor(image).ignoreImageParams().width(width).fit('max').auto('format').url()

  return {
    src: url(1000),
    srcSet: [480, 800, 1200, 1600].map((width) => `${url(width)} ${width}w`).join(', '),
    ...imageSize({ asset: image.asset }),
    alt: image.alt || '',
  }
}

export function StoryHeader({
  entry,
  meta,
  photo,
  href,
  children,
}: {
  entry: Pick<Entry, 'title' | 'excerpt'>
  meta: ReactNode
  photo?: Photo
  href?: string
  children?: ReactNode
}) {
  const landscape = !photo || photo.width > photo.height
  const title = formatTitle(entry.title)

  const frame = 'block overflow-hidden rounded md:ml-auto'
  // Μια μικρή φωτογραφία δεν τεντώνεται πάνω από μιάμιση φορά το μέγεθός της.
  // Στην αρχική έχει και όριο ύψους (460px), για να τελειώνει περίπου μαζί με το κείμενο χωρίς να κόβεται.
  const frameSize = photo && {
    maxWidth: Math.min(photo.width * 1.5, href ? (460 * photo.width) / photo.height : Infinity),
  }
  const image = photo && (
    <img
      {...photo}
      alt={photo.alt}
      sizes={landscape ? '(min-width: 768px) 50vw, 100vw' : '(min-width: 768px) 38vw, 100vw'}
      fetchPriority="high"
      className={`h-auto w-full ${href ? zoom : ''}`}
    />
  )

  return (
    <header
      className={`${container} grid gap-x-16 pb-15 pt-4 md:grid-rows-[auto_1fr] md:pb-22 md:pt-9 ${
        landscape ? 'md:grid-cols-[1fr_1.1fr]' : 'md:grid-cols-[1.45fr_1fr]'
      }`}
    >
      <div className={photo ? '' : 'md:col-span-2'}>
        {meta}
        <h1
          className={`mt-3 text-balance font-semibold leading-[1.14] tracking-[-0.015em] text-[clamp(30px,8.2vw,42px)] md:mt-5 ${
            landscape
              ? 'md:text-[clamp(32px,3.2vw,46px)]'
              : 'md:text-[clamp(34px,3.6vw,52px)]'
          }`}
        >
          {href ? (
            <Link href={href} className="decoration-2 underline-offset-[6px] hover:underline">
              {title}
            </Link>
          ) : (
            title
          )}
        </h1>
      </div>

      {photo && (
        <div className="mt-6 md:col-start-2 md:row-span-2 md:row-start-1 md:mt-0">
          {href ? (
            <Link href={href} className={`${frame} group relative`} style={frameSize}>
              {image}
              <span className="absolute inset-x-0 bottom-0 bg-linear-to-t from-navy/75 to-transparent p-3 pt-20">
                <span
                  className={`${button} bg-chalk py-2.5! text-navy group-hover:bg-soft`}
                >
                  Διάβασε την ανάλυση
                </span>
              </span>
            </Link>
          ) : (
            <div className={frame} style={frameSize}>
              {image}
            </div>
          )}
        </div>
      )}

      <div className="mt-6 md:mt-7">
        {entry.excerpt && (
          <p className="max-w-[48ch] text-[17px] leading-relaxed text-soft md:text-[19px]">
            {cleanText(entry.excerpt)}
          </p>
        )}
        {children && <div className="mt-6">{children}</div>}
      </div>
    </header>
  )
}

export function SectionHead({ title, href, link }: { title: string; href: string; link: string }) {
  return (
    <div className="mb-6 flex items-baseline justify-between gap-4">
      <h2 className={`${displayTitle} text-[42px] leading-none md:text-[52px]`}>{title}</h2>
      <Link href={href} className="text-muted underline-offset-[6px] hover:text-chalk hover:underline">
        {link}
      </Link>
    </div>
  )
}

export function ArticleRow({ entry }: { entry: Entry }) {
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
          src={entry.localImage}
          width={640}
          height={400}
          className="aspect-square md:aspect-[16/10]"
        />
      </Link>
    </li>
  )
}

export function ScoutingCard({ entry }: { entry: Entry }) {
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
          {shortTitle(entry)}
        </h3>
        <p className="mt-2.5 line-clamp-3 text-soft">{cleanText(entry.excerpt)}</p>
      </Link>
    </li>
  )
}

export function VideoLink({ href }: { href?: string }) {
  if (!href) return null

  return (
    <p className="mx-auto mt-12 max-w-[720px] px-5">
      <a href={href} target="_blank" rel="noopener noreferrer" className={button}>
        Δες το βίντεο
      </a>
    </p>
  )
}

export function PageFallback() {
  return (
    <div className={`${container} min-h-screen pt-9`} role="status">
      <span className="sr-only">Φορτώνει</span>
      <div className="h-4 w-48 rounded bg-raised" />
      <div className="mt-6 h-40 max-w-2xl rounded bg-raised" />
    </div>
  )
}
