'use client'

import Image from 'next/image'
import {
  ArrowRight, Award, BadgeCheck, BriefcaseBusiness, CarFront, Check, Clock3, Gavel, GraduationCap,
  HandCoins, Scale, Truck, type LucideIcon,
} from 'lucide-react'
import { FcGoogle } from 'react-icons/fc'
import { CaseReviewForm, CTAButton, Faq, Reveal, StarRow } from '@/components/site'
import { IncludedCarousel, type IncludedCard } from '@/components/included-carousel'
import { homeFaq } from '@/lib/faq'
import { practiceAreas } from '@/lib/practice-areas'

const trustStats: [LucideIcon, string, string][] = [
  [HandCoins, '$40M+', 'Recovered'],
  [Gavel, '600+', 'Cases resolved'],
  [BadgeCheck, '90%', 'Cases won'],
  [Clock3, '24h', 'Response'],
]
const storyMetrics = [['4.9', 'Google rating'], ['180+', 'Client reviews'], ['600+', 'Clients represented'], ['14', 'Years of experience']]
const stories: { amount: string; type: string; quote: string; name: string; city: string; color?: string; photo?: string }[] = [
  { amount: '$2.4M', type: 'Truck accident', quote: 'The insurance company offered me $40,000. Ethan fought for 14 months and recovered $2.4 million.', name: 'Maria G.', city: 'Houston, TX', photo: '/client-maria.png' },
  { amount: '$850K', type: 'Car accident', quote: 'I couldn’t work for six months. Ethan handled everything while I focused on getting better.', name: 'James R.', city: 'Pasadena, TX', color: '#1a73e8' },
  { amount: '$410K', type: 'Workplace injury', quote: 'My employer said I had no case. Ethan proved them wrong.', name: 'Daniel T.', city: 'Katy, TX', color: '#188038' },
]
const practiceIcons = [CarFront, Truck, BriefcaseBusiness]
const benefits: IncludedCard[] = [
  { title: 'Full accident investigation', description: 'We gather police reports, photos, video and witness statements before they disappear.', photo: '/included/investigation.jpg' },
  { title: 'All talks with the insurance company', description: 'We take over the calls, letters and offers, so you never have to argue with an adjuster.', photo: '/included/insurance.jpg' },
  { title: 'Ethan’s cell number', description: 'Call or text your attorney directly, and get an update on your case every week.', photo: '/ethan-calloway.png' },
  { title: 'Medical records and bills', description: 'We collect and organize every document to show what the accident really cost you.', photo: '/included/medical.jpg' },
  { title: 'Trial representation, if needed', description: 'If the insurer refuses to pay fairly, we are ready to take your case to court.', photo: '/included/trial.jpg' },
]
const steps = [
  ['Free case review', 'Tell us what happened. We’ll respond within 24 hours.', '/steps/review.jpg'],
  ['We build your case', 'We gather the evidence and deal with the insurance companies.', '/steps/evidence.jpg'],
  ['You get paid', 'We fight for maximum compensation while you recover.', '/steps/paid.jpg'],
]
const feeScenarios: { title: string; rate?: number; client?: string; fee?: string }[] = [
  { title: 'If we don’t win' },
  { title: 'If we settle before a lawsuit', rate: 33.3, client: '$66.70', fee: '$33.30' },
  { title: 'If a lawsuit is filed', rate: 40, client: '$60', fee: '$40' },
]
const credentials: [LucideIcon, string, string][] = [
  [Scale, 'Licensed by the', 'State Bar of Texas'],
  [GraduationCap, 'Law degree', 'Juris Doctor'],
  [Award, 'In practice', '14 Years'],
]

