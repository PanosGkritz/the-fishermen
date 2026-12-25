import { notFound } from 'next/navigation'
import { Suspense } from 'react'
import type { PortableTextBlock } from '@portabletext/react'

import { ArticleBody, ReadNext } from '@/app/components/ArticleBody'
import {
  StoryHeader,
  button,
  container,
  leadPhoto,
  type Entry,
} from '@/app/components/story'
import { client } from '@/sanity/lib/client'
import type { SanityImage } from '@/sanity/lib/image'
import { postBySlugQuery } from '@/sanity/lib/queries'

type Article = Entry & {
  videoUrl?: string
  gallery?: SanityImage[]
  body?: PortableTextBlock[]
  authorName?: string
}

type PageProps = { params: Promise<{ slug: string }> }

function ArticleFallback() {
  return (
    <div className={`${container} min-h-screen pt-9`} role="status">
      <span className="sr-only">Φορτώνει το άρθρο</span>
      <div className="h-4 w-48 rounded bg-raised" />
      <div className="mt-6 h-40 max-w-2xl rounded bg-raised" />
    </div>
  )
}

async function ArticleContent({ params }: PageProps) {
  const { slug } = await params
  const article = await client.fetch<Article | null>(postBySlugQuery, { slug })

  if (!article) notFound()

  return (
    <>
      <article>
        <StoryHeader entry={article} photo={leadPhoto(article.mainImage)}>
          {article.authorName && <p className="text-muted">Από {article.authorName}</p>}
        </StoryHeader>

        <ArticleBody body={article.body} gallery={article.gallery} />

        {article.videoUrl && (
          <p className="mx-auto mt-12 max-w-[720px] px-5">
            <a href={article.videoUrl} target="_blank" rel="noopener noreferrer" className={button}>
              Δες το βίντεο
            </a>
          </p>
        )}
      </article>

      <ReadNext currentSlug={slug} />
    </>
  )
}

export default function ArticlePage({ params }: PageProps) {
  return (
    <main>
      <Suspense fallback={<ArticleFallback />}>
        <ArticleContent params={params} />
      </Suspense>
    </main>
  )
}
