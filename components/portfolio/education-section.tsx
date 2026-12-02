'use client'

import { Calendar, GraduationCap, MapPin } from 'lucide-react'
import { education } from '@/lib/portfolio-data'

export function EducationSection() {
  return (
    <section
      className="py-24 px-6 md:px-8 bg-[#0D1320]/60 border-t border-white/[0.05] scroll-mt-20"
      id="education"
    >
      <div className="max-w-4xl mx-auto">
        <div className="mb-12">
          <p className="font-mono text-xs uppercase tracking-[0.2em] text-teal-400 mb-3">
            04 / Education
          </p>
          <h2 className="font-display text-3xl md:text-4xl font-bold text-slate-50 tracking-tight">
            Academic Background
          </h2>
        </div>

        <div className="relative rounded-2xl bg-[#111827]/70 border border-white/[0.08] hover:border-teal-500/30 p-7 md:p-8 transition-all duration-300 overflow-hidden group">
          <div
            className="pointer-events-none absolute -top-12 -right-12 w-40 h-40 bg-teal-500/10 rounded-full blur-2xl group-hover:bg-teal-500/15 transition-colors"
            aria-hidden="true"
          />

          <div className="relative z-10 flex flex-col md:flex-row justify-between items-start md:items-center gap-6">
            <div className="flex items-start gap-4">
              <div className="hidden sm:flex h-12 w-12 shrink-0 items-center justify-center rounded-xl bg-teal-500/10 border border-teal-500/20 text-teal-400">
                <GraduationCap className="h-6 w-6" aria-hidden="true" />
              </div>
              <div>
                <h3 className="font-display text-xl md:text-2xl font-bold text-slate-100">
                  {education.degree}
                </h3>
                <p className="text-teal-400 font-semibold mt-1">{education.school}</p>
                <p className="inline-flex items-center gap-1.5 text-slate-400 text-sm mt-2">
                  <MapPin className="h-3.5 w-3.5 text-slate-500" aria-hidden="true" />
                  <span>{education.location}</span>
                </p>
              </div>
            </div>

            <div className="inline-flex items-center gap-2 px-4 py-2 rounded-xl bg-teal-500/10 border border-teal-500/20 text-teal-300 font-mono text-xs md:text-sm font-medium shrink-0">
              <Calendar className="h-4 w-4 text-teal-400" aria-hidden="true" />
              <span>Graduated {education.graduation}</span>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
