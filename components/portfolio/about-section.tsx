'use client'

import { Database, Layers, Server, ShieldCheck } from 'lucide-react'

const pillars = [
  {
    icon: Server,
    title: 'Backend & APIs',
    description: 'REST & GraphQL services, RBAC, payment gateways, and third-party webhooks.',
  },
  {
    icon: Database,
    title: 'Data & Queues',
    description: 'PostgreSQL modeling, Redis caching, BullMQ background jobs, and query tuning.',
  },
  {
    icon: Layers,
    title: 'Web & Mobile',
    description: 'Admin dashboards and user apps with React, Next.js, Angular, and Flutter.',
  },
  {
    icon: ShieldCheck,
    title: 'Production Ops',
    description: 'Docker, Linux, Nginx, CI/CD pipelines, security checks, and monitoring.',
  },
]

export function AboutSection() {
  return (
    <section className="py-24 px-6 md:px-8 border-t border-white/[0.05] scroll-mt-20" id="about">
      <div className="max-w-7xl mx-auto grid lg:grid-cols-12 gap-12 lg:gap-16 items-center">
        <div className="lg:col-span-6">
          <p className="font-mono text-xs uppercase tracking-[0.2em] text-teal-400 mb-3">
            01 / About
          </p>
          <h2 className="font-display text-3xl md:text-4xl font-bold text-slate-50 mb-6 tracking-tight">
            Engineering reliable systems from architecture to production.
          </h2>
          <div className="space-y-4 text-slate-400 text-base md:text-lg leading-relaxed">
            <p>
              I&apos;m a backend-focused Software Engineer with 3+ years of experience across internships, remote delivery, and full-time engineering roles. Currently, I serve as a{' '}
              <span className="text-slate-100 font-medium">Senior Software Developer at Sky Link Technologies PLC</span>.
            </p>
            <p>
              I specialize in building production backend systems, APIs, administrative platforms, and mobile apps using{' '}
              <span className="text-teal-300 font-medium">NestJS, Node.js, Laravel, TypeScript, PostgreSQL, React, and Flutter</span>.
            </p>
            <p>
              My work spans high-traffic media platforms, real estate operations, building management systems, and hospitality software — owning delivery from requirements and database design through deployment and maintenance.
            </p>
          </div>
        </div>

        <div className="lg:col-span-6 grid sm:grid-cols-2 gap-4">
          {pillars.map(({ icon: Icon, title, description }) => (
            <div
              key={title}
              className="group p-6 rounded-2xl bg-[#111827]/60 border border-white/[0.07] hover:border-teal-500/30 hover:bg-[#111827] transition-all duration-300"
            >
              <div className="inline-flex h-11 w-11 items-center justify-center rounded-xl bg-teal-500/10 border border-teal-500/20 text-teal-400 mb-4 group-hover:scale-105 transition-transform">
                <Icon className="h-5 w-5" aria-hidden="true" />
              </div>
              <h3 className="font-display text-lg font-bold text-slate-100 mb-2">{title}</h3>
              <p className="text-sm text-slate-400 leading-relaxed">{description}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
