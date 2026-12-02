'use client'

import {
  Cloud,
  Code2,
  Container,
  Database,
  GitBranch,
  Layout,
  Server,
  Smartphone,
  Webhook,
  Workflow,
  type LucideIcon,
} from 'lucide-react'
import { skillCategories } from '@/lib/portfolio-data'

const categoryIcons: Record<string, LucideIcon> = {
  Languages: Code2,
  'Backend & APIs': Server,
  Frontend: Layout,
  'Mobile Development': Smartphone,
  'Databases & Caching': Database,
  'Architecture & Processing': Workflow,
  'DevOps & Infrastructure': Container,
  'Integrations & Real-Time Systems': Webhook,
  'Cloud & Media Services': Cloud,
  'Development Practices': GitBranch,
}

export function SkillsSection() {
  return (
    <section className="py-24 px-6 md:px-8 border-t border-white/[0.05] scroll-mt-20" id="skills">
      <div className="max-w-7xl mx-auto">
        <div className="mb-14">
          <p className="font-mono text-xs uppercase tracking-[0.2em] text-teal-400 mb-3">
            05 / Skills
          </p>
          <h2 className="font-display text-3xl md:text-4xl font-bold text-slate-50 tracking-tight">
            Technical Stack
          </h2>
          <p className="text-slate-400 mt-3 max-w-2xl">
            Backend, frontend, mobile, data, infrastructure, and integration technologies used in production.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
          {Object.entries(skillCategories).map(([category, skills]) => {
            const Icon = categoryIcons[category] ?? Code2
            return (
              <div
                key={category}
                className="group rounded-2xl bg-[#111827]/70 border border-white/[0.07] hover:border-teal-500/30 p-6 transition-all duration-300"
              >
                <div className="flex items-center gap-3 mb-5">
                  <div className="flex h-9 w-9 items-center justify-center rounded-xl bg-teal-500/10 border border-teal-500/20 text-teal-400">
                    <Icon className="h-4 w-4" aria-hidden="true" />
                  </div>
                  <h3 className="font-display text-base font-bold text-slate-100">{category}</h3>
                </div>

                <div className="flex flex-wrap gap-2">
                  {skills.map((skill) => (
                    <span
                      key={skill}
                      className="px-3 py-1.5 rounded-lg bg-white/[0.04] border border-white/[0.07] text-xs font-mono text-slate-300 group-hover:border-white/[0.12] hover:!border-teal-400/40 hover:!text-teal-300 transition-colors"
                    >
                      {skill}
                    </span>
                  ))}
                </div>
              </div>
            )
          })}
        </div>
      </div>
    </section>
  )
}
