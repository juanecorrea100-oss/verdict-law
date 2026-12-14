'use client'

import { useRef, useState } from 'react'
import { useForm } from 'react-hook-form'
import { zodResolver } from '@hookform/resolvers/zod'
import { z } from 'zod'
import {
  BadgeCheck, Check, Clock3, LockKeyhole, PhoneCall, Scale, ShieldCheck, Star,
  Trophy, UserRound,
} from 'lucide-react'
import { Button } from '@/components/ui/button'
import {
  Dialog, DialogClose, DialogContent, DialogDescription, DialogHeader, DialogTitle,
} from '@/components/ui/dialog'

const CTA = 'Get a Free Case Review'
const accidentTypes = ['Car Accident', 'Truck Accident', 'Workplace Injury', 'Rideshare Accident', 'Other'] as const
const caseReviewSchema = z.object({
  accidentType: z.enum(accidentTypes, { error: 'Choose an accident type.' }),
  accidentDate: z.string().min(1, 'Choose the date of the accident.'),
  injured: z.enum(['Yes', 'No'], { error: 'Please select an answer.' }),
  details: z.string().max(1200, 'Keep your description under 1,200 characters.').optional(),
  fullName: z.string().trim().min(2, 'Enter your full name.'),
  phone: z.string().trim().regex(/^[+()\d\s.-]{7,25}$/, 'Enter a valid phone number.'),
  email: z.union([z.string().trim().email('Enter a valid email address.'), z.literal('')]).optional(),
  consent: z.literal(true, { error: 'Please agree to be contacted about your case.' }),
})
type CaseReviewValues = z.infer<typeof caseReviewSchema>

const defaultValues: Partial<CaseReviewValues> = {
  accidentType: undefined,
  accidentDate: '',
  injured: undefined,
  details: '',
  fullName: '',
  phone: '',
  email: '',
  consent: undefined,
}

function FieldError({ children }: { children?: string }) {
  return children ? <span className="contact-error" role="alert">{children}</span> : null
}

