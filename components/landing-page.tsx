'use client'

import Image from 'next/image'
import { useEffect, useRef, useState } from 'react'
import { motion, useReducedMotion } from 'framer-motion'
import { useForm } from 'react-hook-form'
import { Button } from '@/components/ui/button'
import { z } from 'zod'
import { zodResolver } from '@hookform/resolvers/zod'
import {
  ArrowDown, ArrowRight, BadgeCheck, BriefcaseBusiness, CarFront, Check,
  ChevronDown, Clock3, Gavel, HeartHandshake, Menu, Play, ShieldCheck,
  Star, Trophy, Truck, X,
} from 'lucide-react'

const CTA = 'Get a Free Case Review'
const schema = z.object({
  name: z.string().trim().min(2, 'Please enter your name.'),
  phone: z.string().trim().min(7, 'Please enter a valid phone number.'),
  accidentType: z.enum(['Car Accident', 'Truck Accident', 'Workplace Injury', 'Other'], { error: 'Please select an accident type.' }),
  message: z.string().max(1000, 'Please keep your message under 1,000 characters.').optional(),
})
type CaseForm = z.infer<typeof schema>

const faqGroups = [
  { label: 'Cost', items: [
    ['I can\'t afford a lawyer. How much will this cost me?', 'Nothing upfront. We work on contingency: our fee is a percentage of what we recover for you (33.3% if settled before a lawsuit, 40% if a lawsuit is filed). No hourly fees, no retainers, no surprise bills.'],
    ['What happens if we lose?', 'You owe us no attorney fees. That\'s our No-Win, No-Fee Promise. How case expenses are handled is explained clearly in your written agreement before you sign anything.'],
    ['Is the case review really free?', 'Yes. No cost and no obligation. You\'ll get an honest opinion about your case within 24 hours, even if we\'re not the right fit.'],
  ]},
  { label: 'Your case', items: [
    ['Is my case even worth it? My injuries don\'t seem that serious.', 'Many injuries, like whiplash or back and neck damage, get worse weeks after an accident. Medical bills, lost wages and pain add up quickly. A free review is the only way to know what your case is really worth.'],
    ['The insurance company already offered me money. Should I accept it?', 'Not before talking to a lawyer. First offers are often far below what a case is worth, and once you accept, you usually can\'t ask for more. Let us review the offer first, for free.'],
    ['The accident was partly my fault. Can I still get compensation?', 'Often, yes. Texas follows a modified comparative fault rule: you can still recover compensation as long as you are not more than 50% responsible.'],
    ['Is it too late to file a claim?', 'In Texas, you generally have two years from the date of the accident to file a personal injury lawsuit, but evidence disappears fast. The sooner we start, the stronger your case.'],
  ]},
  { label: 'The process', items: [
    ['How long will my case take?', 'Many cases settle within a few months; more complex cases can take a year or longer. We\'ll give you a realistic timeline in your free review and send you weekly updates.'],
    ['Will I have to go to court?', 'Most cases settle without going to trial. If the insurance company refuses to pay fairly, Ethan is ready to take your case to court, and you\'ll be prepared every step of the way.'],
    ['I\'m still getting medical treatment. Should I wait to call?', 'No. Calling early protects your evidence and your rights. We can also help you get treatment, even if you don\'t have health insurance.'],
  ]},
  { label: 'Trust', items: [
    ['Will I actually talk to my lawyer, or just an assistant?', 'You\'ll talk to Ethan. He personally handles every case and gives clients his direct cell phone number.'],
    ['Why should I choose Calloway Injury Law over a big firm?', '14 years of experience, 600+ clients represented, a 90% success rate and personal attention a big firm can\'t offer. You\'re a client, not a case number.'],
    ['Do you speak Spanish?', 'Yes. Our team includes Spanish-speaking staff. Hablamos español.'],
  ]},
]
const reviews = [
  ['JR', '“They explained every step in a way I could understand. I never felt like I had to chase anyone for an update.”', '2 weeks ago'],
  ['LM', '“Ethan was patient, straightforward, and genuinely cared about how my family was doing.”', '3 weeks ago'],
  ['DC', '“The team took the stress off my shoulders and made a difficult time feel manageable.”', '1 month ago'],
  ['AS', '“I got answers quickly and always knew what was happening with my case.”', '1 month ago'],
  ['TM', '“Professional, kind, and honest from the very first conversation.”', '2 months ago'],
  ['RB', '“They treated me like a person, not a file. I would absolutely recommend them.”', '2 months ago'],
]
const stories = [
  ['$850K', 'Car accident', 'I couldn\'t work for six months. Ethan handled everything while I focused on getting better.', 'James R.', 'Pasadena, TX'],
  ['$410K', 'Workplace injury', 'My employer said I had no case. Ethan proved them wrong.', 'Daniel T.', 'Katy, TX'],
  ['$275K', 'Rideshare accident', 'Fast, honest and always available. He answered my calls himself.', 'Ashley M.', 'Sugar Land, TX'],
]
const benefits = [
  'Free case review in 24 hours', 'Full accident investigation (police reports, photos, witnesses)',
  'Medical records and bills handled for you', 'All negotiation with insurance companies',
  'Help getting medical treatment, even without insurance', 'Trial representation if needed',
  'Direct cell phone access to your attorney', 'Spanish-speaking staff available',
]
const promises = [
  ['The No-Win, No-Fee Promise', 'If we don\'t recover money for you, you owe us no fees.'],
  ['24-Hour Response Guarantee', 'Every inquiry gets a response from our team within 24 hours.'],
  ['You\'ll Always Talk to Your Attorney', 'Your case is never handed off to an assistant.'],
  ['Weekly Case Updates', 'You\'ll always know exactly where your case stands.'],
]

