'use client'

import { ArrowRight, Gavel } from 'lucide-react'

const CTA = 'Get a Free Case Review'

export function SiteHeader({ onCta, currentPage }: { onCta: () => void; currentPage?: 'home' | 'contact' }) {
  return (
    <header className="sticky top-0 z-40 border-b border-border/80 bg-paper/95 backdrop-blur-md">
      <div className="mx-auto flex max-w-7xl flex-wrap items-center justify-between gap-x-3 gap-y-2 px-3 py-3 sm:flex-nowrap sm:gap-4 sm:px-5 lg:px-8">
        <a href="/" className="brand-mark" aria-label="Calloway Injury Law home">
          <span className="brand-icon"><Gavel size={18} aria-hidden="true" /></span>
          <span>Calloway <b>Injury Law</b></span>
        </a>
        <nav aria-label="Main navigation" className="order-3 flex w-full items-center justify-center gap-5 text-xs font-medium text-navy sm:order-none sm:w-auto sm:justify-end sm:gap-6 sm:text-sm">
          <a href="/" aria-current={currentPage === 'home' ? 'page' : undefined} className="underline-offset-4 hover:underline">Home</a>
          <a href="/contact" aria-current={currentPage === 'contact' ? 'page' : undefined} className="underline-offset-4 hover:underline">Contact</a>
        </nav>
        <button type="button" onClick={onCta} className="site-header-cta cta-button ml-auto shrink-0 sm:ml-0">
          {CTA}<ArrowRight data-icon="inline-end" aria-hidden="true" />
        </button>
      </div>
    </header>
  )
}
