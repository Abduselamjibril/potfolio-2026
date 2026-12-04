'use client'

import { useCallback, useEffect, useRef, useState } from 'react'
import { cn } from '@/lib/utils'

/* ------------------------------------------------------------------ */
/*  Terminal boot sequence                                             */
/*  types a launch command → build logs → `const engineer = {…}` →     */
/*  "ready" → the screen splits open along a glowing seam              */
/* ------------------------------------------------------------------ */

const COMMAND = 'npx launch-portfolio --env=production'

const LOGS = [
  { text: 'Compiling 9 production apps', meta: '312ms' },
  { text: 'Connecting postgres://experience', meta: '3+ yrs' },
  { text: 'Warming redis cache for 30K+ users', meta: 'hit' },
  { text: 'Health checks: api · worker · nginx', meta: '5/5' },
]

// timeline in ms
const T = {
  cmdStart: 150,
  cmdEnd: 750,
  logs: 820,
  logStep: 170,
  code: 1550,
  codeStep: 90,
  ready: 2050,
  exit: 2350,
  done: 3250,
}

const C = {
  green: '#4ade80',
  cyan: '#22d3ee',
  violet: '#60a5fa',
  pink: '#f472b6',
  string: '#bef264',
  prop: '#93c5fd',
  dim: '#5b6170',
  text: '#e5e7eb',
}

const CODE: { indent?: boolean; parts: [string, string][] }[] = [
  { parts: [[C.pink, 'const '], [C.prop, 'engineer'], [C.text, ' = {']] },
  { indent: true, parts: [[C.prop, 'name'], [C.text, ': '], [C.string, '"Abduselam Jibril Ahmed"'], [C.text, ',']] },
  { indent: true, parts: [[C.prop, 'role'], [C.text, ': '], [C.string, '"Backend · Full-Stack · Flutter"'], [C.text, ',']] },
  { indent: true, parts: [[C.prop, 'status'], [C.text, ': '], [C.string, '"open to work"'], [C.text, ',']] },
  { parts: [[C.text, '}']] },
]

function bar(p: number, width: number) {
  const filled = Math.round(p * width)
  return '█'.repeat(filled) + '░'.repeat(width - filled)
}

