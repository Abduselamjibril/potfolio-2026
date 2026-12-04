'use client'

import { useEffect, useRef, useState } from 'react'
import { onReady } from './reveal'

/** Counts up the numeric part of values like "30K+", "3+", "5.0★". Non-numeric values render as-is. */
export function Counter({ value, duration = 1800 }: { value: string; duration?: number }) {
  const match = value.match(/^([^\d]*)(\d+(?:\.\d+)?)(.*)$/)
  const ref = useRef<HTMLSpanElement>(null)
  const target = match ? parseFloat(match[2]) : 0
  const decimals = match && match[2].includes('.') ? match[2].split('.')[1].length : 0
  const [n, setN] = useState(match ? 0 : target)

  useEffect(() => {
    if (!match || !ref.current) return
    let raf = 0
    let cancelReady = () => {}
    const io = new IntersectionObserver(
      ([entry]) => {
        if (!entry.isIntersecting) return
        io.disconnect()
        cancelReady = onReady(() => {
          const start = performance.now()
          const tick = (t: number) => {
            const p = Math.min(1, (t - start) / duration)
            setN(target * (1 - Math.pow(1 - p, 4)))
            if (p < 1) raf = requestAnimationFrame(tick)
          }
          raf = requestAnimationFrame(tick)
        })
      },
      { threshold: 0.4 },
    )
    io.observe(ref.current)
    return () => {
      io.disconnect()
      cancelReady()
      cancelAnimationFrame(raf)
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [value])

  if (!match) return <span>{value}</span>
  return (
    <span ref={ref} className="tabular-nums">
      {match[1]}
      {n.toFixed(decimals)}
      {match[3]}
    </span>
  )
}