function CaseReviewForm({ compact = false, onDone }: { compact?: boolean; onDone?: () => void }) {
  const [sent, setSent] = useState(false)
  const { register, handleSubmit, reset, formState: { errors } } = useForm<CaseForm>({ resolver: zodResolver(schema) })
  const submit = handleSubmit(() => {
    setSent(true)
    reset()
    onDone?.()
  })
  if (sent) return <div className="rounded-2xl border border-border bg-paper p-6 text-center" role="status"><BadgeCheck className="mx-auto mb-3 text-navy" size={28} /><p className="font-semibold text-navy">Thanks for reaching out.</p><p className="mt-2 text-sm text-muted">This prototype does not transmit or store your information.</p><button className="mt-4 text-sm font-semibold text-navy underline underline-offset-4" onClick={() => setSent(false)}>Send another request</button></div>
  return <form onSubmit={submit} className={compact ? 'grid gap-4 sm:grid-cols-2' : 'grid gap-4'}>
    <label className="field-label">Name<input {...register('name')} placeholder="Your name" autoComplete="name" aria-invalid={!!errors.name} />{errors.name && <span className="field-error">{errors.name.message}</span>}</label>
    <label className="field-label">Phone<input {...register('phone')} placeholder="(713) 555-0123" type="tel" autoComplete="tel" aria-invalid={!!errors.phone} />{errors.phone && <span className="field-error">{errors.phone.message}</span>}</label>
    <label className="field-label sm:col-span-2">Accident type<select {...register('accidentType')} defaultValue="" aria-invalid={!!errors.accidentType}><option value="" disabled>Select an accident type</option><option>Car Accident</option><option>Truck Accident</option><option>Workplace Injury</option><option>Other</option></select>{errors.accidentType && <span className="field-error">{errors.accidentType.message}</span>}</label>
    <label className="field-label sm:col-span-2">Message <span className="font-normal text-muted">(optional)</span><textarea {...register('message')} placeholder="Tell us a little about what happened" rows={compact ? 3 : 4} aria-invalid={!!errors.message} />{errors.message && <span className="field-error">{errors.message.message}</span>}</label>
    <button type="submit" className="cta-button w-full sm:col-span-2">{CTA}<ArrowRight size={17} /></button>
    <p className="sm:col-span-2 text-xs leading-relaxed text-muted">Submitting this prototype form does not contact a law firm or create an attorney-client relationship.</p>
  </form>
}

