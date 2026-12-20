import type { Metadata } from 'next'
import Link from 'next/link'
import { notFound } from 'next/navigation'
import { ArrowLeft, Check } from 'lucide-react'
import { CTAButton } from '@/components/site'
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
  return <main className="mx-auto max-w-7xl px-5 py-14 md:px-8 md:py-20">
    <Link href="/" className="inline-flex items-center gap-2 text-sm font-semibold text-navy"><ArrowLeft size={15} /> Home</Link>
    <h1 className="section-title mt-8">Houston {area.singular} Lawyer</h1>
    <p className="mt-5 max-w-2xl text-lg leading-relaxed text-muted">{area.intro}</p>
    <div className="mt-12 grid items-start gap-12 md:grid-cols-[1.4fr_.8fr]">
      <div className="space-y-10">{area.sections.map(({ heading, paragraphs }) => <section key={heading} className="prose-block"><h2 className="mb-3 font-serif text-2xl text-navy">{heading}</h2>{paragraphs.map((text) => <p key={text} className="leading-relaxed text-ink">{text}</p>)}</section>)}
        <p className="text-xs leading-relaxed text-muted">This page is general information about Texas law and is not legal advice. Every case is different. Past results do not guarantee future outcomes.</p>
      </div>
      <aside className="rounded-3xl border border-border bg-white p-7 md:sticky md:top-28"><h2 className="font-serif text-xl text-navy">What to do now</h2><ul className="mt-5 space-y-4">{area.checklist.map((item) => <li key={item} className="flex items-start gap-3 text-sm leading-relaxed text-navy"><Check size={17} className="mt-0.5 shrink-0" />{item}</li>)}</ul><CTAButton className="mt-7 w-full" /><p className="mt-4 text-center text-xs text-muted">No fee unless we win</p></aside>
    </div>
  </main>
}
