'use client'

import Image from 'next/image'
import {
  ArrowRight, BadgeCheck, BriefcaseBusiness, CalendarCheck, CarFront, Clock3, FileText, FolderSearch, Gavel,
  HandCoins, Handshake, HeartPulse, Languages, MessageSquareText, Scale, Search, Smartphone, Star, Trophy, Truck,
  type LucideIcon,
} from 'lucide-react'
import { FcGoogle } from 'react-icons/fc'
import { CaseReviewForm, CTAButton, Faq, Reveal, StarRow } from '@/components/site'
import { homeFaq } from '@/lib/faq'
import { practiceAreas } from '@/lib/practice-areas'

const reviews = [
  ['Jason R.', '“They explained every step in a way I could understand. I never felt like I had to chase anyone for an update.”', '2 weeks ago', '#1a73e8'],
  ['Laura M.', '“Ethan was patient, straightforward, and genuinely cared about how my family was doing.”', '3 weeks ago', '#c5221f'],
  ['David C.', '“The team took the stress off my shoulders and made a difficult time feel manageable.”', '1 month ago', '#188038'],
  ['Andrea S.', '“I got answers quickly and always knew what was happening with my case.”', '1 month ago', '#8430ce'],
  ['Thomas M.', '“Professional, kind, and honest from the very first conversation.”', '2 months ago', '#b06000'],
  ['Rachel B.', '“They treated me like a person, not a file. I would absolutely recommend them.”', '2 months ago', '#00796b'],
]
const stories = [
  ['$850K', 'Car accident', 'I couldn\'t work for six months. Ethan handled everything while I focused on getting better.', 'James R.', 'Pasadena, TX', '#1a73e8'],
  ['$410K', 'Workplace injury', 'My employer said I had no case. Ethan proved them wrong.', 'Daniel T.', 'Katy, TX', '#188038'],
  ['$275K', 'Rideshare accident', 'Fast, honest and always available. He answered my calls himself.', 'Ashley M.', 'Sugar Land, TX', '#c5221f'],
]
const practiceIcons = [CarFront, Truck, BriefcaseBusiness]
const benefits: [LucideIcon, string, string][] = [
  [Clock3, 'Free case review', 'An honest opinion about your case within 24 hours.'],
  [Search, 'Full accident investigation', 'Police reports, photos and witness statements.'],
  [FileText, 'Medical records and bills', 'We collect and organize the paperwork for you.'],
  [Handshake, 'Insurance negotiations', 'We handle every call, letter and offer.'],
  [HeartPulse, 'Help getting treatment', 'Even if you don’t have health insurance.'],
  [Scale, 'Trial representation', 'If the insurer won’t pay fairly, we go to court.'],
  [Smartphone, 'Your attorney’s cell number', 'You talk to Ethan, not an assistant.'],
  [CalendarCheck, 'Weekly case updates', 'You always know where your case stands.'],
  [Languages, 'Spanish-speaking staff', 'Hablamos español.'],
]
const steps: [LucideIcon, string, string][] = [
  [MessageSquareText, 'Free Case Review', 'Tell us what happened. We’ll respond within 24 hours.'],
  [FolderSearch, 'We Build Your Case', 'We investigate, gather evidence and handle the insurance companies.'],
  [HandCoins, 'You Get Paid', 'We fight for maximum compensation so you can focus on recovery.'],
]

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
            <p className="eyebrow">Houston personal injury counsel</p>
            <h1 className="mt-5 max-w-3xl font-serif text-4xl leading-[1.08] tracking-tight text-navy sm:text-5xl lg:text-[3.75rem]">Houston Car Accident Lawyer. <span className="text-amber">You Pay Nothing Unless We Win</span></h1>
            <p className="mt-6 max-w-xl text-lg leading-relaxed text-muted">Hurt in an accident? Ethan Calloway has recovered over $40 million for injured Texans. Get answers about your case in 24 hours.</p>
            <CTAButton className="mt-8" />
            <div className="mt-7 flex flex-wrap gap-3"><span className="rating-pill"><FcGoogle size={17} className="google-g" role="img" aria-label="Google" /> 4.9 <Star size={14} fill="currentColor" /> (180+ reviews)</span><span className="rating-pill"><Trophy size={15} /> 90% Success Rate</span></div>
            <p className="mt-6 text-xs text-muted">Attorney Advertising · Free case review · No fee unless we win</p>
          </div>
          <div className="relative mx-auto w-full max-w-[520px]">
            <div className="hero-photo"><Image src="/ethan-calloway.png" alt="Ethan Calloway, Houston personal injury attorney" fill priority sizes="(max-width: 768px) 90vw, 46vw" className="object-cover object-top" /></div>
            <div className="absolute -bottom-5 -left-3 max-w-[245px] rounded-2xl border border-border bg-white p-4 shadow-xl sm:-left-8"><p className="font-serif text-2xl text-navy">14 years</p><p className="mt-1 text-sm text-muted">personally representing injured Texans</p></div>
            <div className="absolute right-0 top-7 hidden rounded-2xl bg-navy px-5 py-4 text-white shadow-lg sm:block"><span className="font-serif text-3xl text-amber">$40M+</span><span className="mt-1 block text-xs text-white/75">recovered for clients</span></div>
          </div>
        </div>
      </section>

      <section className="trust-strip"><div className="mx-auto grid max-w-7xl grid-cols-2 gap-y-8 px-5 py-10 md:grid-cols-4 md:px-8">
        {[[BriefcaseBusiness, '$40M+', 'Recovered'], [Gavel, '600+', 'Cases resolved'], [BadgeCheck, '90%', 'Cases won'], [Clock3, '24h', 'Response']].map(([Icon, value, label]: any) => <div className="trust-stat" key={label}><Icon size={20} /><span className="font-serif text-3xl text-navy">{value}</span><span className="text-sm text-muted">{label}</span></div>)}
      </div><p className="mx-auto max-w-3xl px-5 pb-8 text-center text-xs leading-relaxed text-muted">Based on cases resolved by Calloway Injury Law from 2012 to 2026. Past results do not guarantee future outcomes. Every case is different.</p></section>

      <section className="section-pad" id="results"><div className="mx-auto max-w-7xl px-5 md:px-8">
        <Reveal className="mx-auto mb-12 max-w-2xl text-center"><p className="eyebrow">Client stories</p><h2 className="section-title mt-3">Real Clients. Real Results.</h2><p className="mt-4 text-muted">Over 600 injured Texans have trusted Ethan Calloway with their case.</p></Reveal>
        <Reveal><article className="featured-story"><div className="featured-photo"><Image src="/client-maria.png" alt="Maria G., a Calloway Injury Law client" fill sizes="(max-width: 768px) 90vw, 40vw" className="object-cover" /></div><div className="self-center p-7 sm:p-10"><p className="eyebrow">$2.4M Truck Accident Settlement</p><div className="stars mt-4" aria-label="5 out of 5 stars"><StarRow /></div><blockquote className="mt-4 font-serif text-xl leading-relaxed text-navy">“After the crash, the insurance company offered me $40,000. Ethan fought for 14 months and recovered $2.4 million. He called me every week and never made me feel like just another case.”</blockquote><div className="mt-6 flex flex-wrap items-center justify-between gap-3"><div className="flex items-center gap-3"><Avatar name="Maria G." photo="/client-maria.png" /><p className="text-sm font-semibold text-navy">Maria G.<span className="block font-normal text-muted">Houston, TX</span></p></div><span className="case-tag">Truck Accident · Settled 2025</span></div></div></article></Reveal>
        <div className="mt-6 grid gap-5 lg:grid-cols-3">{stories.map(([amount, type, quote, name, city, color], i) => <Reveal className="h-full" key={amount} delay={i * 0.08}><article className="result-card"><div className="flex items-center justify-between gap-3"><p className="font-serif text-4xl text-amber">{amount}</p><span className="case-tag">{type}</span></div><div className="stars mt-5"><StarRow /></div><p className="mt-4 flex-1 leading-relaxed text-muted">“{quote}”</p><div className="mt-6 flex items-center gap-3 border-t border-border pt-5"><Avatar name={name} color={color} /><p className="text-sm font-semibold text-navy">{name}<span className="block font-normal text-muted">{city}</span></p></div></article></Reveal>)}</div>
        <Reveal className="mt-14"><div className="flex flex-wrap items-center justify-between gap-4"><div className="flex items-center gap-3"><FcGoogle size={30} role="img" aria-label="Google" /><span className="flex items-center gap-2 font-medium text-navy">4.9 <StarRow /> from 180+ reviews</span></div></div><div id="reviews" className="review-track mt-5">{[...reviews, ...reviews].map(([name, quote, date, color], i) => <article className="review-card" key={`${name}-${i}`} aria-hidden={i >= reviews.length}><div className="flex items-center gap-3"><Avatar name={name} color={color} /><p className="text-sm font-semibold text-navy">{name}<span className="block text-xs font-normal text-muted">{date}</span></p><FcGoogle size={18} className="ml-auto" aria-hidden /></div><div className="stars mt-4"><StarRow /></div><p className="mt-3 text-sm leading-relaxed text-muted">{quote}</p></article>)}</div></Reveal>
        <Reveal className="mt-12 text-center"><h3 className="font-serif text-3xl text-navy">Your case could be next.</h3><CTAButton className="mt-5"/><p className="mx-auto mt-4 max-w-2xl text-xs leading-relaxed text-muted">Client testimonials and case results are specific to each case. Past results do not guarantee future outcomes. Every case is different.</p></Reveal>
      </div></section>

      <section className="section-pad bg-white"><div className="mx-auto max-w-7xl px-5 md:px-8"><Reveal><p className="eyebrow">Focused representation</p><h2 className="section-title mt-3">When life changes in a moment, we’re ready.</h2></Reveal><div className="mt-10 grid gap-5 md:grid-cols-3">{practiceAreas.map((area, i) => { const Icon = practiceIcons[i]; return <Reveal className="h-full" delay={i * .08} key={area.slug}><a href={`/practice-areas/${area.slug}`} className="practice-card"><span className="practice-icon"><Icon size={23} /></span><h3 className="mt-5 font-serif text-2xl text-navy">{area.title}</h3><p className="mt-3 flex-1 leading-relaxed text-muted">{area.summary}</p><span className="mt-5 inline-flex items-center gap-2 text-sm font-semibold text-navy">Learn more <ArrowRight size={15} /></span></a></Reveal> })}</div></div></section>

      <section className="section-pad"><div className="mx-auto max-w-7xl px-5 md:px-8"><Reveal className="flex flex-wrap items-end justify-between gap-6"><div><p className="eyebrow">Included in every case</p><h2 className="section-title mt-3">You focus on healing. Here’s what we take off your plate.</h2></div><CTAButton /></Reveal><div className="mt-10 grid gap-px overflow-hidden rounded-[1.25rem] border border-border bg-border sm:grid-cols-2 lg:grid-cols-3">{benefits.map(([Icon, title, desc]) => <div key={title} className="flex items-start gap-4 bg-white p-6"><span className="practice-icon shrink-0"><Icon size={21} /></span><div><h3 className="font-semibold text-navy">{title}</h3><p className="mt-1.5 text-sm leading-relaxed text-muted">{desc}</p></div></div>)}</div></div></section>

      <section className="section-pad bg-white"><div className="mx-auto max-w-7xl px-5 md:px-8"><Reveal className="text-center"><p className="eyebrow">Simple, clear next steps</p><h2 className="section-title mx-auto mt-3">How it works</h2></Reveal><ol className="mt-12 grid gap-5 md:grid-cols-3">{steps.map(([Icon, title, desc], i) => <li key={title}><Reveal className="h-full" delay={i * .1}><article className="step-card"><span className="step-icon"><Icon size={28} strokeWidth={1.6} /></span><p className="eyebrow mt-6">Step {i + 1}</p><h3 className="mt-2 font-serif text-2xl text-navy">{title}</h3><p className="mt-3 leading-relaxed text-muted">{desc}</p></article></Reveal></li>)}</ol></div></section>

      <section className="section-pad"><div className="mx-auto max-w-7xl px-5 md:px-8"><Reveal className="mx-auto max-w-2xl text-center"><p className="eyebrow">How much does a lawyer cost?</p><h2 className="section-title mt-3">You Pay Nothing Unless We Win</h2><p className="mt-4 text-muted">Our fee is a percentage of the money we recover for you. If we recover nothing, you owe us no fee.</p></Reveal><div className="mx-auto mt-10 grid max-w-5xl gap-5 md:grid-cols-3">{[['Free Case Review', '$0', 'No obligation. Answer in 24 hours.'], ['Settled Before Lawsuit', '33.3%', 'Only if we recover money for you.'], ['If a Lawsuit Is Filed', '40%', 'Only if we recover money for you.']].map(([name, fee, desc], i) => <Reveal key={name} delay={i * .08}><article className={`fee-card ${i === 1 ? 'fee-featured' : ''}`}>{i === 1 && <span className="most-common">Most Common</span>}<h3 className="font-serif text-xl text-navy">{name}</h3><p className="mt-5 font-serif text-5xl text-amber">{fee}</p><p className="mt-3 text-sm leading-relaxed text-muted">{desc}</p></article></Reveal>)}</div><p className="mt-7 text-center font-medium text-navy">No upfront costs. No hourly fees.</p><p className="mx-auto mt-3 max-w-2xl text-center text-xs leading-relaxed text-muted">Case expenses are advanced by the firm. Client responsibility for expenses is explained in your written fee agreement.</p><div className="mt-6 text-center"><CTAButton /></div></div></section>

      <section className="section-pad bg-white"><div className="mx-auto grid max-w-7xl items-center gap-10 px-5 md:grid-cols-[.85fr_1.15fr] md:px-8"><Reveal><div className="about-photo"><Image src="/ethan-calloway.png" alt="Attorney Ethan Calloway in his Houston office" fill sizes="(max-width: 768px) 90vw, 40vw" className="object-cover object-top"/></div></Reveal><Reveal><p className="eyebrow">Meet your attorney</p><h2 className="section-title mt-3">Ethan Calloway</h2><p className="mt-5 text-lg leading-relaxed text-muted">For 14 years, Ethan has represented injured Texans with a simple belief: every client deserves clear answers, personal attention and a lawyer who shows up.</p><p className="mt-4 leading-relaxed text-muted">Ethan earned his J.D. and is licensed by the State Bar of Texas. He personally handles every case, from your first conversation through resolution, and keeps you informed at every step.</p><div className="mt-6 flex flex-wrap gap-3"><span className="case-tag">J.D.</span><span className="case-tag">State Bar of Texas</span><span className="case-tag">Houston, Texas</span></div><CTAButton className="mt-7"/></Reveal></div></section>

      <section className="section-pad" id="faq"><div className="mx-auto grid max-w-7xl items-start gap-12 px-5 md:grid-cols-[.72fr_1.28fr] md:px-8"><aside className="md:sticky md:top-28"><p className="eyebrow">Straight answers</p><h2 className="section-title mt-3">Questions? We Have Straight Answers.</h2><p className="mt-4 leading-relaxed text-muted">Most injured clients ask us the same things before calling. Here are honest answers.</p><p className="mt-5 text-sm font-medium text-navy">Still unsure? Ask Ethan directly.</p><CTAButton className="mt-4"/></aside><div className="space-y-7"><Faq items={homeFaq} openFirst /><a href="/faq" className="inline-flex items-center gap-2 text-sm font-semibold text-navy underline underline-offset-4">See all questions and answers <ArrowRight size={15} /></a><p className="text-xs leading-relaxed text-muted">The information in this FAQ is general and is not legal advice. Every case is different. Past results do not guarantee future outcomes.</p></div></div></section>

      <section className="section-pad bg-white" id="case-review"><div className="mx-auto grid max-w-7xl gap-12 px-5 md:grid-cols-[.8fr_1.2fr] md:px-8"><Reveal><p className="eyebrow">Start with a conversation</p><h2 className="section-title mt-3">Get Your Free Case Review Today</h2><p className="mt-4 text-lg leading-relaxed text-muted">No fee unless we win. Response within 24 hours.</p><div className="mt-8 rounded-2xl bg-paper p-5"><p className="font-serif text-xl text-navy">Calloway Injury Law</p><p className="mt-2 text-sm text-muted">Houston, Texas · (713) 555-0142</p><p className="mt-1 text-sm text-muted">ethan@callowaylaw.example</p></div></Reveal><Reveal><div className="rounded-3xl border border-border bg-white p-6 shadow-lg sm:p-8"><CaseReviewForm compact/></div></Reveal></div></section>
    </main>
  )
}
