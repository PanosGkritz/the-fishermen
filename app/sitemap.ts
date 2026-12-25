import type { MetadataRoute } from 'next'

import { siteUrl } from '@/app/lib/metadata'
import { publishedPages } from '@/sanity/lib/fetch'

const folders = {
  post: '/articles',
  scoutingReport: '/scouting/reports',
  playerAnalysis: '/scouting/player-analysis',
  player: '/scouting/players',
}

const sections = [
  '',
  '/analysis',
  '/analysis/ofi',
  '/scouting',
  '/scouting/reports',
  '/scouting/players',
  '/scouting/player-analysis',
  '/recruitment',
  '/recruitment/market-opportunities',
  '/report-packages',
  '/about',
  '/contact',
]

export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  const pages = await publishedPages()

  return [
    ...sections.map((path) => ({ url: `${siteUrl}${path}` })),
    ...pages.map(({ _type, slug, _updatedAt }) => ({
      url: `${siteUrl}${folders[_type]}/${slug}`,
      lastModified: _updatedAt,
    })),
  ]
}
