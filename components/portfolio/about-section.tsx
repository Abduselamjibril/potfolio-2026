'use client'

import { useEffect, useRef, useState } from 'react'
import { Briefcase, Calendar, Database, GraduationCap, Layers, MapPin, Quote, Server, ShieldCheck } from 'lucide-react'
import { Reveal } from '@/components/fx/reveal'
import { education } from '@/lib/portfolio-data'
import { SectionHeading } from './section-heading'

const pillars = [
  { icon: Server, title: 'Backend & APIs', description: 'REST & GraphQL services, RBAC, payment gateways, and third-party webhooks.' },
  { icon: Database, title: 'Data & Queues', description: 'PostgreSQL modeling, Redis caching, BullMQ background jobs, and query tuning.' },
  { icon: Layers, title: 'Web & Mobile', description: 'Admin dashboards and user apps with React, Next.js, Angular, and Flutter.' },
  { icon: ShieldCheck, title: 'Production Ops', description: 'Docker, Linux, Nginx, CI/CD pipelines, security checks, and monitoring.' },
]

const terminal: { cmd?: string; out: string }[] = [
  { cmd: 'whoami', out: 'backend-focused software engineer' },
  { cmd: 'cat stack.json', out: '{ "api": ["NestJS","Laravel"], "db": ["PostgreSQL","Redis"], "mobile": "Flutter" }' },
  { cmd: 'docker compose ps', out: '✔ api  ✔ worker  ✔ postgres  ✔ redis  ✔ nginx' },
  { cmd: 'uptime', out: '3+ years · shipping to production' },
]

function Terminal() {
  const ref = useRef<HTMLDivElement>(null)
  const [shown, setShown] = useState(0)

  useEffect(() => {
    const el = ref.current
    if (!el) return
    let timer: ReturnType<typeof setInterval>
    const io = new IntersectionObserver(
      ([e]) => {
        if (!e.isIntersecting) return
        io.disconnect()
        timer = setInterval(() => setShown((s) => (s >= terminal.length ? s : s + 1)), 650)
      },
      { threshold: 0.4 },
    )
    io.observe(el)
    return () => {
      io.disconnect()
      clearInterval(timer)
    }
  }, [])

  return (
    <div ref={ref} data-anim className="flex h-full flex-col overflow-hidden rounded-[1.75rem] border border-line bg-[#0b0c12] font-mono text-[12.5px] shadow-[var(--shadow)]">
      <div className="flex items-center gap-1.5 border-b border-white/5 px-4 py-3">
        <span className="h-3 w-3 rounded-full bg-[#ff5f57]" />
        <span className="h-3 w-3 rounded-full bg-[#febc2e]" />
        <span className="h-3 w-3 rounded-full bg-[#28c840]" />
        <span className="ml-3 text-[11px] text-white/40">~/abduselam — zsh</span>
      </div>
      <div className="flex-1 space-y-3 p-5 leading-relaxed">
        {terminal.slice(0, shown).map((line) => (
          <div key={line.cmd} style={{ animation: 'fade-in 0.4s ease both' }}>
            <p className="text-white/90">
              <span className="text-emerald-400">➜</span> <span className="text-cyan-300">~</span> {line.cmd}
            </p>
            <p className="break-words pl-4 text-violet-300/90">{line.out}</p>
          </div>
        ))}
        <p className="text-white/90">
          <span className="text-emerald-400">➜</span> <span className="text-cyan-300">~</span>{' '}
          <span className="inline-block h-4 w-2 translate-y-0.5 bg-white/80 animate-blink" />
        </p>
      </div>
    </div>
  )
}

