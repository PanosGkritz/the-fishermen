import type { Metadata } from 'next'

import { cleanText } from '@/app/lib/format'
import { imageSize, urlFor, type SanityImage } from '@/sanity/lib/image'

export const siteUrl = 'https://www.thefishermen.gr'

export const home = {
  title: 'THE FISHERMEN | Scouting · Analysis · Recruitment',
  description: 'Ανεξάρτητη ποδοσφαιρική ανάλυση, scouting reports και αξιολόγηση παικτών.',
}

// Οι αόρατοι χαρακτήρες που κρατάνε τα σκορ σε μία γραμμή δεν χρειάζονται εδώ.
const plain = (text?: string | null) => cleanText(text).replace(/\u2060/g, '')

// Εικόνα 1200x630 για τα social, χωρίς το crop του Studio, για να μην κόβονται πρόσωπα.
// Οι κάθετες φωτογραφίες μπαίνουν ολόκληρες πάνω σε navy. Στις οριζόντιες μένει το πάνω μέρος.
function shareImage(image?: SanityImage) {
  if (!image?.asset?._ref) return '/share.jpg'

  const { width, height } = imageSize({ asset: image.asset })
  const sized = urlFor(image).ignoreImageParams().width(1200).height(630).format('jpg').quality(80)

  return (
    width / height < 1.4 ? sized.fit('fill').bg('0b1322') : sized.fit('crop').crop('top')
  ).url()
}

export function pageMetadata({
  title,
  description,
  path,
  image,
  localImage,
  publishedAt,
}: {
  title: string
  description?: string
  path: string
  image?: SanityImage
  localImage?: string
  publishedAt?: string
}): Metadata {
  const text = { title: plain(title), description: plain(description) || undefined }

  return {
    ...text,
    alternates: { canonical: path },
    openGraph: {
      ...text,
      url: path,
      siteName: 'THE FISHERMEN',
      locale: 'el_GR',
      images: localImage ?? { url: shareImage(image), width: 1200, height: 630 },
      ...(publishedAt ? { type: 'article', publishedTime: publishedAt } : { type: 'website' }),
    },
    twitter: { card: 'summary_large_image', site: '@thefishermen_' },
  }
}
