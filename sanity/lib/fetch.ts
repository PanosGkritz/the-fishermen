import { cacheLife } from 'next/cache'
import type { QueryParams } from 'next-sanity'

import { client } from './client'

// Αν το Sanity δεν απαντήσει, το Next.js κρατάει την τελευταία σωστή εκδοχή της σελίδας.
export async function fetchContent<T>(query: string, params: QueryParams = {}): Promise<T> {
  'use cache'
  cacheLife({ stale: 300, revalidate: 60 })

  return client.fetch<T>(query, params)
}
