import { PortableText } from '@portabletext/react'
import type { PortableTextBlock, PortableTextComponents } from '@portabletext/react'

import { prepareBody, type StatsTable } from '@/app/lib/articleBody'
import { imageSize, urlFor, type SanityImage } from '@/sanity/lib/image'

import { ArticleRow, SectionHead, container, getHomepage } from './story'

export type SanityVideo = {
  asset?: { url?: string; mimeType?: string }
  caption?: string
}

// Τα στυλ του κειμένου σε ένα σημείο, για τα άρθρα του Sanity και για το άρθρο του ΟΦΗ.
export const prose = [
  'mx-auto max-w-[720px] px-5 text-[17px] leading-[1.7] text-soft md:text-[19px]',
  '[&_p]:mt-6',
  '[&_h2]:mt-14 [&_h2]:text-balance [&_h2]:font-display [&_h2]:text-[38px] [&_h2]:font-extrabold [&_h2]:leading-none [&_h2]:text-chalk md:[&_h2]:text-5xl md:[&_h2]:leading-none',
  '[&_h3]:mt-12 [&_h3]:text-balance [&_h3]:font-display [&_h3]:text-[30px] [&_h3]:font-bold [&_h3]:leading-[1.05] [&_h3]:text-chalk md:[&_h3]:text-4xl md:[&_h3]:leading-[1.05]',
  '[&_h4]:mt-9 [&_h4]:text-xl [&_h4]:font-semibold [&_h4]:text-chalk',
  '[&_strong]:font-semibold [&_strong]:text-chalk [&_:is(h2,h3,h4)_strong]:font-[inherit]',
  '[&_ul]:mt-6 [&_ul]:list-disc [&_ul]:space-y-2 [&_ul]:pl-5 [&_ol]:mt-6 [&_ol]:list-decimal [&_ol]:space-y-2 [&_ol]:pl-5 [&_li]:marker:text-muted',
  '[&_blockquote]:mt-10 [&_blockquote]:border-l-2 [&_blockquote]:border-chalk [&_blockquote]:pl-6 [&_blockquote]:font-display [&_blockquote]:text-[28px] [&_blockquote]:font-bold [&_blockquote]:leading-[1.15] [&_blockquote]:text-chalk md:[&_blockquote]:text-[34px] md:[&_blockquote]:leading-[1.15]',
  '[&_a]:text-chalk [&_a]:underline [&_a]:underline-offset-4',
  '[&>:first-child]:mt-0',
].join(' ')

function Caption({ children }: { children?: string }) {
  if (!children) return null

  return <figcaption className="mt-3 text-[15px] leading-normal text-muted">{children}</figcaption>
}

// Φαρδύτερη από το κείμενο όταν το αντέχει, αλλά ποτέ ψηλότερη από την οθόνη ή μεγαλύτερη από το αρχείο.
function ArticleImage({ image }: { image: SanityImage }) {
  if (!image.asset?._ref) return null

  const { width, height } = imageSize(image)
  const url = (size: number) => urlFor(image).width(size).fit('max').auto('format').url()

  return (
    <figure
      className="relative left-1/2 mt-10 -translate-x-1/2"
      style={{
        width: `min(${width}px, ${((85 * width) / height).toFixed(1)}svh, 960px, 100vw - 40px)`,
      }}
    >
      <img
        src={url(1100)}
        srcSet={[640, 1100, 1800].map((size) => `${url(size)} ${size}w`).join(', ')}
        sizes="(min-width: 1000px) 960px, 100vw"
        width={width}
        height={height}
        alt={image.alt || ''}
        loading="lazy"
        className="h-auto w-full rounded"
      />
      <Caption>{image.caption}</Caption>
    </figure>
  )
}

function ArticleVideo({ video }: { video: SanityVideo }) {
  if (!video.asset?.url) return null

  return (
    <figure className="mt-10">
      <video
        controls
        playsInline
        preload="metadata"
        className="max-h-[85svh] w-full rounded bg-black"
      >
        {/* Το #t=0.1 κάνει το iPhone να δείχνει το πρώτο καρέ αντί για μαύρο. */}
        <source src={`${video.asset.url}#t=0.1`} type={video.asset.mimeType || 'video/mp4'} />
        Ο browser σου δεν υποστηρίζει αναπαραγωγή βίντεο.
      </video>
      <Caption>{video.caption}</Caption>
    </figure>
  )
}

function Stats({ head, rows }: StatsTable) {
  const cell = 'py-3 pl-4 text-right first:pl-0 first:text-left'

  return (
    <table className="mt-10 w-full border-collapse text-[16px] leading-snug md:text-[18px]">
      <thead>
        <tr className="text-muted">
          {head.map((label) => (
            <th key={label} scope="col" className={`${cell} font-medium`}>
              {label}
            </th>
          ))}
        </tr>
      </thead>
      <tbody>
        {rows.map(([label, ...values]) => (
          <tr key={label} className="border-t border-line">
            <th scope="row" className={`${cell} font-normal`}>
              {label}
            </th>
            {values.map((value, index) => (
              <td key={index} className={`${cell} font-semibold tabular-nums text-chalk`}>
                {value}
              </td>
            ))}
          </tr>
        ))}
      </tbody>
    </table>
  )
}

const components: PortableTextComponents = {
  types: {
    image: ({ value }) => <ArticleImage image={value} />,
    video: ({ value }) => <ArticleVideo video={value} />,
    file: ({ value }) => <ArticleVideo video={value} />,
    statsTable: ({ value }) => <Stats {...value} />,
  },
  block: {
    // Το h1 της σελίδας είναι ο τίτλος του άρθρου.
    h1: ({ children }) => <h2>{children}</h2>,
  },
  hardBreak: () => <span className="block h-[0.8em]" />,
  marks: {
    link: ({ children, value }) => (
      <a
        href={value?.href}
        target={value?.blank ? '_blank' : undefined}
        rel={value?.blank ? 'noopener noreferrer' : undefined}
      >
        {children}
      </a>
    ),
  },
}

export function ArticleBody({
  body,
  gallery,
}: {
  body?: PortableTextBlock[]
  gallery?: SanityImage[]
}) {
  return (
    <div className={prose}>
      <PortableText value={prepareBody(body ?? [])} components={components} />
      {gallery?.map((image, index) => (
        <ArticleImage key={image.asset?._ref ?? index} image={image} />
      ))}
    </div>
  )
}

export async function ReadNext({ currentSlug }: { currentSlug: string }) {
  const { posts } = await getHomepage()
  const next = posts.filter((post) => post.slug !== currentSlug).slice(0, 3)

  if (!next.length) return null

  return (
    <aside className={`${container} pb-14 pt-20 md:pb-22 md:pt-28`}>
      <SectionHead title="Διάβασε επίσης" href="/analysis" link="Όλα τα άρθρα" />
      <ul>
        {next.map((entry) => (
          <ArticleRow key={entry._id} entry={entry} />
        ))}
      </ul>
    </aside>
  )
}
