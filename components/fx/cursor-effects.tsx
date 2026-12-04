'use client'

import { useEffect, useRef, useState } from 'react'

/**
 * Cursor spotlight, keeping the normal system cursor:
 * - a soft brand glow follows the pointer (moved by transform, GPU composited)
 * - feeds --mx/--my into the hovered `.spot` card for its border/surface highlight
 * - only on devices with a mouse (never on touch / reduced motion), zero React re-renders while moving
 */
export function CursorEffects() {
  const [enabled, setEnabled] = useState(false)
  const glowRef = useRef<HTMLDivElement>(null)

  useEffect(() => {
    const fine = window.matchMedia('(hover: hover) and (pointer: fine)').matches
    const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches
    if (fine && !reduce) setEnabled(true)
  }, [])

  useEffect(() => {
    if (!enabled) return
    const glow = glowRef.current!
    let x = 0
    let y = 0
    let raf = 0
    let spot: HTMLElement | null = null

    const frame = () => {
      raf = 0
      glow.style.transform = `translate3d(${x - 400}px, ${y - 400}px, 0)`
      if (spot) {
        const r = spot.getBoundingClientRect()
        spot.style.setProperty('--mx', `${x - r.left}px`)
        spot.style.setProperty('--my', `${y - r.top}px`)
      }
    }
    const onMove = (e: PointerEvent) => {
      if (e.pointerType !== 'mouse') return
      x = e.clientX
      y = e.clientY
      glow.style.opacity = '1'
      if (!raf) raf = requestAnimationFrame(frame)
    }
    // the hovered card is resolved only when the element under the pointer changes
    const onOver = (e: PointerEvent) => {
      spot = ((e.target as Element | null)?.closest?.('.spot') as HTMLElement | null) ?? null
    }
    const onLeave = () => {
      glow.style.opacity = '0'
    }

    window.addEventListener('pointermove', onMove, { passive: true })
    document.addEventListener('pointerover', onOver, { passive: true })
    document.documentElement.addEventListener('pointerleave', onLeave)
    return () => {
      cancelAnimationFrame(raf)
      window.removeEventListener('pointermove', onMove)
      document.removeEventListener('pointerover', onOver)
      document.documentElement.removeEventListener('pointerleave', onLeave)
    }
  }, [enabled])

  if (!enabled) return null

  return (
    <div
      ref={glowRef}
      aria-hidden="true"
      className="pointer-events-none fixed left-0 top-0 z-0 h-[800px] w-[800px] rounded-full opacity-0 transition-opacity duration-300 will-change-transform"
      style={{
        transform: 'translate3d(-2000px, -2000px, 0)',
        background: 'radial-gradient(circle, color-mix(in oklab, var(--brand) 13%, transparent) 0%, transparent 60%)',
      }}
    />
  )
}

export function ScrollProgress() {
  const ref = useRef<HTMLDivElement>(null)
  useEffect(() => {
    let raf = 0
    let max = 1
    const measure = () => {
      max = Math.max(1, document.documentElement.scrollHeight - window.innerHeight)
    }
    const update = () => {
      raf = 0
      if (ref.current) ref.current.style.transform = `scaleX(${Math.min(1, window.scrollY / max)})`
    }
    const onScroll = () => {
      if (!raf) raf = requestAnimationFrame(update)
    }
    const onResize = () => {
      measure()
      onScroll()
    }
    measure()
    update()
    const ro = new ResizeObserver(onResize)
    ro.observe(document.body)
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => {
      ro.disconnect()
      cancelAnimationFrame(raf)
      window.removeEventListener('scroll', onScroll)
    }
  }, [])
  return (
    <div
      ref={ref}
      aria-hidden="true"
      className="fixed left-0 right-0 top-0 z-[90] h-[2px] origin-left bg-gradient-to-r from-brand via-brand-2 to-brand will-change-transform"
      style={{ transform: 'scaleX(0)' }}
    />
  )
}

/** Static ambient background: no filters, no blend modes, no animation, painted once. */
export function BackgroundFX() {
  return (
    <div aria-hidden="true" className="pointer-events-none fixed inset-0 z-0 overflow-hidden">
      <div className="absolute inset-0 bg-grid mask-radial opacity-70" />
      <div
        className="absolute inset-0"
        style={{
          background:
            'radial-gradient(45vw 45vw at 5% 0%, color-mix(in oklab, var(--brand) 16%, transparent), transparent 70%), radial-gradient(40vw 40vw at 100% 45%, color-mix(in oklab, var(--brand-2) 10%, transparent), transparent 70%)',
        }}
      />
    </div>
  )
}

/**
 * Pauses CSS animations inside any [data-anim] element while it is offscreen,
 * so marquees, spinners and phone screens cost nothing when you can't see them.
 */
export function AnimationGate() {
  useEffect(() => {
    const io = new IntersectionObserver(
      (entries) => {
        for (const e of entries) {
          const el = e.target as HTMLElement
          if (e.isIntersecting) delete el.dataset.offscreen
          else el.dataset.offscreen = ''
        }
      },
      { rootMargin: '100px 0px' },
    )
    const observe = () => document.querySelectorAll('[data-anim]').forEach((el) => io.observe(el))
    observe()
    // also pause everything when the tab is hidden
    const onVis = () => {
      if (document.hidden) document.body.dataset.offscreen = ''
      else delete document.body.dataset.offscreen
    }
    document.addEventListener('visibilitychange', onVis)
    return () => {
      io.disconnect()
      document.removeEventListener('visibilitychange', onVis)
    }
  }, [])
  return null
}