/** Decorative laurel branch, mirrored with `flip`. */
function Laurel({ flip = false }: { flip?: boolean }) {
  const leaves = [[27, 88, -62], [17, 75, -42], [11, 59, -20], [10, 42, 2], [14, 26, 22], [23, 12, 42]]
  return <svg className="laurel" viewBox="0 0 48 100" aria-hidden style={flip ? { transform: 'scaleX(-1)' } : undefined}>
    <path d="M40 95C8 78 6 36 30 8" fill="none" stroke="currentColor" strokeWidth="1.5" />
    {leaves.map(([x, y, angle]) => <g key={y} transform={`translate(${x} ${y}) rotate(${angle})`}><path d="M0 8C-7 2-6-6 0-11 6-6 7 2 0 8Z" fill="currentColor" /><path d="M0 8C-7 2-6-6 0-11 6-6 7 2 0 8Z" fill="currentColor" transform="translate(11 2) rotate(48) scale(.85)" /></g>)}
  </svg>
}

/** Reviewer picture. Pass `photo` to show a real image; otherwise it falls back to the initial. */
function Avatar({ name, color, photo }: { name: string; color?: string; photo?: string }) {
  return <span className="review-avatar" style={{ background: color }} aria-hidden>{photo ? <Image src={photo} alt="" width={88} height={88} /> : name[0]}</span>
}

