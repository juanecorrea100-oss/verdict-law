'use client'

import Image from 'next/image'
import Link from 'next/link'
import { useRef, useState } from 'react'
import { ArrowRight, ChevronLeft, ChevronRight, type LucideIcon } from 'lucide-react'

export type IncludedCard = { title: string; href: string; icon: LucideIcon; photo?: string }

/** Looping card carousel. The cards are rendered three times so it can wrap without a visible jump. */
export function IncludedCarousel({ cards }: { cards: IncludedCard[] }) {
  const count = cards.length
  const [position, setPosition] = useState(count)
  const [animate, setAnimate] = useState(true)
  const windowRef = useRef<HTMLDivElement>(null)
  const touchStart = useRef<number | null>(null)
  const active = position % count

  const move = (step: number) => {
    const next = position + step
    if (next < 0 || next > count * 2) return
    setAnimate(true)
    setPosition(next)
  }
  // Keyboard focus makes the browser scroll the clipped window, so undo that and slide to the card instead.
  const showFocused = (index: number) => {
    if (windowRef.current) windowRef.current.scrollLeft = 0
    setAnimate(true)
    setPosition(index)
  }
  const recenter = () => {
    if (position >= count && position < count * 2) return
    setAnimate(false)
    setPosition(count + active)
  }

  return <div className="included" role="region" aria-roledescription="carousel" aria-label="Included in every case">
    <div>
      <p className="eyebrow">Included in every case</p>
      <h2 className="section-title mt-3">You focus on healing. We handle the rest.</h2>
      <p className="mt-4 text-lg text-muted">Five things you get from day one.</p>
      <div className="included-controls">
        <button type="button" onClick={() => move(-1)} aria-label="Previous"><ChevronLeft size={20} /></button>
        {cards.map(({ title }, i) => <button type="button" key={title} className="included-dot" onClick={() => move(i - active)} aria-label={`Show ${title}`} aria-current={i === active} />)}
        <button type="button" onClick={() => move(1)} aria-label="Next"><ChevronRight size={20} /></button>
      </div>
      <p className="sr-only" aria-live="polite">{cards[active].title}</p>
    </div>
    <div
      ref={windowRef}
      className="included-window"
      onScroll={(event) => { event.currentTarget.scrollLeft = 0 }}
      onTouchStart={(event) => { touchStart.current = event.touches[0].clientX }}
      onTouchEnd={(event) => {
        if (touchStart.current === null) return
        const distance = event.changedTouches[0].clientX - touchStart.current
        touchStart.current = null
        if (Math.abs(distance) > 40) move(distance < 0 ? 1 : -1)
      }}
    >
      <ul
        className="included-track"
        style={{ '--position': position, transition: animate ? undefined : 'none' } as React.CSSProperties}
        onTransitionEnd={(event) => { if (event.target === event.currentTarget) recenter() }}
      >
        {[0, 1, 2].flatMap((copy) => cards.map(({ title, href, icon: Icon, photo }, i) => <li key={`${copy}-${title}`} aria-hidden={copy !== 1}><Link href={href} className="included-card" draggable={false} tabIndex={copy === 1 ? undefined : -1} onFocus={(event) => { if (event.currentTarget.matches(':focus-visible')) showFocused(count + i) }}>
          {photo ? <Image src={photo} alt="" fill sizes="340px" className="object-cover object-top" /> : <Icon className="included-art" strokeWidth={0.8} aria-hidden />}
          <h3>{title}<span>Learn more <ArrowRight size={15} /></span></h3>
        </Link></li>))}
      </ul>
    </div>
  </div>
}
