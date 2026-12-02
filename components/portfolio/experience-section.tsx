'use client'

import { Building2, Calendar, MapPin } from 'lucide-react'
import { experiences } from '@/lib/portfolio-data'

export function ExperienceSection() {
  return (
    <section
      className="py-24 px-6 md:px-8 bg-[#0D1320]/60 border-t border-white/[0.05] scroll-mt-20"
      id="experience"
    >
      <div className="max-w-4xl mx-auto">
        <div className="mb-14">
          <p className="font-mono text-xs uppercase tracking-[0.2em] text-teal-400 mb-3">
            02 / Experience
          </p>
          <h2 className="font-display text-3xl md:text-4xl font-bold text-slate-50 tracking-tight">
            Career Progression
          </h2>
          <p className="text-slate-400 mt-3 max-w-2xl">
            From university internships to leading backend and full-stack delivery for production platforms.
          </p>
        </div>

        <div className="relative pl-6 md:pl-8 space-y-8 before:absolute before:left-[7px] before:top-2 before:bottom-2 before:w-px before:bg-gradient-to-b before:from-teal-500/60 before:via-white/[0.1] before:to-transparent">
          {experiences.map((exp, index) => {
            const isCurrent = index === 0
            return (
              <div key={exp.id} className="relative group">
                {/* Timeline node */}
                <span
                  className={`absolute -left-6 md:-left-8 top-6 flex h-3.5 w-3.5 items-center justify-center rounded-full border-2 ${
                    isCurrent
                      ? 'border-teal-400 bg-teal-400 shadow-[0_0_12px_rgba(45,212,191,0.7)]'
                      : 'border-slate-600 bg-[#090D16] group-hover:border-teal-400/70 transition-colors'
                  }`}
                  aria-hidden="true"
                />

                <article className="rounded-2xl bg-[#111827]/70 border border-white/[0.07] hover:border-teal-500/30 p-6 md:p-7 transition-all duration-300">
                  <div className="flex flex-wrap items-start justify-between gap-3 mb-3">
                    <div>
                      <div className="flex flex-wrap items-center gap-2.5">
                        <h3 className="font-display text-xl font-bold text-slate-100">
                          {exp.title}
                        </h3>
                        {isCurrent && (
                          <span className="px-2.5 py-0.5 rounded-full text-[11px] font-mono font-medium bg-teal-500/15 text-teal-300 border border-teal-500/25">
                            Current
                          </span>
                        )}
                      </div>
                      <div className="flex flex-wrap items-center gap-x-4 gap-y-1 mt-1.5 text-sm text-slate-400">
                        <span className="inline-flex items-center gap-1.5 text-slate-300 font-medium">
                          <Building2 className="h-3.5 w-3.5 text-teal-400" aria-hidden="true" />
                          {exp.company}
                        </span>
                        <span className="inline-flex items-center gap-1.5">
                          <MapPin className="h-3.5 w-3.5 text-slate-500" aria-hidden="true" />
                          {exp.location}
                        </span>
                      </div>
                    </div>

                    <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-lg bg-white/[0.04] border border-white/[0.07] font-mono text-xs text-slate-300">
                      <Calendar className="h-3.5 w-3.5 text-teal-400" aria-hidden="true" />
                      {exp.period}
                    </span>
                  </div>

                  <p className="text-slate-300/90 text-sm md:text-base leading-relaxed mb-4">
                    {exp.description}
                  </p>

                  <ul className="space-y-2 border-t border-white/[0.06] pt-4">
                    {exp.highlights.map((highlight, idx) => (
                      <li key={idx} className="text-slate-400 text-sm leading-relaxed flex gap-2.5">
                        <span className="text-teal-400 mt-1 shrink-0" aria-hidden="true">—</span>
                        <span>{highlight}</span>
                      </li>
                    ))}
                  </ul>
                </article>
              </div>
            )
          })}
        </div>
      </div>
    </section>
  )
}
