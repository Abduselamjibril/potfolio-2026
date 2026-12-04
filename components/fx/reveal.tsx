'use client'

import { createElement, useEffect, useRef, type CSSProperties, type ElementType, type ReactNode } from 'react'
import { cn } from '@/lib/utils'

let observer: IntersectionObserver | null = null

function getObserver() {
  if (observer) return observer
  observer = new IntersectionObserver(
    (entries) => {
      for (const entry of entries) {
        if (entry.isIntersecting) {
          // data-attribute (not a class) so React re-renders never wipe it
          ;(entry.target as HTMLElement).dataset.in = ''
          observer?.unobserve(entry.target)
        }
      }
    },
    { rootMargin: '0px 0px -8% 0px', threshold: 0.08 },
  )
  return observer
}

type Variant = 'up' | 'left' | 'right' | 'scale' | 'fade'

interface RevealProps {
  as?: ElementType
  children?: ReactNode
  className?: string
  delay?: number
  variant?: Variant
  style?: CSSProperties
  id?: string
}

export function Reveal({ as = 'div', children, className, delay = 0, variant = 'up', style, id }: RevealProps) {
  const ref = useRef<HTMLElement>(null)

  useEffect(() => {
    const el = ref.current
    if (!el) return
    const o = getObserver()
    o.observe(el)
    return () => o.unobserve(el)
  }, [])

  return createElement(
    as,
    {
      ref,
      id,
      className: cn('reveal', className),
      'data-v': variant,
      style: { '--d': `${delay}ms`, ...style } as CSSProperties,
    },
    children,
  )
}

/** Splits a line into a masked "rise" animation (hero / big headings). */
export function Rise({ children, delay = 0, className }: { children: ReactNode; delay?: number; className?: string }) {
  return (
    <span className={cn('rise', className)}>
      <span style={{ '--d': `${delay}ms` } as CSSProperties}>{children}</span>
    </span>
  )
}

/** Fires the callback once the intro preloader has finished (or immediately if it already has). */
export function onReady(cb: () => void) {
  if (typeof document === 'undefined') return () => {}
  if (document.documentElement.classList.contains('ready')) {
    cb()
    return () => {}
  }
  window.addEventListener('intro:done', cb, { once: true })
  return () => window.removeEventListener('intro:done', cb)
}
