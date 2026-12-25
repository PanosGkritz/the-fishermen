import Link from 'next/link'
import type { ReactNode } from 'react'

import { ArticleList, PageHeader, Tabs } from '@/app/components/listing'
import { container, type Entry } from '@/app/components/story'
import { fetchContent } from '@/sanity/lib/fetch'
import { recruitmentPostsQuery } from '@/sanity/lib/queries'

const tabs = [
  { href: '/recruitment', label: 'Recruitment analysis' },
  { href: '/recruitment/market-opportunities', label: 'Market opportunities' },
]

export async function RecruitmentPage({
  title,
  category,
  href,
  children,
}: {
  title: string
  category: 'recruitmentAnalysis' | 'marketOpportunities'
  href: string
  children: ReactNode
}) {
  const entries = await fetchContent<Entry[]>(recruitmentPostsQuery, { category })

  return (
    <main>
      <PageHeader title={title}>{children}</PageHeader>
      <div className={`${container} pb-14 md:pb-22`}>
        <Tabs label="Κατηγορίες recruitment" items={tabs} current={href} />
        <ArticleList
          entries={entries}
          empty={
            <>
              Τα πρώτα άρθρα ετοιμάζονται. Μέχρι τότε, δες τις{' '}
              <Link href="/analysis">αναλύσεις</Link> και το <Link href="/scouting">scouting</Link>.
            </>
          }
        />
      </div>
    </main>
  )
}
