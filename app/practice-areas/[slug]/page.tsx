import type { Metadata } from 'next'
import { notFound } from 'next/navigation'
import { ArticlePage } from '@/components/article-page'
import { practiceAreas } from '@/lib/practice-areas'

type Props = { params: Promise<{ slug: string }> }

export const dynamicParams = false
export const generateStaticParams = () => practiceAreas.map(({ slug }) => ({ slug }))

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params
  const area = practiceAreas.find((item) => item.slug === slug)
  return area ? { title: `Houston ${area.singular} Lawyer | Calloway Injury Law`, description: area.summary } : {}
}

export default async function PracticeAreaPage({ params }: Props) {
  const { slug } = await params
  const area = practiceAreas.find((item) => item.slug === slug)
  if (!area) notFound()
  return <ArticlePage title={`Houston ${area.singular} Lawyer`} intro={area.intro} sections={area.sections} checklistTitle="What to do now" checklist={area.checklist} />
}