export function Preloader() {
  const [t, setT] = useState(0)
  const [phase, setPhase] = useState<'run' | 'leaving' | 'done'>('run')
  const finishedRef = useRef(false)
  const timers = useRef<number[]>([])

  const finish = useCallback((fast = false) => {
    if (finishedRef.current) return
    finishedRef.current = true
    const root = document.documentElement
    setT(T.exit)
    setPhase('leaving')
    root.classList.add('ready')
    root.style.overflow = ''
    window.dispatchEvent(new Event('intro:done'))
    timers.current.push(window.setTimeout(() => setPhase('done'), fast ? 1100 : T.done - T.exit))
  }, [])

  useEffect(() => {
    const root = document.documentElement
    // already shown this session: skip straight to the page
    if (root.classList.contains('intro-seen')) {
      finishedRef.current = true
      root.classList.add('ready')
      window.dispatchEvent(new Event('intro:done'))
      setPhase('done')
      return
    }
    try {
      sessionStorage.setItem('intro-seen', '1')
    } catch {}

    root.style.overflow = 'hidden'
    window.scrollTo(0, 0)
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
      finish(true)
      return
    }

    let raf = 0
    const start = performance.now()
    const tick = (now: number) => {
      const elapsed = now - start
      setT(elapsed)
      if (elapsed >= T.exit) {
        finish()
        return
      }
      raf = requestAnimationFrame(tick)
    }
    raf = requestAnimationFrame(tick)

    const skip = (e: KeyboardEvent) => {
      if (e.key !== 'Tab') finish(true)
    }
    window.addEventListener('keydown', skip)
    const pending = timers.current
    return () => {
      cancelAnimationFrame(raf)
      window.removeEventListener('keydown', skip)
      pending.forEach(clearTimeout)
      root.style.overflow = ''
    }
  }, [finish])

  if (phase === 'done') return null

  const leaving = phase === 'leaving'
  const typed = COMMAND.slice(0, Math.max(0, Math.floor(((t - T.cmdStart) / (T.cmdEnd - T.cmdStart)) * COMMAND.length)))
  const logsShown = t < T.logs ? 0 : Math.min(LOGS.length, Math.floor((t - T.logs) / T.logStep) + 1)
  const codeShown = t < T.code ? 0 : Math.min(CODE.length, Math.floor((t - T.code) / T.codeStep) + 1)
  const progress = Math.min(1, Math.max(0, t / T.exit))
  const ready = t >= T.ready || leaving

  return (
    <div
      className={cn('preloader fixed inset-0 z-[400] overflow-hidden', leaving && 'pointer-events-none')}
      role="status"
      aria-label="Loading portfolio"
      onClick={() => finish(true)}
    >
      {/* split panels: the screen opens like an editor */}
      {(['top', 'bottom'] as const).map((side) => (
        <div
          key={side}
          className={cn('absolute inset-x-0 h-1/2 overflow-hidden bg-[#040b18]', side === 'top' ? 'top-0' : 'bottom-0')}
          style={{
            transform: leaving ? `translate3d(0, ${side === 'top' ? '-100%' : '100%'}, 0)` : 'none',
            transition: 'transform 0.9s cubic-bezier(0.76, 0, 0.24, 1) 0.15s',
          }}
        >
          <div
            className={cn('absolute inset-x-0 h-[200%]', side === 'top' ? 'top-0' : 'bottom-0')}
            style={{
              backgroundImage: 'var(--pattern-dark)',
              backgroundSize: '140px 140px',
              maskImage: 'radial-gradient(ellipse at center, #000 20%, transparent 70%)',
              WebkitMaskImage: 'radial-gradient(ellipse at center, #000 20%, transparent 70%)',
            }}
          />
        </div>
      ))}

      {/* seam: fills as the build progresses */}
      <div
        aria-hidden="true"
        className="absolute inset-x-0 top-1/2 h-px origin-center"
        style={{
          background: 'linear-gradient(90deg, transparent, #3b82f6, #38bdf8, transparent)',
          transform: `scaleX(${progress})`,
          opacity: leaving ? 0 : 0.9,
          transition: 'opacity 0.3s ease',
          boxShadow: '0 0 18px #3b82f6',
        }}
      />

      {/* terminal */}
      <div
        className="absolute inset-0 flex items-center justify-center p-4"
        style={{
          opacity: leaving ? 0 : 1,
          transform: leaving ? 'scale(0.96)' : 'none',
          transition: 'opacity 0.35s ease, transform 0.5s cubic-bezier(0.76, 0, 0.24, 1)',
        }}
      >
        <div
          className="w-full max-w-[680px] overflow-hidden rounded-2xl border border-sky-200/10 bg-[#081326] font-mono text-[11.5px] leading-relaxed shadow-[0_30px_80px_-30px_rgba(59,130,246,0.45)] sm:text-[13px]"
          style={{ animation: 'modal-in 0.5s cubic-bezier(0.16,1,0.3,1) both' }}
        >
          {/* title bar */}
          <div className="flex items-center gap-2 border-b border-white/[0.06] bg-white/[0.02] px-4 py-3">
            <span className="h-3 w-3 rounded-full bg-[#ff5f57]" />
            <span className="h-3 w-3 rounded-full bg-[#febc2e]" />
            <span className="h-3 w-3 rounded-full bg-[#28c840]" />
            <span className="ml-3 truncate text-[11px] text-white/40">abduselam@portfolio: ~ — zsh</span>
            <span className="ml-auto flex items-center gap-1.5 text-[10px] uppercase tracking-widest" style={{ color: ready ? C.green : C.dim }}>
              <span className="h-1.5 w-1.5 rounded-full" style={{ background: ready ? C.green : C.dim, boxShadow: ready ? `0 0 8px ${C.green}` : 'none' }} />
              {ready ? 'live' : 'build'}
            </span>
          </div>

          <div className="min-h-[300px] space-y-1 p-5 sm:min-h-[330px] sm:p-6">
            {/* command */}
            <p className="break-words" style={{ color: C.text }}>
              <span style={{ color: C.green }}>➜</span> <span style={{ color: C.cyan }}>~/abduselam</span>{' '}
              <span style={{ color: C.violet }}>git:(</span>
              <span style={{ color: C.pink }}>main</span>
              <span style={{ color: C.violet }}>)</span> {typed}
              {t < T.logs && <span className="ml-0.5 inline-block h-[1.05em] w-[0.55em] translate-y-[2px] bg-white/80 animate-blink" />}
            </p>

            {/* build logs */}
            {LOGS.slice(0, logsShown).map((l) => (
              <p key={l.text} className="flex items-center gap-2" style={{ animation: 'fade-in 0.25s ease both' }}>
                <span style={{ color: C.green }}>✓</span>
                <span className="truncate" style={{ color: C.text }}>
                  {l.text}
                </span>
                <span className="hidden flex-1 overflow-hidden whitespace-nowrap text-white/10 sm:block">
                  ..........................................................
                </span>
                <span className="ml-auto shrink-0" style={{ color: C.dim }}>
                  {l.meta}
                </span>
              </p>
            ))}

            {/* progress */}
            {t >= T.logs && (
              <p className="whitespace-nowrap pt-1" style={{ color: C.dim }}>
                <span className="sm:hidden">[{bar(progress, 18)}]</span>
                <span className="hidden sm:inline">[{bar(progress, 32)}]</span>{' '}
                <span style={{ color: ready ? C.green : C.cyan }}>{Math.round(progress * 100)}%</span>
              </p>
            )}

            {/* engineer object */}
            {codeShown > 0 && (
              <div className="pt-3">
                <p style={{ color: C.dim }}>{'// who is building this?'}</p>
                {CODE.slice(0, codeShown).map((line, i) => (
                  <p key={i} className={cn('whitespace-pre-wrap', line.indent && 'pl-5')} style={{ animation: 'fade-in 0.2s ease both' }}>
                    {line.parts.map(([color, text], j) => (
                      <span key={j} style={{ color }}>
                        {text}
                      </span>
                    ))}
                  </p>
                ))}
              </div>
            )}

            {/* ready */}
            {ready && (
              <p className="pt-3 font-semibold" style={{ color: C.green, animation: 'fade-in 0.25s ease both' }}>
                ✔ ready <span className="font-normal" style={{ color: C.dim }}>— launching portfolio…</span>
              </p>
            )}
          </div>
        </div>
      </div>

      <p
        className="absolute bottom-5 left-1/2 -translate-x-1/2 font-mono text-[10px] uppercase tracking-[0.3em] text-white/30"
        style={{ opacity: leaving ? 0 : 1, transition: 'opacity 0.3s ease' }}
      >
        press any key to skip
      </p>
    </div>
  )
}
