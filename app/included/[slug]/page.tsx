import type { Metadata } from 'next'
import { notFound } from 'next/navigation'
import { ArticlePage } from '@/components/article-page'
import { includedTopics } from '@/lib/included'

type Props = { params: Promise<{ slug: string }> }

export const dynamicParams = false
export const generateStaticParams = () => includedTopics.map(({ slug }) => ({ slug }))

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params
  const topic = includedTopics.find((item) => item.slug === slug)
  return topic ? { title: `${topic.title} | Calloway Injury Law`, description: topic.description } : {}
}

export default async function IncludedTopicPage({ params }: Props) {
  const { slug } = await params
  const topic = includedTopics.find((item) => item.slug === slug)
  if (!topic) notFound()
  return <ArticlePage {...topic} related={includedTopics.filter((item) => item !== topic).map((item) => ({ href: `/included/${item.slug}`, label: item.card }))} />
}
