import { cacheLife } from 'next/cache'
import type { QueryParams } from 'next-sanity'

import { client } from './client'
import { publishedPagesQuery } from './queries'

// Αν το Sanity δεν απαντήσει, το Next.js κρατάει την τελευταία σωστή εκδοχή της σελίδας.
export async function fetchContent<T>(query: string, params: QueryParams = {}): Promise<T> {
  'use cache'
  cacheLife({ stale: 300, revalidate: 60 })

  return client.fetch<T>(query, params)
}

type PublishedPage = {
  _type: 'post' | 'scoutingReport' | 'playerAnalysis' | 'player'
  slug: string
  _updatedAt: string
}

export const publishedPages = () => fetchContent<PublishedPage[]>(publishedPagesQuery)

export async function publishedSlugs(type: PublishedPage['_type']) {
  const pages = await publishedPages()

  return pages.filter(({ _type }) => _type === type).map(({ slug }) => ({ slug }))
}
