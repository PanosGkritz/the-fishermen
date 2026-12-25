import type { Metadata } from 'next'
import { notFound } from 'next/navigation'
import { Suspense } from 'react'
import type { PortableTextBlock } from '@portabletext/react'

import { ArticleBody, ReadNext } from '@/app/components/ArticleBody'
import {
  EntryMeta,
  PageFallback,
  StoryHeader,
  VideoLink,
  leadPhoto,
  type Entry,
} from '@/app/components/story'
import { pageMetadata } from '@/app/lib/metadata'
import { fetchContent, publishedSlugs } from '@/sanity/lib/fetch'
import type { SanityImage } from '@/sanity/lib/image'
import { postBySlugQuery } from '@/sanity/lib/queries'

type Article = Entry & {
  videoUrl?: string
  gallery?: SanityImage[]
  body?: PortableTextBlock[]
  authorName?: string
}

type PageProps = { params: Promise<{ slug: string }> }

const getArticle = (slug: string) => fetchContent<Article | null>(postBySlugQuery, { slug })

export const generateStaticParams = () => publishedSlugs('post')

export async function generateMetadata({ params }: PageProps): Promise<Metadata> {
  const { slug } = await params
  const article = await getArticle(slug)
  if (!article) return {}

  return pageMetadata({
    title: article.title,
    description: article.excerpt,
    path: `/articles/${slug}`,
    image: article.mainImage,
    publishedAt: article.publishedAt,
  })
}

async function ArticleContent({ params }: PageProps) {
  const { slug } = await params
  const article = await getArticle(slug)

  if (!article) notFound()

  return (
    <>
      <article>
        <StoryHeader
          entry={article}
          meta={<EntryMeta entry={article} />}
          photo={leadPhoto(article.mainImage)}
        >
          {article.authorName && <p className="text-muted">Από {article.authorName}</p>}
        </StoryHeader>

        <ArticleBody body={article.body} gallery={article.gallery} />

        <VideoLink href={article.videoUrl} />
      </article>

      <ReadNext currentSlug={slug} />
    </>
  )
}

export default function ArticlePage({ params }: PageProps) {
  return (
    <main>
      <Suspense fallback={<PageFallback />}>
        <ArticleContent params={params} />
      </Suspense>
    </main>
  )
}
