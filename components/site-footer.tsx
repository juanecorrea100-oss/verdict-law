'use client'

import { ArrowRight, Gavel } from 'lucide-react'

const CTA = 'Get a Free Case Review'

export function SiteFooter({ onCta }: { onCta: () => void }) {
  return (
    <footer className="bg-navy pb-20 text-white md:pb-0">
      <div className="mx-auto max-w-7xl px-5 py-12 md:px-8">
        <div className="grid gap-9 sm:grid-cols-2 lg:grid-cols-4">
          <div>
            <a href="/" className="brand-mark text-white" aria-label="Calloway Injury Law home">
              <span className="brand-icon"><Gavel size={18} aria-hidden="true" /></span>
              <span>Calloway <b>Injury Law</b></span>
            </a>
            <p className="mt-4 max-w-xs text-sm leading-relaxed text-white/70">Personal injury attorney serving Houston and surrounding areas.</p>
            <p className="mt-4 text-sm font-semibold text-white">4.9 <span className="text-amber">★</span> (180+ reviews)</p>
            <div className="mt-5 flex items-center gap-3" aria-label="Social media links">
              <a href="#facebook" aria-label="Facebook" className="grid size-9 place-items-center rounded-full border border-white/20 text-sm font-bold text-white/75 hover:bg-white/10 hover:text-white"><span aria-hidden="true">f</span></a>
              <a href="#instagram" aria-label="Instagram" className="grid size-9 place-items-center rounded-full border border-white/20 text-[10px] font-bold lowercase text-white/75 hover:bg-white/10 hover:text-white"><span aria-hidden="true">ig</span></a>
              <a href="#linkedin" aria-label="LinkedIn" className="grid size-9 place-items-center rounded-full border border-white/20 text-[10px] font-bold text-white/75 hover:bg-white/10 hover:text-white"><span aria-hidden="true">in</span></a>
              <a href="#youtube" aria-label="YouTube" className="grid size-9 place-items-center rounded-full border border-white/20 text-[10px] font-bold text-white/75 hover:bg-white/10 hover:text-white"><span aria-hidden="true">yt</span></a>
            </div>
          </div>
          <div>
            <h2 className="text-sm font-semibold text-white">Practice Areas</h2>
            <ul className="mt-4 flex flex-col gap-3 text-sm text-white/70">
              <li><a href="/#practice-areas" className="hover:text-white">Car Accidents</a></li>
              <li><a href="/#practice-areas" className="hover:text-white">Truck Accidents</a></li>
              <li><a href="/#practice-areas" className="hover:text-white">Workplace Injuries</a></li>
              <li><a href="/#practice-areas" className="hover:text-white">Rideshare Accidents</a></li>
            </ul>
          </div>
          <div>
            <h2 className="text-sm font-semibold text-white">Quick Links</h2>
            <ul className="mt-4 flex flex-col gap-3 text-sm text-white/70">
              <li><a href="/" className="hover:text-white">Home</a></li>
              <li><a href="/#results" className="hover:text-white">Case Results</a></li>
              <li><a href="/#fees" className="hover:text-white">Fees</a></li>
              <li><a href="/#faq" className="hover:text-white">FAQ</a></li>
              <li><a href="/contact" className="hover:text-white">Contact</a></li>
            </ul>
          </div>
          <div>
            <h2 className="text-sm font-semibold text-white">Contact</h2>
            <address className="mt-4 flex flex-col gap-3 text-sm not-italic leading-relaxed text-white/70">
              <span>1200 Main Street, Suite 400<br />Houston, TX 77002</span>
              <span>(713) 555-0142</span>
              <a href="mailto:ethan@callowaylaw.example" className="hover:text-white">ethan@callowaylaw.example</a>
              <span>Mon–Fri 8:00 AM – 6:00 PM</span>
            </address>
          </div>
        </div>
        <div className="mt-10 border-t border-white/15 pt-6">
          <div className="flex flex-col items-start justify-between gap-4 sm:flex-row sm:items-center">
            <p className="font-serif text-xl text-white">Injured in an accident?</p>
            <button type="button" onClick={onCta} className="cta-button">{CTA}<ArrowRight data-icon="inline-end" aria-hidden="true" /></button>
          </div>
        </div>
        <div className="mt-8 flex flex-col gap-4 border-t border-white/15 pt-5 text-xs text-white/60 sm:flex-row sm:items-center sm:justify-between">
          <p>© 2026 Calloway Injury Law. All rights reserved.</p>
          <nav aria-label="Legal links" className="flex flex-wrap gap-x-5 gap-y-2">
            <a href="/privacy" className="hover:text-white">Privacy Policy</a>
            <a href="/terms" className="hover:text-white">Terms</a>
            <a href="/accessibility" className="hover:text-white">Accessibility</a>
          </nav>
        </div>
        <p className="mt-5 max-w-5xl text-[11px] leading-relaxed text-white/50">Attorney Advertising. Past results do not guarantee future outcomes. Every case is different. The information on this website is not legal advice. Contacting us does not create an attorney-client relationship.</p>
      </div>
    </footer>
  )
}
