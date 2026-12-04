'use client'

import { useEffect, useRef, type ReactNode } from 'react'
import { ArrowUpRight } from 'lucide-react'
import { cn } from '@/lib/utils'

/**
 * Pulls its child toward the pointer while hovered, then springs back.
 * The inner layer moves a little further for a parallax feel.
 */
export function Magnetic({
  children,
  strength = 0.35,
  className,
}: {
  children: ReactNode
  strength?: number
  className?: string
}) {
  const ref = useRef<HTMLDivElement>(null)
  const innerRef = useRef<HTMLDivElement>(null)

  useEffect(() => {
    const el = ref.current
    const inner = innerRef.current
    if (!el || !inner) return
    if (!window.matchMedia('(hover: hover) and (pointer: fine)').matches) return
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return

    let raf = 0
    let cx = 0
    let cy = 0
    let px = 0
    let py = 0

    const apply = () => {
      raf = 0
      const x = px - cx
      const y = py - cy
      el.style.transform = `translate3d(${x * strength}px, ${y * strength}px, 0)`
      inner.style.transform = `translate3d(${x * strength * 0.35}px, ${y * strength * 0.35}px, 0)`
    }
    // measure once on enter (no layout reads while moving)
    const enter = () => {
      const r = el.getBoundingClientRect()
      cx = r.left + r.width / 2
      cy = r.top + r.height / 2
      el.style.willChange = 'transform'
      el.style.transition = inner.style.transition = 'transform 0.25s cubic-bezier(0.2, 0.8, 0.2, 1)'
    }
    const move = (e: PointerEvent) => {
      px = e.clientX
      py = e.clientY
      if (!raf) raf = requestAnimationFrame(apply)
    }
    const leave = () => {
      cancelAnimationFrame(raf)
      raf = 0
      el.style.transition = inner.style.transition = 'transform 0.7s cubic-bezier(0.3, 1.8, 0.5, 1)'
      el.style.transform = inner.style.transform = 'translate3d(0, 0, 0)'
      el.style.willChange = ''
    }
    el.addEventListener('pointerenter', enter)
    el.addEventListener('pointermove', move, { passive: true })
    el.addEventListener('pointerleave', leave)
    return () => {
      cancelAnimationFrame(raf)
      el.removeEventListener('pointerenter', enter)
      el.removeEventListener('pointermove', move)
      el.removeEventListener('pointerleave', leave)
    }
  }, [strength])

  return (
    <div ref={ref} className={cn('inline-flex', className)}>
      <div ref={innerRef} className="inline-flex w-full">
        {children}
      </div>
    </div>
  )
}

type Variant = 'primary' | 'outline' | 'ghost' | 'light'

const variants: Record<Variant, string> = {
  primary:
    'bg-brand text-brand-fg shadow-[0_10px_30px_-10px_var(--glow)] hover:shadow-[0_14px_40px_-8px_var(--glow)]',
  outline: 'border border-line-strong text-fg bg-panel hover:border-brand/60',
  ghost: 'text-fg hover:bg-fg/5',
  light: 'bg-white text-[#111] shadow-[0_10px_30px_-10px_rgba(0,0,0,0.5)]',
}

interface MagneticButtonProps {
  children: string
  href?: string
  onClick?: () => void
  variant?: Variant
  icon?: ReactNode
  external?: boolean
  download?: boolean
  className?: string
  size?: 'md' | 'lg'
  type?: 'button' | 'submit'
}

/** Pill button with magnetic pull, rolling label and a light sweep. */
export function MagneticButton({
  children,
  href,
  onClick,
  variant = 'primary',
  icon = <ArrowUpRight className="h-4 w-4" aria-hidden="true" />,
  external,
  download,
  className,
  size = 'md',
  type = 'button',
}: MagneticButtonProps) {
  const cls = cn(
    'group relative inline-flex items-center justify-center gap-2.5 overflow-hidden rounded-full font-semibold transition-[box-shadow,border-color,background-color] duration-300 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-brand',
    size === 'lg' ? 'h-14 px-8 text-base' : 'h-12 px-6 text-sm',
    variants[variant],
    className,
  )

  const content = (
    <>
      <span
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 -translate-x-full skew-x-[-20deg] bg-gradient-to-r from-transparent via-white/25 to-transparent transition-transform duration-700 group-hover:translate-x-full"
      />
      <span className="roll relative">
        <span>{children}</span>
        <span aria-hidden="true">{children}</span>
      </span>
      {icon && (
        <span className="relative transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5">
          {icon}
        </span>
      )}
    </>
  )

  return (
    <Magnetic>
      {href ? (
        <a
          href={href}
          className={cls}
          onClick={onClick}
          download={download || undefined}
          {...(external ? { target: '_blank', rel: 'noopener noreferrer' } : {})}
        >
          {content}
        </a>
      ) : (
        <button type={type} className={cls} onClick={onClick}>
          {content}
        </button>
      )}
    </Magnetic>
  )
}
