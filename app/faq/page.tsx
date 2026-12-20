import type { Metadata } from 'next'
import Link from 'next/link'
import { ArrowLeft } from 'lucide-react'
import { CTAButton, FaqGroups } from '@/components/site'
import { faqGroups } from '@/lib/faq'

export const metadata: Metadata = {
  title: 'Personal Injury FAQ | Calloway Injury Law',
  description: 'Straight answers about fees, deadlines, insurance offers and what to expect from a personal injury case in Houston, Texas.',
}

const faqSchema = {
  '@context': 'https://schema.org',
  '@type': 'FAQPage',
  mainEntity: faqGroups.flatMap(({ items }) => items).map(([question, answer]) => ({
    '@type': 'Question',
    name: question,
    acceptedAnswer: { '@type': 'Answer', text: answer },
  })),
}

export default function FaqPage() {
  return <main className="mx-auto max-w-3xl px-5 py-14 md:py-20">
    <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(faqSchema).replace(/</g, '\\u003c') }} />
    <Link href="/" className="inline-flex items-center gap-2 text-sm font-semibold text-navy"><ArrowLeft size={15} /> Home</Link>
    <h1 className="section-title mt-8">Straight answers to the questions injured clients ask us most</h1>
    <div className="mt-12"><FaqGroups groups={faqGroups} openFirst /></div>
    <div className="mt-12 rounded-2xl bg-navy p-6 text-white sm:p-8"><h2 className="font-serif text-2xl">Your question isn’t here?</h2><p className="mt-2 leading-relaxed text-white/75">Get answers about your specific case in 24 hours. Free and with no obligation.</p><CTAButton className="mt-5" /></div>
    <p className="mt-6 text-xs leading-relaxed text-muted">The information in this FAQ is general and is not legal advice. Every case is different. Past results do not guarantee future outcomes.</p>
  </main>
}
