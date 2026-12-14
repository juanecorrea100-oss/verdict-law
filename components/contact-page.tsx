'use client'

import { useState } from 'react'
import { ArrowRight, BadgeCheck, BriefcaseBusiness, Clock3, MapPin, Phone, ShieldCheck } from 'lucide-react'
import { SiteHeader } from '@/components/site-header'
import { SiteFooter } from '@/components/site-footer'
import { CaseReviewDialog, InlineCaseReviewForm, WhyChooseUsDialog } from '@/components/contact-modals'

const CTA = 'Get a Free Case Review'

function ContactAction({ onClick, className = '' }: { onClick: () => void; className?: string }) {
  return <button type="button" onClick={onClick} className={`cta-button ${className}`}>{CTA}<ArrowRight data-icon="inline-end" aria-hidden="true" /></button>
}

export default function ContactPage() {
  const [caseOpen, setCaseOpen] = useState(false)
  const [whyOpen, setWhyOpen] = useState(false)

  function openCaseReview() {
    setWhyOpen(false)
    setTimeout(() => setCaseOpen(true), 80)
  }

  return (
    <>
      <SiteHeader currentPage="contact" onCta={() => setCaseOpen(true)} />
      <CaseReviewDialog open={caseOpen} onOpenChange={setCaseOpen} />
      <WhyChooseUsDialog open={whyOpen} onOpenChange={setWhyOpen} onCaseReview={openCaseReview} />
      <main>
        <section className="bg-navy text-white">
          <div className="mx-auto max-w-7xl px-5 py-12 sm:py-16 md:px-8">
            <p className="eyebrow text-white/65">Calloway Injury Law · Houston, Texas</p>
            <h1 className="mt-3 max-w-3xl font-serif text-4xl leading-tight text-white text-balance sm:text-5xl">Get Your Free Case Review</h1>
            <p className="mt-4 max-w-3xl text-base leading-relaxed text-white/80 sm:text-lg">Tell us what happened. Ethan will personally review your case and respond within 24 hours. No fee unless we win.</p>
            <div className="mt-6 flex flex-wrap items-center gap-x-6 gap-y-3 text-sm text-white/90">
              <span className="inline-flex items-center gap-2"><span className="text-amber">4.9 ★</span> Google Rating</span>
              <span className="inline-flex items-center gap-2"><ShieldCheck size={16} className="text-amber" aria-hidden="true" />90% Success Rate</span>
              <span className="inline-flex items-center gap-2"><Clock3 size={16} className="text-amber" aria-hidden="true" />24h Response</span>
            </div>
            <div className="mt-7 flex flex-wrap items-center gap-x-6 gap-y-4">
              <ContactAction onClick={() => setCaseOpen(true)} />
              <button type="button" onClick={() => setWhyOpen(true)} className="text-sm font-medium text-white underline decoration-white/55 underline-offset-4 transition hover:decoration-white focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-white">Learn more about how we work</button>
            </div>
          </div>
        </section>

        <section id="case-review" className="section-pad scroll-mt-24">
          <div className="mx-auto grid max-w-7xl items-start gap-8 px-5 md:grid-cols-[1.2fr_.8fr] md:px-8 lg:gap-12">
            <div className="rounded-3xl border border-border bg-white p-5 shadow-[0_16px_45px_rgb(15_30_51/0.08)] sm:p-8 lg:p-10">
              <p className="eyebrow">A conversation, not a commitment</p>
              <h2 className="section-title mt-3 text-3xl sm:text-4xl">Tell us what happened</h2>
              <p className="mt-3 leading-relaxed text-muted">Share a few details and Ethan will personally review your situation.</p>
              <div className="mt-7"><InlineCaseReviewForm /></div>
            </div>
            <aside className="flex flex-col gap-5">
              <section className="rounded-3xl border border-border bg-white p-6 shadow-sm sm:p-7" aria-labelledby="contact-details-title">
                <p className="eyebrow">We’re here to help</p>
                <h2 id="contact-details-title" className="mt-2 font-serif text-2xl text-navy">Contact Calloway Injury Law</h2>
                <div className="mt-6 flex flex-col gap-5">
                  <div className="flex items-start gap-3"><Phone size={19} className="mt-1 shrink-0 text-navy" aria-hidden="true" /><div><p className="font-semibold text-navy">(713) 555-0142</p><p className="mt-1 text-sm text-muted">Available 24/7</p></div></div>
                  <div className="flex items-start gap-3"><BadgeCheck size={19} className="mt-1 shrink-0 text-navy" aria-hidden="true" /><div><p className="font-semibold text-navy">Email</p><a href="mailto:ethan@callowaylaw.example" className="mt-1 inline-block break-all text-sm text-muted underline-offset-4 hover:text-navy hover:underline">ethan@callowaylaw.example</a></div></div>
                  <div className="flex items-start gap-3"><MapPin size={19} className="mt-1 shrink-0 text-navy" aria-hidden="true" /><div><p className="font-semibold text-navy">Office</p><address className="mt-1 text-sm not-italic leading-relaxed text-muted">1200 Main Street, Suite 400<br />Houston, TX 77002</address></div></div>
                  <div className="flex items-start gap-3"><Clock3 size={19} className="mt-1 shrink-0 text-navy" aria-hidden="true" /><div><p className="font-semibold text-navy">Office hours</p><p className="mt-1 text-sm leading-relaxed text-muted">Mon–Fri 8:00 AM – 6:00 PM. Free consultations by appointment on weekends.</p></div></div>
                </div>
              </section>
              <div className="contact-map relative flex min-h-52 items-end overflow-hidden rounded-3xl border border-border p-5" role="img" aria-label="Stylized placeholder map showing the Calloway Injury Law office in downtown Houston">
                <div className="map-grid" aria-hidden="true" />
                <div className="relative z-10 flex items-center gap-3 rounded-2xl border border-border/70 bg-white/95 p-3 shadow-lg">
                  <span className="grid size-10 place-items-center rounded-full bg-navy text-amber"><MapPin size={18} aria-hidden="true" /></span>
                  <div><p className="text-sm font-semibold text-navy">Calloway Injury Law</p><p className="text-xs text-muted">Downtown Houston · Placeholder map</p></div>
                </div>
              </div>
              <blockquote className="rounded-2xl border border-border bg-white p-5">
                <div className="mb-2 flex gap-1 text-amber" aria-label="5 out of 5 stars">{Array.from({ length: 5 }, (_, i) => <span key={i} aria-hidden="true">★</span>)}</div>
                <p className="font-serif text-lg leading-relaxed text-navy">“Ethan answered my call the same day and handled everything.”</p>
                <footer className="mt-3 text-sm text-muted">— James R., Pasadena, TX</footer>
              </blockquote>
            </aside>
          </div>
        </section>

        <section className="section-pad bg-white">
          <div className="mx-auto max-w-7xl px-5 md:px-8">
            <div className="mx-auto max-w-2xl text-center"><p className="eyebrow">Simple, clear next steps</p><h2 className="section-title mt-3">What to expect</h2></div>
            <div className="mt-10 grid gap-5 md:grid-cols-3">
              {[
                { icon: BriefcaseBusiness, title: 'Submit Your Case', description: 'Takes less than 2 minutes.' },
                { icon: ShieldCheck, title: 'Ethan Reviews It', description: 'You get an honest answer within 24 hours.' },
                { icon: BadgeCheck, title: 'You Decide', description: 'No pressure, no obligation, no upfront costs.' },
              ].map(({ icon: Icon, title, description }) => <article key={title} className="rounded-2xl border border-border bg-paper p-6 sm:p-7"><span className="practice-icon"><Icon size={22} aria-hidden="true" /></span><h3 className="mt-5 font-serif text-2xl text-navy">{title}</h3><p className="mt-2 leading-relaxed text-muted">{description}</p></article>)}
            </div>
          </div>
        </section>

        <section className="contact-cta-section bg-navy text-white">
          <div className="mx-auto max-w-7xl px-5 py-16 text-center sm:py-20 md:px-8">
            <p className="eyebrow text-white/65">Free, confidential case review</p>
            <h2 className="mx-auto mt-3 max-w-4xl font-serif text-3xl leading-tight text-white text-balance sm:text-5xl">Don’t Let the Insurance Company Decide What Your Case Is Worth</h2>
            <p className="mx-auto mt-5 max-w-3xl leading-relaxed text-white/75">Evidence disappears fast. The sooner we start, the stronger your case. Get answers in 24 hours, free and with no obligation.</p>
            <div className="mt-7 flex flex-wrap items-center justify-center gap-x-6 gap-y-4">
              <ContactAction onClick={() => setCaseOpen(true)} />
              <button type="button" onClick={() => setWhyOpen(true)} className="text-sm font-medium text-white underline decoration-white/55 underline-offset-4 transition hover:decoration-white focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-white">Learn more about how we work</button>
            </div>
            <ul className="mt-6 flex flex-wrap justify-center gap-x-6 gap-y-3 text-sm text-white/80"><li className="inline-flex items-center gap-2"><span aria-hidden="true" className="text-amber">✓</span>No fee unless we win</li><li className="inline-flex items-center gap-2"><span aria-hidden="true" className="text-amber">✓</span>Free case review</li><li className="inline-flex items-center gap-2"><span aria-hidden="true" className="text-amber">✓</span>Response within 24 hours</li></ul>
          </div>
        </section>
      </main>
      <SiteFooter onCta={() => setCaseOpen(true)} />
      <div className="mobile-cta md:hidden"><ContactAction className="w-full" onClick={() => setCaseOpen(true)} /></div>
    </>
  )
}