function CaseReviewFields({ onSuccess }: { onSuccess: (name: string) => void }) {
  const [step, setStep] = useState<1 | 2>(1)
  const { register, handleSubmit, trigger, getValues, formState: { errors, isSubmitting } } = useForm<CaseReviewValues>({
    resolver: zodResolver(caseReviewSchema),
    defaultValues,
    mode: 'onTouched',
  })

  const stepOneFields = ['accidentType', 'accidentDate', 'injured', 'details'] as const
  async function continueToContactInfo() {
    const valid = await trigger(stepOneFields)
    if (valid) setStep(2)
  }

  const submit = handleSubmit((values) => onSuccess(values.fullName.trim().split(/\s+/)[0] ?? ''))

  return (
    <form onSubmit={submit} noValidate>
      <div className="mb-6 flex items-center justify-between gap-4">
        <div><p className="eyebrow">Step {step} of 2</p><h3 className="mt-1 font-serif text-2xl text-navy">{step === 1 ? 'About the accident' : 'Your contact info'}</h3></div>
        <div className="flex gap-1.5" aria-label={`Step ${step} of 2`}><span className={`h-1.5 w-10 rounded-full ${step >= 1 ? 'bg-amber' : 'bg-border'}`} /><span className={`h-1.5 w-10 rounded-full ${step >= 2 ? 'bg-amber' : 'bg-border'}`} /></div>
      </div>

      {step === 1 ? (
        <div className="grid gap-4">
          <label className="contact-field">Accident type
            <select {...register('accidentType')} aria-invalid={!!errors.accidentType}>
              <option value="">Select accident type</option>{accidentTypes.map((type) => <option key={type} value={type}>{type}</option>)}
            </select><FieldError>{errors.accidentType?.message}</FieldError>
          </label>
          <label className="contact-field">Date of accident
            <input type="date" {...register('accidentDate')} aria-invalid={!!errors.accidentDate} />
            <FieldError>{errors.accidentDate?.message}</FieldError>
          </label>
          <fieldset className="contact-field border-0 p-0">
            <legend>Were you injured?</legend>
            <div className="mt-2 flex gap-3">
              {(['Yes', 'No'] as const).map((answer) => <label key={answer} className="flex min-h-11 flex-1 cursor-pointer items-center justify-center gap-2 rounded-xl border border-border bg-white px-3 text-sm font-medium text-navy has-[:checked]:border-navy has-[:checked]:bg-paper"><input type="radio" value={answer} {...register('injured')} className="accent-navy" />{answer}</label>)}
            </div><FieldError>{errors.injured?.message}</FieldError>
          </fieldset>
          <label className="contact-field">Tell us what happened <span className="font-normal text-muted">(optional)</span>
            <textarea rows={3} maxLength={1200} placeholder="A few details can help us understand your situation." {...register('details')} aria-invalid={!!errors.details} />
            <FieldError>{errors.details?.message}</FieldError>
          </label>
          <Button type="button" onClick={continueToContactInfo} className="cta-button mt-1 w-full">Continue</Button>
        </div>
      ) : (
        <div className="grid gap-4">
          <label className="contact-field">Full name
            <input autoComplete="name" placeholder="Your full name" {...register('fullName')} aria-invalid={!!errors.fullName} />
            <FieldError>{errors.fullName?.message}</FieldError>
          </label>
          <label className="contact-field">Phone
            <input autoComplete="tel" type="tel" placeholder="(713) 555-0142" {...register('phone')} aria-invalid={!!errors.phone} />
            <FieldError>{errors.phone?.message}</FieldError>
          </label>
          <label className="contact-field">Email <span className="font-normal text-muted">(optional)</span>
            <input autoComplete="email" type="email" placeholder="you@example.com" {...register('email')} aria-invalid={!!errors.email} />
            <FieldError>{errors.email?.message}</FieldError>
          </label>
          <label className="flex cursor-pointer items-start gap-3 text-sm leading-relaxed text-ink">
            <input type="checkbox" {...register('consent')} className="mt-1 size-4 shrink-0 accent-navy" aria-invalid={!!errors.consent} />
            <span>I agree to be contacted about my case.</span>
          </label>
          <FieldError>{errors.consent?.message}</FieldError>
          <div className="grid gap-3 sm:grid-cols-[auto_1fr]">
            <Button type="button" variant="ghost" onClick={() => setStep(1)} className="min-h-12">Back</Button>
            <Button type="submit" disabled={isSubmitting} className="cta-button min-h-12 w-full">{CTA}</Button>
          </div>
          <p className="flex items-start gap-2 text-xs leading-relaxed text-muted"><LockKeyhole size={15} className="mt-0.5 shrink-0" aria-hidden="true" />100% confidential. Contacting us does not create an attorney-client relationship.</p>
        </div>
      )}
      <p className="sr-only" aria-live="polite">{getValues('fullName') ? `Contact details for ${getValues('fullName')}` : ''}</p>
    </form>
  )
}

export function CaseReviewDialog({ open, onOpenChange }: { open: boolean; onOpenChange: (open: boolean) => void }) {
  const [firstName, setFirstName] = useState('')
  const [sent, setSent] = useState(false)
  function handleOpenChange(nextOpen: boolean) {
    onOpenChange(nextOpen)
    if (!nextOpen) {
      setTimeout(() => { setSent(false); setFirstName('') }, 200)
    }
  }

  return (
    <Dialog open={open} onOpenChange={handleOpenChange}>
      <DialogContent className="sm:w-[min(92vw,40rem)]">
        <div className="p-5 pt-14 sm:p-8 sm:pt-8">
          {!sent ? <>
            <DialogHeader className="sticky top-0 z-20 mb-5 bg-background pb-2 pr-9 pt-2 sm:mb-6 sm:pb-3">
              <div className="mb-1 grid size-11 place-items-center rounded-full bg-navy text-amber"><ShieldCheck size={22} aria-hidden="true" /></div>
              <DialogTitle className="font-serif text-3xl leading-tight text-navy">Get Your Free Case Review</DialogTitle>
              <DialogDescription className="text-sm leading-relaxed text-muted">Takes less than 2 minutes. Ethan will respond within 24 hours.</DialogDescription>
            </DialogHeader>
            <CaseReviewFields onSuccess={(name) => { setFirstName(name); setSent(true) }} />
          </> : (
            <div className="py-4 text-center" role="status">
              <div className="success-check mx-auto mb-5 grid size-16 place-items-center rounded-full bg-navy text-amber"><Check size={31} aria-hidden="true" /></div>
              <DialogTitle className="font-serif text-3xl leading-tight text-navy">Thank you, {firstName}.</DialogTitle>
              <DialogDescription className="mt-3 text-base leading-relaxed text-muted">Ethan will contact you within 24 hours.</DialogDescription>
              <div className="mx-auto mt-7 max-w-sm rounded-2xl bg-paper p-5 text-left">
                <h3 className="font-semibold text-navy">What happens next</h3>
                <ol className="mt-4 flex flex-col gap-3 text-sm leading-relaxed text-muted"><li><span className="mr-2 font-semibold text-navy">1.</span>We review your case</li><li><span className="mr-2 font-semibold text-navy">2.</span>Ethan calls you</li><li><span className="mr-2 font-semibold text-navy">3.</span>You decide, with no obligation</li></ol>
              </div>
              <DialogClose className="cta-button mt-7 min-w-36">Close</DialogClose>
            </div>
          )}
          <div className="mt-7 border-t border-border pt-4 text-center text-xs font-medium text-muted">4.9 <span className="text-amber">★</span> Google Rating <span aria-hidden="true">·</span> 90% Success Rate <span aria-hidden="true">·</span> No fee unless we win</div>
        </div>
      </DialogContent>
    </Dialog>
  )
}