function ReviewDialog({ open, onClose }: { open: boolean; onClose: () => void }) {
  const ref = useRef<HTMLDialogElement>(null)
  useEffect(() => {
    const dialog = ref.current
    if (!dialog) return
    if (open && !dialog.open) dialog.showModal()
    if (!open && dialog.open) dialog.close()
  }, [open])
  return <dialog ref={ref} onClose={onClose} onClick={(event) => { if (event.target === ref.current) onClose() }} className="review-dialog">
    <div className="flex items-start justify-between gap-4"><div><p className="eyebrow">A conversation, not a commitment</p><h2 className="mt-2 font-serif text-3xl text-navy">Let’s talk about your case.</h2><p className="mt-2 max-w-md text-sm leading-relaxed text-muted">Share a few details and see what your next step might be.</p></div><button onClick={onClose} className="icon-button" aria-label="Close case review form"><X size={20} /></button></div>
    <div className="mt-6"><CaseReviewForm /></div>
  </dialog>
}

function Reveal({ children, className = '', delay = 0 }: { children: React.ReactNode; className?: string; delay?: number }) {
  const reduceMotion = useReducedMotion()
  return <motion.div className={className} initial={reduceMotion ? false : { opacity: 0, y: 18 }} whileInView={reduceMotion ? undefined : { opacity: 1, y: 0 }} viewport={{ once: true, amount: 0.12 }} transition={{ duration: 0.55, delay, ease: 'easeOut' }}>{children}</motion.div>
}

function CTAButton({ onClick, className = '' }: { onClick: () => void; className?: string }) {
  return <Button onClick={onClick} className={`cta-button ${className}`}>{CTA}<ArrowRight data-icon="inline-end" /></Button>
}

