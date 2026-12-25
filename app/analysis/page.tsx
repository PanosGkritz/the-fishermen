import { Suspense } from 'react'

import { ArticleList, PageHeader, Tabs } from '@/app/components/listing'
import { container, type Entry } from '@/app/components/story'
import { pageMetadata } from '@/app/lib/metadata'
import { fetchContent } from '@/sanity/lib/fetch'
import { analysisPostsQuery } from '@/sanity/lib/queries'

import { ofiEntry } from './ofi/entry'

export const metadata = pageMetadata({
  title: 'Analysis',
  path: '/analysis',
  description:
    'Η αγωνιστική ταυτότητα των ομάδων, η ανάλυση αγώνων και τα δεδομένα απόδοσης.',
})

type PageProps = { searchParams: Promise<{ category?: string }> }

const tabs = [
  { href: '/analysis', label: 'All' },
  { href: '/analysis?category=teamAnalysis', label: 'Team analysis' },
  { href: '/analysis?category=matchAnalysis', label: 'Match analysis' },
  { href: '/analysis?category=dataPerformance', label: 'Data & performance' },
]

async function AnalysisList({ searchParams }: PageProps) {
  const { category } = await searchParams
  const current = tabs.find((tab) => tab.href === `/analysis?category=${category}`) ?? tabs[0]

  const posts = await fetchContent<Entry[]>(analysisPostsQuery)
  const entries = [ofiEntry, ...posts]
    .filter((entry) => current === tabs[0] || entry.analysisCategory === category)
    .sort((a, b) => Date.parse(b.publishedAt) - Date.parse(a.publishedAt))

  return (
    <>
      <Tabs label="Κατηγορίες αναλύσεων" items={tabs} current={current.href} />
      <ArticleList
        entries={entries}
        empty="Δεν υπάρχει ακόμα άρθρο σε αυτή την κατηγορία. Δες τις υπόλοιπες αναλύσεις."
      />
    </>
  )
}

export default function AnalysisPage({ searchParams }: PageProps) {
  return (
    <main>
      <PageHeader title="Analysis">
        Η αγωνιστική ταυτότητα των ομάδων, η ανάλυση αγώνων και τα δεδομένα απόδοσης. Μια βαθύτερη
        ματιά στις λεπτομέρειες που διαμορφώνουν το ποδόσφαιρο.
      </PageHeader>
      <div className={`${container} pb-14 md:pb-22`}>
        <Suspense fallback={<div className="min-h-screen" />}>
          <AnalysisList searchParams={searchParams} />
        </Suspense>
      </div>
    </main>
  )
}
