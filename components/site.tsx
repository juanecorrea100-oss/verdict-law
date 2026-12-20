'use client'

import { createContext, useContext, useEffect, useRef, useState } from 'react'
import { motion, useReducedMotion } from 'framer-motion'
import { useForm } from 'react-hook-form'
import { z } from 'zod'
import { zodResolver } from '@hookform/resolvers/zod'
import { ArrowRight, BadgeCheck, ChevronDown, Gavel, Star, X } from 'lucide-react'
import { Button } from '@/components/ui/button'
import { practiceAreas } from '@/lib/practice-areas'

const CTA = 'Get a Free Case Review'
const schema = z.object({
  name: z.string().trim().min(2, 'Please enter your name.'),
  phone: z.string().trim().min(7, 'Please enter a valid phone number.'),
  accidentType: z.enum(['Car Accident', 'Truck Accident', 'Workplace Injury', 'Other'], { error: 'Please select an accident type.' }),
  message: z.string().max(1000, 'Please keep your message under 1,000 characters.').optional(),
})
type CaseForm = z.infer<typeof schema>


export function CaseReviewForm({ compact = false, onDone }: { compact?: boolean; onDone?: () => void }) {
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

export function Reveal({ children, className = '', delay = 0 }: { children: React.ReactNode; className?: string; delay?: number }) {
  const reduceMotion = useReducedMotion()
  return <motion.div className={className} initial={{ opacity: 0, y: 18 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true, amount: 0.12 }} transition={reduceMotion ? { duration: 0 } : { duration: 0.55, delay, ease: 'easeOut' }}>{children}</motion.div>
}

const ReviewContext = createContext<() => void>(() => {})

export function CTAButton({ className = '' }: { className?: string }) {
  const openReview = useContext(ReviewContext)
  return <Button onClick={openReview} className={`cta-button ${className}`}>{CTA}<ArrowRight data-icon="inline-end" /></Button>
}

/** Accordion that keeps at most one answer open at a time. */
export function Faq({ items, openFirst = false }: { items: string[][]; openFirst?: boolean }) {
  return <FaqGroups groups={[{ label: '', items }]} openFirst={openFirst} />
}

export function FaqGroups({ groups, openFirst = false }: { groups: { label: string; items: string[][] }[]; openFirst?: boolean }) {
  const [open, setOpen] = useState<string | null>(openFirst ? groups[0].items[0][0] : null)
  return <div className="space-y-10">{groups.map((group, g) => <section key={group.label || g}>
    {group.label && <h2 className="eyebrow mb-3">{group.label}</h2>}
    <div className="divide-y divide-border border-y border-border">{group.items.map(([question, answer], i) => {
      const isOpen = open === question
      const id = `faq-${g}-${i}`
      return <div key={question} className="faq-item">
        <h3><button type="button" aria-expanded={isOpen} aria-controls={id} onClick={() => setOpen(isOpen ? null : question)}>{question}<ChevronDown size={18} /></button></h3>
        <p id={id} hidden={!isOpen}>{answer}</p>
      </div>
    })}</div>
  </section>)}</div>
}

export function StarRow() { return <span className="inline-flex gap-0.5 text-amber" aria-label="5 stars">{Array.from({ length: 5 }, (_, i) => <Star key={i} size={14} fill="currentColor" />)}</span> }

export function SiteShell({ children }: { children: React.ReactNode }) {
  const [dialogOpen, setDialogOpen] = useState(false)
  const [scrolled, setScrolled] = useState(false)
  useEffect(() => {
    const update = () => setScrolled(window.scrollY > 600)
    update()
    window.addEventListener('scroll', update, { passive: true })
    return () => window.removeEventListener('scroll', update)
  }, [])
  return <ReviewContext.Provider value={() => setDialogOpen(true)}>
    <ReviewDialog open={dialogOpen} onClose={() => setDialogOpen(false)} />
    <header className="sticky top-0 z-40 border-b border-border/80 bg-paper/95 backdrop-blur-md">
      <div className="mx-auto flex max-w-7xl items-center justify-between gap-4 px-5 py-4 lg:px-8">
        <a href="/" className="brand-mark" aria-label="Calloway Injury Law home"><span className="brand-icon"><Gavel size={26} strokeWidth={1.8} /></span><span>Calloway <b>Injury Law</b></span></a>
        <div className="flex items-center gap-5"><a href="tel:+17135550142" className="hidden text-sm font-medium text-navy underline-offset-4 hover:underline md:inline">(713) 555-0142</a><CTAButton className="header-cta" /></div>
      </div>
    </header>

    {children}
    <footer className="bg-navy text-white"><div className="mx-auto max-w-7xl px-5 py-10 md:px-8"><div className="flex flex-col justify-between gap-8 md:flex-row"><div><a href="/" className="brand-mark text-white"><span className="brand-icon"><Gavel size={26} strokeWidth={1.8} /></span><span>Calloway <b>Injury Law</b></span></a><p className="mt-4 text-sm leading-relaxed text-white/65">Houston, Texas<br/><a href="tel:+17135550142" className="hover:text-white">(713) 555-0142</a><br/>ethan@callowaylaw.example</p></div><nav aria-label="Footer" className="flex max-w-md flex-wrap content-start gap-x-6 gap-y-3 text-sm text-white/75">{practiceAreas.map((area) => <a key={area.slug} className="hover:text-white" href={`/practice-areas/${area.slug}`}>{area.title}</a>)}<a className="hover:text-white" href="/faq">FAQ</a><a className="hover:text-white" href="#privacy">Privacy Policy</a><a className="hover:text-white" href="#terms">Terms</a></nav></div><div className="mt-8 border-t border-white/15 pt-6 text-xs leading-relaxed text-white/55">Attorney Advertising. Past results do not guarantee future outcomes. Every case is different. The information on this website is not legal advice. Contacting us does not create an attorney-client relationship. Names, reviews, results and amounts shown are sample placeholder content for this prototype.</div></div></footer>
    {scrolled && <div className="mobile-cta md:hidden"><CTAButton className="w-full justify-center" /></div>}
  </ReviewContext.Provider>
}
