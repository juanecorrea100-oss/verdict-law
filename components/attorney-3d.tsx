'use client'

import Image from 'next/image'
import dynamic from 'next/dynamic'
import { Component, useCallback, useEffect, useRef, useState, type ReactNode } from 'react'

const AttorneyScene = dynamic(() => import('./attorney-scene'), { ssr: false })

/** If 3D is unavailable, the normal photo simply stays in place. */
class SceneBoundary extends Component<{ children: ReactNode; onError: () => void }, { failed: boolean }> {
  state = { failed: false }
  static getDerivedStateFromError() { return { failed: true } }
  componentDidCatch() { this.props.onError() }
  render() { return this.state.failed ? null : this.props.children }
}

const supports3D = () => {
  try { return !!document.createElement('canvas').getContext('webgl2') } catch { return false }
}

/** Ethan's portrait in relief. He turns toward the pointer, or a finger dragged across him. */
export function Attorney3D({ alt, className, sizes, priority = false, figureScale = 1.1 }: { alt: string; className: string; sizes: string; priority?: boolean; figureScale?: number }) {
  const root = useRef<HTMLDivElement>(null)
  const pointer = useRef({ x: 0, y: 0 })
  const [load, setLoad] = useState(false)
  const [visible, setVisible] = useState(false)
  const [ready, setReady] = useState(false)
  const [animate, setAnimate] = useState(false)
  const onReady = useCallback(() => setReady(true), [])
  const onError = useCallback(() => setReady(false), [])

  useEffect(() => {
    const element = root.current
    if (!element || !supports3D()) return
    const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches
    setAnimate(!reduced)
    const observer = new IntersectionObserver(([entry]) => { setVisible(entry.isIntersecting); if (entry.isIntersecting) setLoad(true) }, { rootMargin: '150px' })
    observer.observe(element)
    const follow = (event: PointerEvent) => {
      if (reduced) return
      const rect = element.getBoundingClientRect()
      if (rect.bottom < 0 || rect.top > window.innerHeight) return
      const reach = event.pointerType === 'mouse' ? window.innerWidth / 2 : rect.width / 2
      pointer.current = {
        x: Math.max(-1, Math.min(1, (event.clientX - rect.left - rect.width / 2) / reach)),
        y: Math.max(-1, Math.min(1, (event.clientY - rect.top - rect.height / 2) / (window.innerHeight / 2))),
      }
      element.style.setProperty('--look-x', pointer.current.x.toFixed(3))
      element.style.setProperty('--look-y', pointer.current.y.toFixed(3))
    }
    window.addEventListener('pointermove', follow, { passive: true })
    return () => { observer.disconnect(); window.removeEventListener('pointermove', follow) }
  }, [])

  return (
    <div ref={root} className={`attorney-3d ${ready ? 'is-ready' : ''}`}>
      <div className={className}>
        <div className="attorney-office" />
        <Image src="/ethan-calloway.png" alt={alt} fill priority={priority} sizes={sizes} className="attorney-photo object-cover object-top" />
      </div>
      {load && <div className="attorney-canvas"><SceneBoundary onError={onError}><AttorneyScene pointer={pointer} active={visible} animate={animate} figureScale={figureScale} onReady={onReady} /></SceneBoundary></div>}
    </div>
  )
}