export function AboutSection() {
  return (
    <section id="about" className="relative px-5 py-28 md:px-8 md:py-36">
      <div className="mx-auto max-w-7xl">
        <SectionHeading
          index="01"
          eyebrow="About me"
          title={
            <>
              Turning ideas into <em>reliable</em> digital products.
            </>
          }
        />

        <div className="grid gap-4 lg:grid-cols-12">
          {/* intro */}
          <Reveal className="spot glass relative overflow-hidden rounded-[1.75rem] p-7 md:p-10 lg:col-span-7">
            <div className="space-y-5 text-base leading-relaxed text-fg-muted md:text-lg">
              <p>
                I&apos;m a backend-focused Software Engineer with <span className="font-semibold text-fg">3+ years</span> of
                experience across internships, remote delivery, and full-time engineering roles. Today I work as a{' '}
                <span className="font-semibold text-fg">Senior Software Developer at Sky Link Technologies PLC</span>.
              </p>
              <p>
                I build production backend systems, APIs, admin platforms, and mobile apps with{' '}
                <span className="font-medium text-brand">NestJS, Node.js, Laravel, TypeScript, PostgreSQL, React and Flutter</span>.
              </p>
              <p>
                My work spans high-traffic media streaming, real estate operations, building management, and
                hospitality software. I own delivery from requirements and database design through deployment and
                maintenance.
              </p>
            </div>
            <div className="mt-8 flex flex-wrap items-end justify-between gap-6 border-t border-line pt-6">
              <div className="flex flex-wrap gap-x-6 gap-y-2 text-sm text-fg-muted">
                <span className="inline-flex items-center gap-2"><MapPin className="h-4 w-4 text-brand" aria-hidden="true" /> Addis Ababa, Ethiopia</span>
                <span className="inline-flex items-center gap-2"><Briefcase className="h-4 w-4 text-brand" aria-hidden="true" /> Sky Link Technologies</span>
              </div>
              <div className="flex items-center gap-3">
                <p className="-rotate-3 font-script text-4xl text-brand">Abduselam</p>
                <span className="relative h-14 w-14 overflow-hidden rounded-full bg-gradient-to-br from-brand to-brand-2 ring-2 ring-brand/40 ring-offset-2 ring-offset-panel-solid">
                  <img
                    src="/avatar.webp"
                    alt="Abduselam Jibril Ahmed"
                    loading="lazy"
                    decoding="async"
                    className="h-full w-full object-cover"
                  />
                </span>
              </div>
            </div>
          </Reveal>

          {/* terminal */}
          <Reveal delay={120} variant="right" className="min-h-[320px] lg:col-span-5">
            <Terminal />
          </Reveal>

          {/* pillars */}
          {pillars.map(({ icon: Icon, title, description }, i) => (
            <Reveal key={title} delay={i * 90} className="spot glass group rounded-[1.5rem] p-6 sm:col-span-1 lg:col-span-3">
              <div className="mb-5 flex h-12 w-12 items-center justify-center rounded-2xl bg-brand/10 text-brand transition-all duration-500 group-hover:rotate-[-8deg] group-hover:scale-110 group-hover:bg-brand group-hover:text-brand-fg">
                <Icon className="h-5 w-5" aria-hidden="true" />
              </div>
              <h3 className="text-lg font-bold text-fg">{title}</h3>
              <p className="mt-2 text-sm leading-relaxed text-fg-muted">{description}</p>
            </Reveal>
          ))}

          {/* education */}
          <Reveal className="spot glass relative overflow-hidden rounded-[1.75rem] p-7 lg:col-span-7">
            <div className="absolute -right-16 -top-16 h-56 w-56 rounded-full bg-[radial-gradient(circle,color-mix(in_oklab,var(--brand)_22%,transparent),transparent_70%)]" aria-hidden="true" />
            <div className="relative flex flex-col gap-5 sm:flex-row sm:items-center sm:justify-between">
              <div className="flex items-start gap-4">
                <div className="flex h-14 w-14 shrink-0 items-center justify-center rounded-2xl bg-gradient-to-br from-brand to-brand-2 text-white">
                  <GraduationCap className="h-6 w-6" aria-hidden="true" />
                </div>
                <div>
                  <p className="font-mono text-[11px] uppercase tracking-[0.25em] text-fg-dim">Education</p>
                  <h3 className="mt-1 text-xl font-bold text-fg">{education.degree}</h3>
                  <p className="mt-1 font-medium text-brand">{education.school}</p>
                  <p className="mt-1 inline-flex items-center gap-1.5 text-sm text-fg-muted">
                    <MapPin className="h-3.5 w-3.5" aria-hidden="true" /> {education.location}
                  </p>
                </div>
              </div>
              <span className="inline-flex shrink-0 items-center gap-2 self-start rounded-full border border-line bg-panel px-4 py-2 font-mono text-xs text-fg sm:self-center">
                <Calendar className="h-3.5 w-3.5 text-brand" aria-hidden="true" /> Graduated {education.graduation}
              </span>
            </div>
          </Reveal>

          {/* principle */}
          <Reveal delay={100} className="relative overflow-hidden rounded-[1.75rem] bg-gradient-to-br from-brand to-brand-2 p-7 text-white lg:col-span-5">
            <Quote className="h-8 w-8 opacity-60" aria-hidden="true" />
            <p className="mt-3 font-display text-xl font-semibold leading-snug md:text-2xl">
              Make it work, make it reliable, then make it fast. Production is the only demo that counts.
            </p>
            <p className="mt-4 font-script text-2xl opacity-90">my engineering rule</p>
          </Reveal>
        </div>
      </div>
    </section>
  )
}