const reasons = [
  { icon: ShieldCheck, title: 'You Pay Nothing Unless We Win', text: 'No upfront costs and no hourly fees. Our fee comes only from what we recover for you.' },
  { icon: Trophy, title: '90% Success Rate', text: 'Over 600 clients represented and $40M+ recovered in 14 years.' },
  { icon: UserRound, title: 'You Talk to Your Attorney', text: 'Ethan personally handles every case and gives you his direct cell number.' },
  { icon: Clock3, title: 'Answers in 24 Hours', text: 'Every inquiry gets a response from our team within one day.' },
  { icon: PhoneCall, title: 'We Handle the Insurance Company', text: 'We deal with adjusters, paperwork and negotiations so you can focus on recovery.' },
  { icon: Scale, title: 'Ready for Trial', text: 'If the insurer won’t pay fairly, Ethan is prepared to take your case to court.' },
]

export function WhyChooseUsDialog({ open, onOpenChange, onCaseReview }: { open: boolean; onOpenChange: (open: boolean) => void; onCaseReview: () => void }) {
  const titleRef = useRef<HTMLHeadingElement>(null)

  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent initialFocus={titleRef} className="sm:w-[min(92vw,54rem)]">
        <div className="p-5 pt-14 sm:p-8 sm:pt-8">
          <DialogHeader className="sticky top-0 z-20 mb-5 bg-background pb-2 pr-9 pt-2 sm:mb-6 sm:pb-3">
            <DialogTitle ref={titleRef} tabIndex={-1} className="font-serif text-3xl leading-tight text-navy">Why Injured Texans Choose Calloway Injury Law</DialogTitle>
            <DialogDescription className="text-sm leading-relaxed text-muted">Here’s what you get when Ethan takes your case.</DialogDescription>
          </DialogHeader>
          <div className="grid gap-4 sm:grid-cols-2">
            {reasons.map(({ icon: Icon, title, text }) => <article key={title} className="rounded-2xl border border-border bg-white p-4">
              <div className="flex items-start gap-3"><span className="grid size-9 shrink-0 place-items-center rounded-full bg-paper text-navy"><Icon size={18} aria-hidden="true" /></span><div><h3 className="font-semibold leading-snug text-navy">{title}</h3><p className="mt-2 text-sm leading-relaxed text-muted">{text}</p></div></div>
            </article>)}
          </div>
          <blockquote className="mt-6 rounded-2xl bg-paper p-5">
            <div className="mb-2 flex gap-1 text-amber" aria-label="5 out of 5 stars">{Array.from({ length: 5 }, (_, i) => <Star key={i} size={14} fill="currentColor" aria-hidden="true" />)}</div>
            <p className="font-serif text-lg leading-relaxed text-navy">“After the crash, the insurance company offered me $40,000. Ethan recovered $2.4 million.”</p>
            <footer className="mt-3 text-sm text-muted">— Maria G., Houston, TX</footer>
          </blockquote>
          <div className="mt-6 grid gap-3">
            <Button type="button" onClick={onCaseReview} className="cta-button min-h-12 w-full">{CTA}</Button>
            <p className="text-center text-xs leading-relaxed text-muted">Past results do not guarantee future outcomes. Every case is different.</p>
          </div>
        </div>
      </DialogContent>
    </Dialog>
  )
}