export default function LandingPage() {
  return (
    <main id="home">
      <section className="hero-section">
        <div className="mx-auto grid max-w-7xl items-center gap-12 px-5 py-16 md:grid-cols-[1.08fr_.92fr] md:px-8 md:py-24">
          <div className="relative z-10">
            <span className="rating-pill"><FcGoogle size={18} role="img" aria-label="Google" /> 4.9 <StarRow /> (180+ reviews)</span>
            <h1 className="mt-5 max-w-3xl font-serif text-4xl leading-[1.08] tracking-tight text-navy sm:text-5xl lg:text-[3.75rem]">Houston Car Accident Lawyer. <span className="text-amber">You Pay Nothing Unless We Win</span></h1>
            <p className="mt-6 max-w-xl text-lg leading-relaxed text-muted">Hurt in an accident? Ethan Calloway has recovered over $40 million for injured Texans. Get answers about your case in 24 hours.</p>
            <CTAButton className="mt-8" />
            <ul className="mt-7 flex flex-wrap gap-x-6 gap-y-2.5 text-base font-medium text-navy">{['90% success rate', 'Free case review', 'No fee unless we win'].map((item) => <li key={item} className="flex items-center gap-2"><Check size={18} strokeWidth={2.5} className="text-amber" />{item}</li>)}</ul>
          </div>
          <div className="relative mx-auto w-full max-w-[520px]">
            <div className="hero-photo"><Image src="/ethan-calloway.png" alt="Ethan Calloway, Houston personal injury attorney" fill priority sizes="(max-width: 768px) 90vw, 46vw" className="object-cover object-top" /></div>
            <div className="absolute -bottom-5 -left-3 max-w-[245px] rounded-2xl border border-border bg-white p-4 shadow-xl sm:-left-8"><p className="font-serif text-2xl text-navy">14 years</p><p className="mt-1 text-sm text-muted">personally representing injured Texans</p></div>
            <div className="absolute right-0 top-7 hidden rounded-2xl bg-navy px-5 py-4 text-white shadow-lg sm:block"><span className="font-serif text-3xl text-amber">$40M+</span><span className="mt-1 block text-xs text-white/75">recovered for clients</span></div>
          </div>
        </div>
      </section>

      <section className="trust-strip"><div className="mx-auto grid max-w-7xl grid-cols-2 gap-x-4 gap-y-8 px-5 py-10 md:px-8 lg:grid-cols-4">
        {trustStats.map(([Icon, value, label]) => <div className="trust-stat" key={label}><Icon strokeWidth={1.4} aria-hidden /><div><p className="font-serif text-3xl leading-none text-navy">{value}</p><p className="mt-1.5 text-sm text-muted">{label}</p></div></div>)}
      </div></section>

      <section className="section-pad" id="results"><div className="mx-auto max-w-7xl px-5 md:px-8">
        <Reveal className="mx-auto max-w-2xl text-center"><p className="eyebrow">Client stories</p><h2 className="section-title mt-3">Real Clients. Real Results.</h2><p className="mt-4 text-lg leading-relaxed text-muted">Every case starts with someone having one of the worst weeks of their life. Here is how it ended for three of them.</p></Reveal>
        <Reveal className="mt-10"><dl className="metric-row">{storyMetrics.map(([value, label]) => <div key={label}><dt>{label}</dt><dd>{label === 'Google rating' && <FcGoogle size={24} aria-hidden />}{value}</dd></div>)}</dl></Reveal>
        <div className="mt-10 grid gap-5 lg:grid-cols-3">{stories.map(({ amount, type, quote, name, city, color, photo }, i) => <Reveal className="h-full" key={amount} delay={i * 0.08}><article className="result-card"><div className="flex items-center justify-between gap-3"><p className="font-serif text-4xl text-amber">{amount}</p><span className="case-tag">{type}</span></div><p className="mt-6 flex-1 text-lg leading-relaxed text-navy">“{quote}”</p><div className="mt-7 flex items-center gap-3 border-t border-border pt-5"><Avatar name={name} color={color} photo={photo} /><p className="text-sm font-semibold text-navy">{name}<span className="block font-normal text-muted">{city}</span></p></div></article></Reveal>)}</div>
        <Reveal className="mt-12 text-center"><h3 className="font-serif text-3xl text-navy">Your case could be next.</h3><CTAButton className="mt-5" /></Reveal>
      </div></section>

      <section className="section-pad bg-white"><div className="mx-auto max-w-7xl px-5 md:px-8"><Reveal><p className="eyebrow">Focused representation</p><h2 className="section-title mt-3">When life changes in a moment, we’re ready.</h2></Reveal><div className="mt-10 grid gap-5 md:grid-cols-3">{practiceAreas.map((area, i) => { const Icon = practiceIcons[i]; return <Reveal className="h-full" delay={i * .08} key={area.slug}><a href={`/practice-areas/${area.slug}`} className="practice-card"><span className="practice-icon"><Icon size={23} /></span><h3 className="mt-5 font-serif text-2xl text-navy">{area.title}</h3><p className="mt-3 flex-1 leading-relaxed text-muted">{area.summary}</p><span className="mt-5 inline-flex items-center gap-2 text-sm font-semibold text-navy">Learn more <ArrowRight size={15} /></span></a></Reveal> })}</div></div></section>

      <section className="section-pad overflow-hidden"><div className="mx-auto max-w-7xl px-5 md:px-8"><IncludedCarousel cards={benefits} /></div></section>

      <section className="section-pad process-section"><div className="mx-auto max-w-7xl px-5 md:px-8"><Reveal className="text-center"><h2 className="section-title mx-auto">How it works</h2><p className="mt-4 text-lg text-muted">Get an answer about your case within 24 hours.</p></Reveal><Reveal className="mt-12"><ol className="process-card">{steps.map(([title, desc, photo], i) => <li key={title}><div className="process-photo"><Image src={photo} alt="" fill sizes="(min-width: 768px) 405px, 100vw" className="object-cover" /></div><div className="process-text"><span aria-hidden>{i + 1}</span><h3>{title}</h3><p>{desc}</p></div></li>)}</ol></Reveal></div></section>

      <section className="section-pad"><div className="mx-auto max-w-5xl px-5 md:px-8"><Reveal className="mx-auto max-w-2xl text-center"><p className="eyebrow">How much does a lawyer cost?</p><h2 className="section-title mt-3">You Pay Nothing Unless We Win</h2><p className="mt-4 text-lg text-muted">No upfront costs. No hourly fees. Here is where each $100 we recover goes.</p></Reveal>
        <Reveal className="mt-10"><div className="fee-panel">{feeScenarios.map(({ title, fee, client, rate }) => <div key={title} className="fee-row"><div><h3 className="font-serif text-xl text-navy">{title}</h3><p className="mt-1 text-sm text-muted">{rate ? `Our fee: ${rate}%` : 'Our fee: $0'}</p></div>{rate ? <div className="fee-bar"><div className="fee-client" style={{ width: `${100 - rate}%` }}><b>{client}</b><span>to you*</span></div><div className="fee-firm" style={{ width: `${rate}%` }}><b>{fee}</b><span>our fee</span></div></div> : <div className="fee-bar fee-empty"><b>$0</b><span>You owe us no fee</span></div>}</div>)}<p className="text-xs text-muted">*Before case expenses.</p></div></Reveal>
        <div className="mt-9 text-center"><CTAButton /></div></div></section>

      <section className="section-pad bg-white"><div className="mx-auto grid max-w-7xl items-center gap-10 px-5 md:grid-cols-[.85fr_1.15fr] md:px-8"><Reveal><div className="about-photo"><Image src="/ethan-calloway.png" alt="Attorney Ethan Calloway in his Houston office" fill sizes="(max-width: 768px) 90vw, 40vw" className="object-cover object-top"/></div></Reveal><Reveal><p className="eyebrow">Meet your attorney</p><h2 className="section-title mt-3">Ethan Calloway</h2><p className="mt-5 text-lg leading-relaxed text-muted">For 14 years, Ethan has represented injured Texans with a simple belief: every client deserves clear answers, personal attention and a lawyer who shows up.</p><p className="mt-4 leading-relaxed text-muted">Ethan earned his J.D. and is licensed by the State Bar of Texas. He personally handles every case, from your first conversation through resolution, and keeps you informed at every step.</p><div className="credentials"><Laurel /><ul>{credentials.map(([Icon, top, bottom]) => <li key={bottom}><Icon size={34} strokeWidth={1.4} aria-hidden /><p>{top}<b>{bottom}</b></p></li>)}</ul><Laurel flip /></div><CTAButton className="mt-7"/></Reveal></div></section>

      <section className="section-pad" id="faq"><div className="mx-auto grid max-w-7xl items-start gap-12 px-5 md:grid-cols-[.72fr_1.28fr] md:px-8"><aside className="md:sticky md:top-28"><p className="eyebrow">Straight answers</p><h2 className="section-title mt-3">Questions? We Have Straight Answers.</h2><p className="mt-4 leading-relaxed text-muted">Most injured clients ask us the same things before calling. Here are honest answers.</p><p className="mt-5 text-sm font-medium text-navy">Still unsure? Ask Ethan directly.</p><CTAButton className="mt-4"/></aside><div className="space-y-7"><Faq items={homeFaq} openFirst /><a href="/faq" className="inline-flex items-center gap-2 text-sm font-semibold text-navy underline underline-offset-4">See all questions and answers <ArrowRight size={15} /></a></div></div></section>

      <section className="section-pad bg-white" id="case-review"><div className="mx-auto grid max-w-7xl gap-12 px-5 md:grid-cols-[.8fr_1.2fr] md:px-8"><Reveal><p className="eyebrow">Start with a conversation</p><h2 className="section-title mt-3">Get Your Free Case Review Today</h2><p className="mt-4 text-lg leading-relaxed text-muted">No fee unless we win. Response within 24 hours.</p><div className="mt-8 rounded-2xl bg-paper p-5"><p className="font-serif text-xl text-navy">Calloway Injury Law</p><p className="mt-2 text-sm text-muted">Houston, Texas · <a href="tel:+17135550142" className="underline-offset-4 hover:underline">(713) 555-0142</a></p><p className="mt-1 text-sm text-muted">ethan@callowaylaw.example</p></div></Reveal><Reveal><div className="rounded-3xl border border-border bg-white p-6 shadow-lg sm:p-8"><CaseReviewForm compact/></div></Reveal></div></section>
    </main>
  )
}