export default function LandingPage() {
  const [dialogOpen, setDialogOpen] = useState(false)
  const [showMobileCta, setShowMobileCta] = useState(false)
  const [counter, setCounter] = useState(0)
  const heroRef = useRef<HTMLElement>(null)
  const reduceMotion = useReducedMotion()

  useEffect(() => {
    const node = heroRef.current
    if (!node) return
    const observer = new IntersectionObserver(([entry]) => setShowMobileCta(!entry.isIntersecting), { threshold: 0.05 })
    observer.observe(node)
    return () => observer.disconnect()
  }, [])

  useEffect(() => {
    if (reduceMotion) { setCounter(90); return }
    let frame = 0
    let start = 0
    let raf = 0
    const step = (time: number) => {
      if (!start) start = time
      const progress = Math.min((time - start) / 1200, 1)
      setCounter(Math.round(progress * 90))
      if (progress < 1) raf = requestAnimationFrame(step)
    }
    const observer = new IntersectionObserver(([entry]) => {
      if (entry.isIntersecting && !frame) { frame = 1; raf = requestAnimationFrame(step) }
    }, { threshold: 0.4 })
    const target = document.getElementById('success-rate')
    if (target) observer.observe(target)
    return () => { observer.disconnect(); cancelAnimationFrame(raf) }
  }, [reduceMotion])

  return <>
    <ReviewDialog open={dialogOpen} onClose={() => setDialogOpen(false)} />
    <header className="sticky top-0 z-40 border-b border-border/80 bg-paper/95 backdrop-blur-md">
      <div className="mx-auto flex max-w-7xl items-center justify-between gap-3 px-3 py-4 sm:px-5 lg:px-8">
        <a href="#home" className="brand-mark" aria-label="Calloway Injury Law home"><span className="brand-icon"><Gavel size={18} /></span><span>Calloway <b>Injury Law</b></span></a>
        <div className="flex items-center gap-5"><span className="hidden text-sm font-medium text-navy md:inline">(713) 555-0142</span><CTAButton onClick={() => setDialogOpen(true)} /></div>
      </div>
    </header>

    <main id="home">
      <section ref={heroRef} className="hero-section">
        <div className="mx-auto grid max-w-7xl items-center gap-12 px-5 py-16 md:grid-cols-[1.08fr_.92fr] md:px-8 md:py-24">
          <div className="relative z-10">
            <p className="eyebrow">Houston personal injury counsel</p>
            <h1 className="mt-5 max-w-3xl font-serif text-4xl leading-[1.08] tracking-tight text-navy sm:text-5xl lg:text-[3.75rem]">Houston Car Accident Lawyer — <span className="text-amber">You Pay Nothing Unless We Win</span></h1>
            <p className="mt-6 max-w-xl text-lg leading-relaxed text-muted">Hurt in an accident? Ethan Calloway has recovered over $40 million for injured Texans. Get answers about your case in 24 hours.</p>
            <CTAButton onClick={() => setDialogOpen(true)} className="mt-8" />
            <div className="mt-7 flex flex-wrap gap-3"><span className="rating-pill"><Star size={15} fill="currentColor" /> 4.9 Google Rating (180+ reviews)</span><span className="rating-pill"><Trophy size={15} /> 90% Success Rate</span></div>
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
      </div><div className="mx-auto flex max-w-7xl flex-wrap items-center justify-center gap-x-12 gap-y-4 border-t border-border px-5 py-5 text-[11px] font-bold tracking-[.16em] text-muted/70 grayscale md:px-8"><span>STATE BAR OF TEXAS</span><span>HOUSTON BAR ASSOCIATION</span><span>AAJ MEMBER</span><span>SUPER LAWYERS</span></div></section>

      <section className="section-pad" id="results"><div className="mx-auto max-w-7xl px-5 md:px-8">
        <Reveal className="mx-auto mb-12 max-w-2xl text-center"><p className="eyebrow">Client stories</p><h2 className="section-title mt-3">Real Clients. Real Results.</h2><p className="mt-4 text-muted">Over 600 injured Texans have trusted Ethan Calloway with their case.</p></Reveal>
        <Reveal><article className="featured-story"><div className="featured-photo"><Image src="/client-maria.png" alt="Maria G., a Calloway Injury Law client" fill sizes="(max-width: 768px) 90vw, 40vw" className="object-cover" /></div><div className="p-7 sm:p-10"><p className="eyebrow text-amber">$2.4M Truck Accident Settlement</p><div className="stars mt-4" aria-label="5 out of 5 stars"><StarRow /></div><blockquote className="mt-4 font-serif text-xl leading-relaxed text-navy">“After the crash, the insurance company offered me $40,000. Ethan fought for 14 months and recovered $2.4 million. He called me every week and never made me feel like just another case.”</blockquote><p className="mt-5 text-sm font-semibold text-navy">— Maria G., Houston, TX</p><span className="case-tag mt-5 inline-flex">Truck Accident · Settled 2025</span></div></article></Reveal>
        <div className="mt-6 grid gap-5 md:grid-cols-3">{stories.map(([amount, type, quote, name, city], i) => <Reveal key={amount} delay={i * 0.08}><article className="result-card"><p className="font-serif text-4xl text-amber">{amount}</p><span className="case-tag mt-3">{type}</span><div className="stars mt-4"><StarRow /></div><p className="mt-4 min-h-20 leading-relaxed text-muted">“{quote}”</p><p className="mt-5 text-sm font-semibold text-navy">{name} <span className="font-normal text-muted">· {city}</span></p></article></Reveal>)}</div>
        <Reveal className="mt-14"><div className="flex flex-wrap items-center justify-between gap-4"><div className="flex items-center gap-3"><span className="google-word">Google</span><span className="font-medium text-navy">4.9 from 180+ Google Reviews</span></div><a href="#reviews" className="inline-flex items-center gap-2 text-sm font-semibold text-navy underline underline-offset-4">Read all reviews <ArrowRight size={15} /></a></div><div id="reviews" className="review-track mt-5">{[...reviews, ...reviews].map(([initials, quote, date], i) => <article className="review-card" key={`${initials}-${i}`}><div className="flex items-center justify-between"><span className="review-avatar">{initials}</span><span className="text-xs text-muted">{date}</span></div><div className="stars mt-4"><StarRow /></div><p className="mt-3 text-sm leading-relaxed text-muted">{quote}</p></article>)}</div></Reveal>
        <Reveal className="mt-10"><div className="video-card"><Image src="/client-robert.png" alt="Robert's story video testimonial thumbnail" fill sizes="(max-width: 768px) 90vw, 70vw" className="object-cover object-center" /><div className="video-overlay"><span className="play-circle"><Play fill="currentColor" size={23} /></span><CTAButton onClick={() => setDialogOpen(true)} /></div></div><p className="mt-4 text-center font-medium text-navy">Watch Robert&apos;s story: from hospital bed to $1.1M recovery.</p></Reveal>
        <Reveal className="mt-12"><div className="flex flex-wrap items-center justify-center gap-x-12 gap-y-6 border-y border-border py-7 text-[11px] font-bold tracking-[.14em] text-muted/70 grayscale"><span>HOUSTON CHRONICLE</span><span>ABC 13 HOUSTON</span><span>HOUSTON BAR ASSOCIATION</span><span>TEXAS TRIAL LAWYERS</span></div></Reveal>
        <Reveal className="mt-12 text-center"><h3 className="font-serif text-3xl text-navy">Your case could be next.</h3><CTAButton onClick={() => setDialogOpen(true)} className="mt-5"/><p className="mx-auto mt-4 max-w-2xl text-xs leading-relaxed text-muted">Client testimonials and case results are specific to each case. Past results do not guarantee future outcomes. Every case is different.</p></Reveal>
      </div></section>

      <section className="section-pad bg-white"><div className="mx-auto max-w-7xl px-5 md:px-8"><Reveal><p className="eyebrow">Focused representation</p><h2 className="section-title mt-3">When life changes in a moment, we’re ready.</h2></Reveal><div className="mt-10 grid gap-5 md:grid-cols-3">{[[CarFront, 'Car Accidents', 'A crash can upend your routine and your finances. We handle the insurer, investigation and claim while you focus on healing.'], [Truck, 'Truck Accidents', 'Commercial vehicle cases call for fast evidence gathering and experienced, thorough investigation.'], [BriefcaseBusiness, 'Workplace Injuries', 'When a workplace injury affects your future, we help you understand your options and pursue the recovery you may be owed.']].map(([Icon, title, desc]: any, i) => <Reveal delay={i * .08} key={title}><article className="practice-card"><span className="practice-icon"><Icon size={23} /></span><h3 className="mt-5 font-serif text-2xl text-navy">{title}</h3><p className="mt-3 leading-relaxed text-muted">{desc}</p></article></Reveal>)}</div></div></section>

      <section className="section-pad"><div className="mx-auto grid max-w-7xl gap-10 px-5 md:grid-cols-[.8fr_1.2fr] md:px-8"><Reveal><p className="eyebrow">The support you deserve</p><h2 className="section-title mt-3">What’s included in your case</h2><p className="mt-4 leading-relaxed text-muted">You don’t have to figure it all out alone. Our team takes on the details so you can focus on getting better.</p><CTAButton onClick={() => setDialogOpen(true)} className="mt-7"/></Reveal><div className="grid gap-x-8 gap-y-5 sm:grid-cols-2">{benefits.map((item, i) => <Reveal key={item} delay={i * .035}><div className="flex items-start gap-3 border-b border-border pb-4"><Check size={18} className="mt-1 shrink-0 text-navy"/><span className="leading-relaxed text-navy">{item}</span></div></Reveal>)}</div></div></section>

      <section className="section-pad bg-white"><div className="mx-auto max-w-7xl px-5 md:px-8"><Reveal className="text-center"><p className="eyebrow">Simple, clear next steps</p><h2 className="section-title mt-3">How it works</h2></Reveal><div className="relative mt-12 grid gap-8 md:grid-cols-3">{[['1', 'Free Case Review', 'Tell us what happened. We’ll respond within 24 hours.'], ['2', 'We Build Your Case', 'We investigate, gather evidence and handle the insurance companies.'], ['3', 'You Get Paid', 'We fight for maximum compensation so you can focus on recovery.']].map(([num, title, desc], i) => <Reveal key={num} delay={i * .1}><article className="step-card"><span className="step-number">{num}</span><h3 className="mt-5 font-serif text-2xl text-navy">{title}</h3><p className="mt-3 leading-relaxed text-muted">{desc}</p></article></Reveal>)}</div></div></section>

      <section className="section-pad"><div className="mx-auto max-w-7xl px-5 md:px-8"><Reveal className="mx-auto max-w-2xl text-center"><p className="eyebrow">Straightforward fees</p><h2 className="section-title mt-3">You Pay Nothing Unless We Win</h2><p className="mt-4 text-muted">No upfront costs. No hourly fees.</p></Reveal><div className="mx-auto mt-10 grid max-w-5xl gap-5 md:grid-cols-3">{[['Free Case Review', '$0', 'No obligation. Answer in 24 hours.'], ['Settled Before Lawsuit', '33.3%', 'Only if we recover money for you.'], ['If a Lawsuit Is Filed', '40%', 'Only if we recover money for you.']].map(([name, fee, desc], i) => <Reveal key={name} delay={i * .08}><article className={`fee-card ${i === 1 ? 'fee-featured' : ''}`}>{i === 1 && <span className="most-common">Most Common</span>}<h3 className="font-serif text-xl text-navy">{name}</h3><p className="mt-5 font-serif text-5xl text-amber">{fee}</p><p className="mt-3 text-sm leading-relaxed text-muted">{desc}</p></article></Reveal>)}</div><p className="mt-7 text-center font-medium text-navy">No upfront costs. No hourly fees.</p><p className="mx-auto mt-3 max-w-2xl text-center text-xs leading-relaxed text-muted">Case expenses are advanced by the firm. Client responsibility for expenses is explained in your written fee agreement.</p><div className="mt-6 text-center"><CTAButton onClick={() => setDialogOpen(true)} /></div></div></section>

      <section className="section-pad bg-navy text-white" id="success-rate"><div className="mx-auto max-w-7xl px-5 md:px-8"><Reveal className="text-center"><p className="eyebrow text-white/65">A record built case by case</p><h2 className="mt-3 font-serif text-4xl text-white sm:text-5xl">We win <span className="text-amber">{counter}%</span> of our cases</h2><p className="mx-auto mt-4 max-w-2xl text-white/75">Over 600 clients represented. Real results, backed by 14 years of experience.</p><p className="mx-auto mt-4 max-w-3xl text-xs leading-relaxed text-white/55">Based on cases resolved by Calloway Injury Law from 2012–2026. Past results do not guarantee future outcomes. Every case is different.</p></Reveal><div className="mt-10 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">{promises.map(([title, desc], i) => <Reveal key={title} delay={i * .06}><article className="promise-card"><ShieldCheck size={23} className="text-amber"/><h3 className="mt-4 font-semibold text-white">{title}</h3><p className="mt-2 text-sm leading-relaxed text-white/65">{desc}</p></article></Reveal>)}</div><div className="mt-8 text-center"><CTAButton onClick={() => setDialogOpen(true)} /></div></div></section>

      <section className="section-pad bg-white"><div className="mx-auto grid max-w-7xl items-center gap-10 px-5 md:grid-cols-[.85fr_1.15fr] md:px-8"><Reveal><div className="about-photo"><Image src="/ethan-calloway.png" alt="Attorney Ethan Calloway in his Houston office" fill sizes="(max-width: 768px) 90vw, 40vw" className="object-cover object-top"/></div></Reveal><Reveal><p className="eyebrow">Meet your attorney</p><h2 className="section-title mt-3">Ethan Calloway</h2><p className="mt-5 text-lg leading-relaxed text-muted">For 14 years, Ethan has represented injured Texans with a simple belief: every client deserves clear answers, personal attention and a lawyer who shows up.</p><p className="mt-4 leading-relaxed text-muted">Ethan earned his J.D. and is licensed by the State Bar of Texas. He personally handles every case, from your first conversation through resolution, and keeps you informed at every step.</p><div className="mt-6 flex flex-wrap gap-3"><span className="case-tag">J.D.</span><span className="case-tag">State Bar of Texas</span><span className="case-tag">Houston, Texas</span></div><CTAButton onClick={() => setDialogOpen(true)} className="mt-7"/></Reveal></div></section>

      <section className="section-pad" id="faq"><div className="mx-auto grid max-w-7xl items-start gap-12 px-5 md:grid-cols-[.72fr_1.28fr] md:px-8"><aside className="md:sticky md:top-28"><p className="eyebrow">Straight answers</p><h2 className="section-title mt-3">Questions? We Have Straight Answers.</h2><p className="mt-4 leading-relaxed text-muted">Most injured clients ask us the same things before calling. Here are honest answers.</p><div className="faq-attorney mt-7"><Image src="/ethan-calloway.png" alt="Ethan Calloway" fill sizes="(max-width: 768px) 85vw, 30vw" className="object-cover object-top"/></div><p className="mt-5 text-sm font-medium text-navy">Still unsure? Ask Ethan directly.</p><CTAButton onClick={() => setDialogOpen(true)} className="mt-4"/></aside><div className="space-y-8">{faqGroups.map((group) => <section key={group.label}><h3 className="eyebrow mb-3">{group.label}</h3><div className="divide-y divide-border border-y border-border">{group.items.map(([question, answer], i) => <details key={question} className="faq-item" open={group.label === 'Cost' && i === 0}><summary>{question}<ChevronDown size={18}/></summary><p>{answer}</p></details>)}</div></section>)}<div className="rounded-2xl bg-navy p-6 text-white sm:p-8"><p className="font-serif text-2xl">Your question isn’t here?</p><p className="mt-2 leading-relaxed text-white/75">Get answers about your specific case in 24 hours. Free and with no obligation.</p><CTAButton onClick={() => setDialogOpen(true)} className="mt-5"/></div><p className="text-xs leading-relaxed text-muted">The information in this FAQ is general and is not legal advice. Every case is different. Past results do not guarantee future outcomes.</p></div></div></section>

      <section className="section-pad bg-white" id="case-review"><div className="mx-auto grid max-w-7xl gap-12 px-5 md:grid-cols-[.8fr_1.2fr] md:px-8"><Reveal><p className="eyebrow">Start with a conversation</p><h2 className="section-title mt-3">Get Your Free Case Review Today</h2><p className="mt-4 text-lg leading-relaxed text-muted">No fee unless we win. Response within 24 hours.</p><div className="mt-8 rounded-2xl bg-paper p-5"><p className="font-serif text-xl text-navy">Calloway Injury Law</p><p className="mt-2 text-sm text-muted">Houston, Texas · (713) 555-0142</p><p className="mt-1 text-sm text-muted">ethan@callowaylaw.example</p></div></Reveal><Reveal><div className="rounded-3xl border border-border bg-white p-6 shadow-lg sm:p-8"><CaseReviewForm compact/></div></Reveal></div></section>
    </main>

    <footer className="bg-navy text-white"><div className="mx-auto max-w-7xl px-5 py-10 md:px-8"><div className="flex flex-col justify-between gap-8 md:flex-row"><div><a href="#home" className="brand-mark text-white"><span className="brand-icon"><Gavel size={18}/></span><span>Calloway <b>Injury Law</b></span></a><p className="mt-4 text-sm leading-relaxed text-white/65">Houston, Texas<br/>(713) 555-0142<br/>ethan@callowaylaw.example</p></div><div className="flex gap-5 text-sm text-white/75"><a className="hover:text-white" href="#privacy">Privacy Policy</a><a className="hover:text-white" href="#terms">Terms</a></div></div><div className="mt-8 border-t border-white/15 pt-6 text-xs leading-relaxed text-white/55">Attorney Advertising. Past results do not guarantee future outcomes. Every case is different. The information on this website is not legal advice. Contacting us does not create an attorney-client relationship. Names, reviews, results and amounts shown are sample placeholder content for this prototype.</div></div></footer>

    {showMobileCta && <div className="mobile-cta"><CTAButton onClick={() => setDialogOpen(true)} className="w-full justify-center"/></div>}
  </>
}

function StarRow() { return <span className="inline-flex gap-0.5 text-amber" aria-label="5 stars">{Array.from({ length: 5 }, (_, i) => <Star key={i} size={14} fill="currentColor" />)}</span> }
