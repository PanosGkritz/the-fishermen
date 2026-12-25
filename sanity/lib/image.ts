import { createImageUrlBuilder, type SanityImageSource } from '@sanity/image-url'

import { dataset, projectId } from '../env'

// https://www.sanity.io/docs/image-url
const builder = createImageUrlBuilder({ projectId, dataset })

export const urlFor = (source: SanityImageSource) => {
  return builder.image(source)
}

export type SanityImage = {
  asset?: { _ref?: string }
  alt?: string
  caption?: string
  crop?: { top?: number; bottom?: number; left?: number; right?: number }
}

// Οι διαστάσεις υπάρχουν μέσα στο _ref («image-abc-1440x700-webp»). Αφαιρούμε το crop του Studio.
export function imageSize({ asset, crop }: SanityImage) {
  const [, width, height] = asset?._ref?.match(/-(\d+)x(\d+)-/) ?? [null, 1200, 800]
  const { top = 0, bottom = 0, left = 0, right = 0 } = crop ?? {}

  return {
    width: Math.round(Number(width) * (1 - left - right)),
    height: Math.round(Number(height) * (1 - top - bottom)),
  }
}