export function InlineCaseReviewForm() {
  const [sent, setSent] = useState(false)
  const { register, handleSubmit, formState: { errors } } = useForm<CaseReviewValues>({ resolver: zodResolver(caseReviewSchema), defaultValues, mode: 'onTouched' })
  const submit = handleSubmit(() => setSent(true))
  if (sent) return (
    <div className="rounded-2xl bg-paper p-6 sm:p-8" role="status">
      <div className="mx-auto grid size-14 place-items-center rounded-full bg-navy text-amber"><BadgeCheck size={28} aria-hidden="true" /></div>
      <h3 className="mt-4 font-serif text-2xl text-navy">Thank you. Ethan will contact you within 24 hours.</h3>
      <h4 className="mt-6 font-semibold text-navy">What happens next</h4>
      <ol className="mt-3 flex flex-col gap-2 text-sm leading-relaxed text-muted"><li>1. We review your case</li><li>2. Ethan calls you</li><li>3. You decide, with no obligation</li></ol>
    </div>
  )

  return (
    <form onSubmit={submit} noValidate className="grid gap-5 sm:grid-cols-2">
      <label className="contact-field">Full name<input autoComplete="name" placeholder="Your full name" {...register('fullName')} aria-invalid={!!errors.fullName} /><FieldError>{errors.fullName?.message}</FieldError></label>
      <label className="contact-field">Phone<input autoComplete="tel" type="tel" placeholder="(713) 555-0142" {...register('phone')} aria-invalid={!!errors.phone} /><FieldError>{errors.phone?.message}</FieldError></label>
      <label className="contact-field">Email <span className="font-normal text-muted">(optional)</span><input autoComplete="email" type="email" placeholder="you@example.com" {...register('email')} aria-invalid={!!errors.email} /><FieldError>{errors.email?.message}</FieldError></label>
      <label className="contact-field">Date of accident<input type="date" {...register('accidentDate')} aria-invalid={!!errors.accidentDate} /><FieldError>{errors.accidentDate?.message}</FieldError></label>
      <label className="contact-field sm:col-span-2">Accident type<select {...register('accidentType')} aria-invalid={!!errors.accidentType}><option value="">Select accident type</option>{accidentTypes.map((type) => <option key={type} value={type}>{type}</option>)}</select><FieldError>{errors.accidentType?.message}</FieldError></label>
      <fieldset className="contact-field border-0 p-0 sm:col-span-2"><legend>Were you injured?</legend><div className="mt-2 flex gap-3">{(['Yes', 'No'] as const).map((answer) => <label key={answer} className="flex min-h-11 flex-1 cursor-pointer items-center justify-center gap-2 rounded-xl border border-border bg-paper px-3 text-sm font-medium text-navy has-[:checked]:border-navy"><input type="radio" value={answer} {...register('injured')} className="accent-navy" />{answer}</label>)}</div><FieldError>{errors.injured?.message}</FieldError></fieldset>
      <label className="contact-field sm:col-span-2">Tell us what happened <span className="font-normal text-muted">(optional)</span><textarea rows={4} maxLength={1200} placeholder="A few details can help us understand your situation." {...register('details')} aria-invalid={!!errors.details} /><FieldError>{errors.details?.message}</FieldError></label>
      <label className="flex cursor-pointer items-start gap-3 text-sm leading-relaxed text-ink sm:col-span-2"><input type="checkbox" {...register('consent')} className="mt-1 size-4 shrink-0 accent-navy" aria-invalid={!!errors.consent} /><span>I agree to be contacted about my case.</span></label>
      <div className="sm:col-span-2"><FieldError>{errors.consent?.message}</FieldError><Button type="submit" className="cta-button mt-2 min-h-12 w-full">{CTA}</Button><p className="mt-3 flex items-start gap-2 text-xs leading-relaxed text-muted"><LockKeyhole size={15} className="mt-0.5 shrink-0" aria-hidden="true" />100% confidential. Contacting us does not create an attorney-client relationship.</p></div>
      <p className="sr-only" aria-live="polite">{errors.fullName?.message ?? ''}</p>
    </form>
  )
}
