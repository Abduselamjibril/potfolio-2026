'use client'

import { useEffect, useRef } from 'react'
import { CheckCircle2, MapPin } from 'lucide-react'
import { Reveal } from '@/components/fx/reveal'
import { experiences } from '@/lib/portfolio-data'
import { SectionHeading } from './section-heading'

const path = ['Intern', 'Remote', 'Junior', 'Mid', 'Senior']

export function ExperienceSection() {
  const listRef = useRef<HTMLOListElement>(null)
  const fillRef = useRef<HTMLSpanElement>(null)

  // Scroll-linked rail: writes straight to the DOM (transform + data attributes), never re-renders React.
  // Only listens to scroll while the timeline is near the viewport.
  useEffect(() => {
    const list = listRef.current
    const fill = fillRef.current
    if (!list || !fill) return
    const items = Array.from(list.querySelectorAll<HTMLElement>('[data-step]'))
    let raf = 0
    let last = -1

    const update = () => {
      raf = 0
      const r = list.getBoundingClientRect()
      const p = Math.min(1, Math.max(0, (window.innerHeight * 0.55 - r.top) / r.height))
      if (Math.abs(p - last) < 0.002) return
      last = p
      fill.style.transform = `scaleY(${p})`
      items.forEach((el, i) => {
        if (p * items.length > i + 0.1) el.dataset.reached = ''
        else delete el.dataset.reached
      })
    }
    const onScroll = () => {
      if (!raf) raf = requestAnimationFrame(update)
    }
    const io = new IntersectionObserver(([e]) => {
      if (e.isIntersecting) {
        window.addEventListener('scroll', onScroll, { passive: true })
        onScroll()
      } else {
        window.removeEventListener('scroll', onScroll)
        update()
      }
    })
    io.observe(list)
    update()
    return () => {
      io.disconnect()
      cancelAnimationFrame(raf)
      window.removeEventListener('scroll', onScroll)
    }
  }, [])

  return (
    <section id="experience" className="relative px-5 py-28 md:px-8 md:py-36">
      <div className="mx-auto grid max-w-7xl gap-12 lg:grid-cols-12">
        <div className="lg:col-span-4">
          <div className="lg:sticky lg:top-28">
            <SectionHeading
              index="04"
              eyebrow="Experience"
              title={
                <>
                  Professional <em>journey.</em>
                </>
              }
              description="I grew from intern to senior developer at one company by owning production systems from start to finish."
              className="!mb-8"
            />
            <Reveal className="glass rounded-[1.5rem] p-6">
              <div className="flex items-center gap-3">
                <span className="flex h-11 w-11 items-center justify-center rounded-2xl bg-brand/10 p-1.5">
                  <img src="/skylink-mark.png" alt="Sky Link Technologies PLC" className="h-full w-full object-contain" />
                </span>
                <div>
                  <p className="font-semibold text-fg">Sky Link Technologies PLC</p>
                  <p className="text-xs text-fg-dim">2023 → Present · Career path</p>
                </div>
              </div>
              <div className="mt-6 flex items-end justify-between gap-1">
                {path.map((step, i) => (
                  <div key={step} className="flex flex-1 flex-col items-center gap-2">
                    <div
                      className="w-full rounded-lg bg-gradient-to-t from-brand to-brand-2 transition-all duration-700"
                      style={{ height: `${18 + i * 14}px`, opacity: 0.35 + i * 0.16 }}
                    />
                    <span className="text-[10px] font-medium text-fg-muted">{step}</span>
                  </div>
                ))}
              </div>
            </Reveal>
          </div>
        </div>

        <ol ref={listRef} className="relative lg:col-span-8">
          {/* rail */}
          <span className="absolute bottom-0 left-[15px] top-0 w-px bg-line md:left-[19px]" aria-hidden="true" />
          <span
            ref={fillRef}
            className="absolute bottom-0 left-[15px] top-0 w-px origin-top bg-gradient-to-b from-brand to-brand-2 will-change-transform md:left-[19px]"
            style={{ transform: 'scaleY(0)' }}
            aria-hidden="true"
          />

          {experiences.map((exp, i) => {
            return (
              <li key={exp.id} data-step className="group/step relative pb-10 pl-12 last:pb-0 md:pl-16">
                <span
                  className="absolute left-0 top-1 flex h-8 w-8 items-center justify-center rounded-full border-2 border-line-strong bg-ink text-fg-dim transition-colors duration-500 group-data-[reached]/step:border-brand group-data-[reached]/step:bg-brand group-data-[reached]/step:text-brand-fg md:h-10 md:w-10"
                  aria-hidden="true"
                >
                  <span className="font-mono text-[11px] font-bold">{String(experiences.length - i).padStart(2, '0')}</span>
                </span>

                <Reveal className="spot glass group rounded-[1.5rem] p-6 transition-transform duration-500 hover:translate-x-1 md:p-7">
                  <div className="flex flex-wrap items-center gap-2">
                    <span className="rounded-full bg-brand/10 px-3 py-1 font-mono text-[11px] font-medium text-brand">{exp.period}</span>
                    {i === 0 && (
                      <span className="inline-flex items-center gap-1.5 rounded-full bg-emerald-500/10 px-3 py-1 text-[11px] font-semibold text-emerald-600 dark:text-emerald-400">
                        <span className="h-1.5 w-1.5 animate-pulse rounded-full bg-emerald-500" /> Current
                      </span>
                    )}
                  </div>
                  <h3 className="mt-3 text-xl font-bold text-fg md:text-2xl">{exp.title}</h3>
                  <p className="mt-1 flex flex-wrap items-center gap-x-3 gap-y-1 text-sm text-fg-muted">
                    <span className="font-medium text-fg">{exp.company}</span>
                    <span className="inline-flex items-center gap-1">
                      <MapPin className="h-3.5 w-3.5" aria-hidden="true" /> {exp.location}
                    </span>
                  </p>
                  <p className="mt-4 leading-relaxed text-fg-muted">{exp.description}</p>
                  <ul className="mt-4 space-y-2">
                    {exp.highlights.map((h) => (
                      <li key={h} className="flex gap-2.5 text-sm leading-relaxed text-fg-muted">
                        <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-brand" aria-hidden="true" />
                        <span>{h}</span>
                      </li>
                    ))}
                  </ul>
                </Reveal>
              </li>
            )
          })}
        </ol>
      </div>
    </section>
  )
}
