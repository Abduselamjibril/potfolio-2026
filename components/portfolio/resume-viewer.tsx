'use client'

import { createContext, useCallback, useContext, useEffect, useRef, useState, type ReactNode } from 'react'
import {
  ArrowUp,
  Briefcase,
  CalendarDays,
  Cpu,
  Download,
  ExternalLink,
  FileText,
  FolderGit2,
  GraduationCap,
  Layers,
  Lightbulb,
  Mail,
  MapPin,
  Phone,
  Rocket,
  Server,
  ShieldCheck,
  Sparkles,
  Star,
  TrendingUp,
  User,
  Users,
  Wrench,
  X,
  type LucideIcon,
} from 'lucide-react'
import { GithubIcon, LinkedinIcon, LINKS } from '@/components/fx/icons'
import { TechIcon } from '@/components/fx/tech-icon'
import { resume, type ResumeProject } from '@/lib/resume-data'
import { cn } from '@/lib/utils'

const ResumeContext = createContext<{ open: () => void }>({ open: () => {} })

export const useResume = () => useContext(ResumeContext)

export function ResumeProvider({ children }: { children: ReactNode }) {
  const [isOpen, setIsOpen] = useState(false)
  const open = useCallback(() => setIsOpen(true), [])
  const close = useCallback(() => setIsOpen(false), [])
  return (
    <ResumeContext.Provider value={{ open }}>
      {children}
      <ResumeModal open={isOpen} onClose={close} />
    </ResumeContext.Provider>
  )
}

/* ------------------------------------------------------------------ */

const SECTIONS: { id: string; label: string; icon: LucideIcon }[] = [
  { id: 'cv-profile', label: 'Profile', icon: User },
  { id: 'cv-experience', label: 'Experience', icon: Briefcase },
  { id: 'cv-education', label: 'Education', icon: GraduationCap },
  { id: 'cv-projects', label: 'Projects', icon: FolderGit2 },
  { id: 'cv-independent', label: 'Independent', icon: Lightbulb },
  { id: 'cv-skills', label: 'Skills', icon: Wrench },
]

const CONTRIBUTION_ICONS: LucideIcon[] = [TrendingUp, FolderGit2, Rocket, ShieldCheck, Cpu, Server, Users]

const contacts = [
  { icon: MapPin, label: resume.location },
  { icon: Phone, label: resume.phone, href: resume.phoneHref },
  { icon: Mail, label: resume.email, href: `mailto:${resume.email}` },
  { icon: LinkedinIcon, label: 'LinkedIn', href: resume.linkedin.href, external: true },
  { icon: GithubIcon, label: 'GitHub', href: resume.github.href, external: true },
] as const

/* ------------------------------------------------------------------ */

function SectionLabel({ index, icon: Icon, title, meta }: { index: string; icon: LucideIcon; title: string; meta?: string }) {
  return (
    <div className="mb-6 flex items-center gap-3">
      <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl border border-brand/30 bg-brand/10 text-brand">
        <Icon className="h-[18px] w-[18px]" aria-hidden="true" />
      </span>
      <div className="min-w-0">
        <p className="font-mono text-[10.5px] uppercase tracking-[0.25em] text-fg-dim">
          <span className="text-brand">{index}</span> {'//'} {meta ?? title.toLowerCase()}
        </p>
        <h3 className="font-display text-xl font-bold tracking-tight text-fg md:text-2xl">{title}</h3>
      </div>
      <span className="ml-2 hidden h-px flex-1 bg-gradient-to-r from-line-strong to-transparent sm:block" aria-hidden="true" />
    </div>
  )
}

function ProjectCard({ project, index, accent = 'brand' }: { project: ResumeProject; index: number; accent?: 'brand' | 'amber' }) {
  return (
    <article className="group relative flex flex-col overflow-hidden rounded-2xl border border-line bg-panel p-5 transition-all duration-300 hover:-translate-y-0.5 hover:border-brand/40 hover:shadow-[0_16px_32px_-22px_var(--glow)] md:p-6">
      <span
        aria-hidden="true"
        className={cn(
          'absolute inset-y-0 left-0 w-1 origin-top scale-y-50 opacity-60 transition-transform duration-500 group-hover:scale-y-100',
          accent === 'brand' ? 'bg-gradient-to-b from-brand to-brand-2' : 'bg-gradient-to-b from-amber-400 to-orange-500',
        )}
      />
      <div className="flex items-start justify-between gap-3">
        <div className="min-w-0">
          <h4 className="text-lg font-bold leading-tight text-fg">{project.name}</h4>
          <p className="mt-0.5 text-sm text-fg-muted">{project.kind}</p>
        </div>
        <span className="font-mono text-xs text-fg-dim">{String(index + 1).padStart(2, '0')}</span>
      </div>

      <p className="mt-3 inline-flex w-fit items-center gap-1.5 rounded-full border border-line bg-ink-2/60 px-2.5 py-1 text-[11px] font-semibold text-fg">
        <Briefcase className="h-3 w-3 text-brand" aria-hidden="true" />
        {project.role}
      </p>

      <ul className="mt-4 space-y-2">
        {project.points.map((p) => (
          <li key={p} className="flex gap-2.5 text-[13.5px] leading-relaxed text-fg-muted">
            <span className="mt-[7px] h-1.5 w-1.5 shrink-0 rotate-45 bg-brand" aria-hidden="true" />
            <span>{p}</span>
          </li>
        ))}
      </ul>

      <div className="mt-auto pt-5">
        <div className="flex flex-wrap gap-1.5">
          {project.stack.map((t) => (
            <span key={t} className="inline-flex items-center gap-1.5 rounded-lg border border-line bg-panel-solid px-2 py-1 text-[11.5px] font-medium text-fg">
              <TechIcon name={t} className="h-3.5 w-3.5" />
              {t}
            </span>
          ))}
        </div>
        {project.reach.length > 0 && (
          <div className="mt-3 flex flex-wrap gap-1.5">
            {project.reach.map((r) => (
              <span
                key={r}
                className="inline-flex items-center gap-1.5 rounded-full bg-emerald-500/10 px-2.5 py-1 text-[11px] font-semibold text-emerald-600 dark:text-emerald-400"
              >
                {r.includes('rating') ? <Star className="h-3 w-3 fill-current" aria-hidden="true" /> : <TrendingUp className="h-3 w-3" aria-hidden="true" />}
                {r}
              </span>
            ))}
          </div>
        )}
      </div>
    </article>
  )
}

/* ------------------------------------------------------------------ */

function ResumeModal({ open, onClose }: { open: boolean; onClose: () => void }) {
  const [render, setRender] = useState(false)
  const [closing, setClosing] = useState(false)
  const [active, setActive] = useState(SECTIONS[0].id)
  const closeRef = useRef<HTMLButtonElement>(null)
  const scrollRef = useRef<HTMLDivElement>(null)
  const progressRef = useRef<HTMLDivElement>(null)

  useEffect(() => {
    if (open) {
      setRender(true)
      setClosing(false)
      setActive(SECTIONS[0].id)
    } else if (render) {
      setClosing(true)
      const t = setTimeout(() => setRender(false), 280)
      return () => clearTimeout(t)
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [open])

  useEffect(() => {
    if (!render || closing) return
    const prev = document.body.style.overflow
    document.body.style.overflow = 'hidden'
    closeRef.current?.focus({ preventScroll: true })
    const onKey = (e: KeyboardEvent) => e.key === 'Escape' && onClose()
    document.addEventListener('keydown', onKey)
    return () => {
      document.body.style.overflow = prev
      document.removeEventListener('keydown', onKey)
    }
  }, [render, closing, onClose])

  // scroll-spy + reading progress inside the document pane
  useEffect(() => {
    if (!render) return
    const el = scrollRef.current
    if (!el) return
    let raf = 0
    const update = () => {
      raf = 0
      const max = el.scrollHeight - el.clientHeight
      const p = max > 0 ? el.scrollTop / max : 0
      if (progressRef.current) progressRef.current.style.transform = `scaleX(${p})`
      const top = el.getBoundingClientRect().top
      let current = SECTIONS[0].id
      if (p > 0.995) current = SECTIONS[SECTIONS.length - 1].id
      else
        for (const s of SECTIONS) {
          const node = document.getElementById(s.id)
          if (node && node.getBoundingClientRect().top - top <= el.clientHeight * 0.3) current = s.id
        }
      setActive(current)
    }
    const onScroll = () => {
      if (!raf) raf = requestAnimationFrame(update)
    }
    update()
    el.addEventListener('scroll', onScroll, { passive: true })
    return () => {
      el.removeEventListener('scroll', onScroll)
      cancelAnimationFrame(raf)
    }
  }, [render])

  // keep the active mobile tab visible in its horizontal strip
  useEffect(() => {
    const tab = scrollRef.current?.querySelector<HTMLElement>(`nav [data-tab="${active}"]`)
    const strip = tab?.parentElement
    if (!tab || !strip || !strip.offsetHeight) return
    strip.scrollTo({ left: tab.offsetLeft - strip.clientWidth / 2 + tab.offsetWidth / 2, behavior: 'smooth' })
  }, [active])

  const jump = (id: string) => {
    const el = scrollRef.current
    const node = document.getElementById(id)
    if (!el || !node) return
    // leave room for the sticky mobile tab bar (offsetHeight is 0 when it is hidden on desktop)
    const bar = el.querySelector('nav')?.offsetHeight ?? 0
    const top = node.getBoundingClientRect().top - el.getBoundingClientRect().top + el.scrollTop - 16 - bar
    el.scrollTo({ top, behavior: 'smooth' })
  }

  if (!render) return null

  return (
    <div className="fixed inset-0 z-[250] flex items-center justify-center p-0 sm:p-3 md:p-6" role="dialog" aria-modal="true" aria-label="Resume">
      <div
        className={cn('absolute inset-0 bg-black/65 transition-opacity duration-300', closing ? 'opacity-0' : 'opacity-100')}
        style={{ animation: 'fade-in 0.3s ease both' }}
        onClick={onClose}
      />

      <div
        className={cn(
          'relative flex h-[100dvh] w-full max-w-6xl flex-col overflow-hidden border-line-strong bg-ink shadow-2xl transition-all duration-300 sm:h-[94dvh] sm:rounded-[1.75rem] sm:border',
          closing && 'translate-y-4 scale-95 opacity-0',
        )}
        style={{ animation: 'modal-in 0.5s cubic-bezier(0.16,1,0.3,1) both' }}
      >
        {/* ---------- window bar ---------- */}
        <div className="relative flex items-center justify-between gap-3 border-b border-line bg-panel-solid px-4 py-3 md:px-5">
          <div className="flex min-w-0 items-center gap-3">
            <div className="hidden gap-1.5 sm:flex" aria-hidden="true">
              <span className="h-3 w-3 rounded-full bg-[#ff5f57]" />
              <span className="h-3 w-3 rounded-full bg-[#febc2e]" />
              <span className="h-3 w-3 rounded-full bg-[#28c840]" />
            </div>
            <div className="flex min-w-0 items-center gap-2 rounded-lg border border-line bg-ink-2/70 px-3 py-1.5 font-mono text-[12px]">
              <FileText className="h-3.5 w-3.5 shrink-0 text-brand" aria-hidden="true" />
              <span className="truncate text-fg">resume.tsx</span>
              <span className="hidden text-fg-dim md:inline">— abduselam-jibril-ahmed</span>
            </div>
          </div>
          <div className="flex shrink-0 items-center gap-2">
            <a
              href={LINKS.cv}
              target="_blank"
              rel="noopener noreferrer"
              className="hidden h-10 items-center gap-2 rounded-full border border-line px-4 text-sm font-medium text-fg transition-colors hover:border-brand/50 sm:inline-flex"
            >
              <ExternalLink className="h-4 w-4" aria-hidden="true" />
              <span>PDF</span>
            </a>
            <a
              href={LINKS.cv}
              download="Abduselam_Ahmed_CV.pdf"
              className="inline-flex h-10 items-center gap-2 rounded-full bg-brand px-4 text-sm font-semibold text-brand-fg shadow-[0_8px_24px_-10px_var(--glow)] transition-transform hover:-translate-y-0.5"
            >
              <Download className="h-4 w-4" aria-hidden="true" />
              <span className="hidden sm:inline">Download</span>
            </a>
            <button
              ref={closeRef}
              type="button"
              onClick={onClose}
              aria-label="Close resume"
              className="inline-flex h-10 w-10 items-center justify-center rounded-full border border-line text-fg transition-all hover:rotate-90 hover:border-brand/50"
            >
              <X className="h-4 w-4" aria-hidden="true" />
            </button>
          </div>
          {/* reading progress */}
          <div
            ref={progressRef}
            aria-hidden="true"
            className="absolute inset-x-0 -bottom-px h-0.5 origin-left bg-gradient-to-r from-brand to-brand-2"
            style={{ transform: 'scaleX(0)' }}
          />
        </div>

        <div className="grid min-h-0 flex-1 grid-cols-[minmax(0,1fr)] lg:grid-cols-[250px_minmax(0,1fr)]">
          {/* ---------- side nav (desktop) ---------- */}
          <aside className="hidden min-h-0 flex-col gap-5 overflow-y-auto border-r border-line bg-panel-solid/60 p-5 lg:flex">
            <div className="flex items-center gap-3">
              <img src="/avatar.webp" alt="" width={48} height={48} className="h-12 w-12 rounded-xl object-cover ring-2 ring-brand/40" />
              <div className="min-w-0 leading-tight">
                <p className="truncate text-sm font-bold text-fg">Abduselam J. Ahmed</p>
                <p className="mt-0.5 flex items-center gap-1.5 text-[11px] text-emerald-600 dark:text-emerald-400">
                  <span className="h-1.5 w-1.5 rounded-full bg-emerald-500" /> Open to work
                </p>
              </div>
            </div>

            <nav aria-label="Resume sections">
              <p className="mb-2 px-3 font-mono text-[10px] uppercase tracking-[0.25em] text-fg-dim">Outline</p>
              <ul className="relative space-y-0.5 border-l border-line">
                {SECTIONS.map(({ id, label, icon: Icon }, i) => {
                  const on = active === id
                  return (
                    <li key={id}>
                      <button
                        type="button"
                        onClick={() => jump(id)}
                        aria-current={on ? 'true' : undefined}
                        className={cn(
                          '-ml-px flex w-full items-center gap-3 border-l-2 py-2 pl-3 pr-2 text-left text-sm transition-colors',
                          on ? 'border-brand bg-brand/10 font-semibold text-fg' : 'border-transparent text-fg-muted hover:text-fg',
                        )}
                      >
                        <Icon className={cn('h-4 w-4 shrink-0', on ? 'text-brand' : 'text-fg-dim')} aria-hidden="true" />
                        {label}
                        <span className="ml-auto font-mono text-[10px] text-fg-dim">0{i + 1}</span>
                      </button>
                    </li>
                  )
                })}
              </ul>
            </nav>

            <div className="mt-auto space-y-3 rounded-2xl border border-dashed border-line-strong p-4">
              <p className="font-script text-2xl leading-tight text-brand">Let&apos;s build something reliable.</p>
              <a
                href={`mailto:${resume.email}`}
                className="inline-flex items-center gap-2 text-xs font-semibold text-fg transition-colors hover:text-brand"
              >
                <Mail className="h-3.5 w-3.5" aria-hidden="true" /> Get in touch
              </a>
            </div>
          </aside>

          {/* ---------- document ---------- */}
          <div ref={scrollRef} className="relative min-h-0 overflow-y-auto overscroll-contain scroll-smooth">
            {/* mobile tabs */}
            <nav
              aria-label="Resume sections"
              className="no-scrollbar sticky top-0 z-20 flex gap-1.5 overflow-x-auto border-b border-line bg-ink/95 px-4 py-2.5 lg:hidden"
            >
              {SECTIONS.map(({ id, label, icon: Icon }) => (
                <button
                  key={id}
                  type="button"
                  data-tab={id}
                  onClick={() => jump(id)}
                  className={cn(
                    'inline-flex shrink-0 items-center gap-1.5 rounded-full px-3 py-1.5 text-xs font-medium transition-colors',
                    active === id ? 'bg-brand text-brand-fg' : 'border border-line text-fg-muted',
                  )}
                >
                  <Icon className="h-3.5 w-3.5" aria-hidden="true" />
                  {label}
                </button>
              ))}
            </nav>

            <div className="mx-auto max-w-4xl space-y-14 px-4 pb-16 pt-5 sm:px-6 md:px-10 md:pt-8">
              {/* ===== header ===== */}
              <header className="relative overflow-hidden rounded-[1.75rem] border border-line bg-panel-solid" style={{ animation: 'fade-in 0.5s ease both' }}>
                <div className="relative h-28 overflow-hidden md:h-36" aria-hidden="true">
                  <div
                    className="absolute inset-0"
                    style={{
                      background:
                        'linear-gradient(120deg, color-mix(in oklab, var(--brand) 55%, transparent), color-mix(in oklab, var(--brand-2) 40%, transparent) 60%, transparent)',
                    }}
                  />
                  <div className="absolute inset-0 bg-grid opacity-80" />
                  <p className="absolute right-5 top-4 hidden font-mono text-[11px] text-fg/70 sm:block">
                    {'<Engineer status="open-to-work" />'}
                  </p>
                </div>

                <div className="px-5 pb-6 md:px-8 md:pb-8">
                  <div className="relative z-10 -mt-12 flex flex-col gap-4 sm:flex-row sm:items-end md:-mt-14">
                    {/* photo sits above the cover band, on its own gradient tile */}
                    <div className="relative h-24 w-24 shrink-0 overflow-hidden rounded-2xl border-4 border-panel-solid bg-gradient-to-br from-brand to-brand-2 shadow-xl md:h-28 md:w-28">
                      <img
                        src="/avatar.webp"
                        alt="Abduselam Jibril Ahmed"
                        width={112}
                        height={112}
                        className="h-full w-full object-cover"
                      />
                    </div>
                    <div className="min-w-0 pb-1">
                      <h2 className="font-display text-[clamp(1.6rem,4.5vw,2.5rem)] font-extrabold uppercase leading-none tracking-tight text-fg">
                        Abduselam <span className="text-gradient">Jibril Ahmed</span>
                      </h2>
                      <p className="mt-2 text-sm font-semibold text-fg md:text-base">
                        {resume.headline} <span className="text-fg-dim">|</span>{' '}
                        <span className="text-fg-muted">{resume.subline}</span>
                      </p>
                    </div>
                  </div>

                  <ul className="mt-5 flex flex-wrap gap-2">
                    {contacts.map((c) => {
                      const Icon = c.icon
                      const inner = (
                        <>
                          <Icon className="h-3.5 w-3.5 shrink-0 text-brand" aria-hidden="true" />
                          <span className="truncate">{c.label}</span>
                        </>
                      )
                      const cls =
                        'inline-flex max-w-full items-center gap-2 rounded-full border border-line bg-ink-2/60 px-3 py-1.5 text-xs font-medium text-fg'
                      return (
                        <li key={c.label} className="max-w-full">
                          {'href' in c ? (
                            <a
                              href={c.href}
                              {...('external' in c ? { target: '_blank', rel: 'noopener noreferrer' } : {})}
                              className={cn(cls, 'transition-colors hover:border-brand/50 hover:text-brand')}
                            >
                              {inner}
                            </a>
                          ) : (
                            <span className={cls}>{inner}</span>
                          )}
                        </li>
                      )
                    })}
                  </ul>

                  <dl className="mt-6 grid grid-cols-2 gap-px overflow-hidden rounded-2xl border border-line bg-line sm:grid-cols-4">
                    {resume.highlights.map((h) => (
                      <div key={h.label} className="bg-panel-solid px-4 py-3">
                        <dt className="sr-only">{h.label}</dt>
                        <dd className="font-display text-2xl font-extrabold text-fg">{h.value}</dd>
                        <dd className="text-[11px] text-fg-muted">{h.label}</dd>
                      </div>
                    ))}
                  </dl>
                </div>
              </header>

              {/* ===== profile ===== */}
              <section id="cv-profile" className="scroll-mt-16">
                <SectionLabel index="01" icon={User} title="Professional Profile" meta="about" />
                <div className="relative rounded-2xl border border-line bg-panel p-5 md:p-7">
                  <span className="absolute -top-3 left-5 rounded-md bg-ink px-2 font-mono text-[11px] text-fg-dim">{'/** summary */'}</span>
                  <div className="space-y-4 text-[15px] leading-relaxed text-fg-muted">
                    {resume.profile.map((p) => (
                      <p key={p.slice(0, 24)}>{p}</p>
                    ))}
                  </div>
                  <div className="mt-5 flex flex-wrap gap-1.5">
                    {['NestJS', 'Node.js', 'Laravel', 'TypeScript', 'PostgreSQL', 'React', 'Flutter'].map((t) => (
                      <span key={t} className="inline-flex items-center gap-1.5 rounded-full border border-line bg-panel-solid px-2.5 py-1 text-xs font-medium text-fg">
                        <TechIcon name={t} className="h-3.5 w-3.5" />
                        {t}
                      </span>
                    ))}
                  </div>
                </div>
              </section>

              {/* ===== experience ===== */}
              <section id="cv-experience" className="scroll-mt-16">
                <SectionLabel index="02" icon={Briefcase} title="Professional Experience" meta="career" />

                <div className="overflow-hidden rounded-2xl border border-line bg-panel">
                  <div className="flex flex-col gap-3 border-b border-line bg-panel-solid p-5 sm:flex-row sm:items-center md:px-7">
                    <span className="flex h-14 w-fit shrink-0 items-center justify-center rounded-xl border border-line bg-white px-3 shadow-sm">
                      <img src="/skylink-logo.webp" alt="Sky Link Technologies PLC logo" width={520} height={244} loading="lazy" className="h-10 w-auto" />
                    </span>
                    <div className="min-w-0 flex-1">
                      <p className="text-lg font-bold uppercase tracking-wide text-fg">{resume.company.name}</p>
                      <p className="mt-0.5 flex flex-wrap items-center gap-x-4 gap-y-1 text-xs text-fg-muted">
                        <span className="inline-flex items-center gap-1.5">
                          <MapPin className="h-3.5 w-3.5" aria-hidden="true" />
                          {resume.company.location}
                        </span>
                        <span className="inline-flex items-center gap-1.5">
                          <CalendarDays className="h-3.5 w-3.5" aria-hidden="true" />
                          {resume.company.period}
                        </span>
                      </p>
                    </div>
                    <span className="inline-flex w-fit items-center gap-1.5 rounded-full bg-brand/10 px-3 py-1 text-[11px] font-semibold text-brand">
                      <TrendingUp className="h-3 w-3" aria-hidden="true" /> 4 promotions
                    </span>
                  </div>

                  <div className="grid gap-8 p-5 md:grid-cols-[minmax(0,0.9fr)_minmax(0,1.1fr)] md:p-7">
                    {/* career ladder */}
                    <div>
                      <p className="mb-4 font-mono text-[10.5px] uppercase tracking-[0.25em] text-fg-dim">Career ladder</p>
                      <ol className="relative">
                        <span className="absolute bottom-3 left-[11px] top-3 w-px bg-gradient-to-b from-brand via-brand-2/60 to-line" aria-hidden="true" />
                        {resume.roles.map((r, i) => (
                          <li key={r.title} className="relative flex gap-4 pb-5 last:pb-0">
                            <span
                              className={cn(
                                'relative z-10 mt-0.5 flex h-6 w-6 shrink-0 items-center justify-center rounded-full border-2',
                                r.current ? 'border-brand bg-brand text-brand-fg shadow-[0_0_0_5px_color-mix(in_oklab,var(--brand)_20%,transparent)]' : 'border-line-strong bg-ink',
                              )}
                            >
                              {r.current ? (
                                <Sparkles className="h-3 w-3" aria-hidden="true" />
                              ) : (
                                <span className="font-mono text-[9px] font-bold text-fg-dim">{resume.roles.length - i}</span>
                              )}
                            </span>
                            <div className="min-w-0">
                              <p className={cn('text-sm font-bold', r.current ? 'text-fg' : 'text-fg/90')}>
                                {r.title}
                                {r.current && (
                                  <span className="ml-2 rounded-full bg-emerald-500/15 px-2 py-0.5 align-middle text-[10px] font-semibold text-emerald-600 dark:text-emerald-400">
                                    Current
                                  </span>
                                )}
                              </p>
                              <p className="mt-0.5 text-xs text-fg-muted">{r.period}</p>
                              {'note' in r && r.note && <p className="mt-0.5 font-mono text-[10.5px] text-fg-dim">({r.note})</p>}
                            </div>
                          </li>
                        ))}
                      </ol>
                    </div>

                    {/* contributions */}
                    <div>
                      <p className="mb-4 font-mono text-[10.5px] uppercase tracking-[0.25em] text-fg-dim">Selected contributions</p>
                      <ul className="space-y-3">
                        {resume.contributions.map((c, i) => {
                          const Icon = CONTRIBUTION_ICONS[i] ?? Layers
                          return (
                            <li key={c.slice(0, 24)} className="flex gap-3 text-[13.5px] leading-relaxed text-fg-muted">
                              <span className="mt-0.5 flex h-7 w-7 shrink-0 items-center justify-center rounded-lg border border-line bg-panel-solid text-brand">
                                <Icon className="h-3.5 w-3.5" aria-hidden="true" />
                              </span>
                              <span>{c}</span>
                            </li>
                          )
                        })}
                      </ul>
                    </div>
                  </div>

                  <div className="border-t border-dashed border-line-strong bg-ink-2/40 p-5 md:px-7">
                    <p className="mb-2 flex items-center gap-2 text-sm font-bold text-fg">
                      <GraduationCap className="h-4 w-4 text-brand" aria-hidden="true" /> Internship Contributions
                    </p>
                    {resume.internship.map((c) => (
                      <p key={c} className="text-[13.5px] leading-relaxed text-fg-muted">
                        {c}
                      </p>
                    ))}
                  </div>
                </div>
              </section>

              {/* ===== education ===== */}
              <section id="cv-education" className="scroll-mt-16">
                <SectionLabel index="03" icon={GraduationCap} title="Education" meta="degree" />
                <div className="relative flex flex-col gap-4 overflow-hidden rounded-2xl border border-line bg-panel p-5 sm:flex-row sm:items-center md:p-7">
                  <GraduationCap className="pointer-events-none absolute -right-6 -top-6 h-36 w-36 text-brand/[0.07]" aria-hidden="true" />
                  <span className="relative flex h-20 w-20 shrink-0 items-center justify-center rounded-full bg-white p-1 shadow-md ring-1 ring-line">
                    <img src="/astu-seal.webp" alt="Adama Science and Technology University seal" width={240} height={240} loading="lazy" className="h-full w-full object-contain" />
                  </span>
                  <div className="relative min-w-0">
                    <p className="text-lg font-bold text-fg">{resume.education.degree}</p>
                    <p className="mt-1 text-sm text-fg-muted">{resume.education.school}</p>
                    <p className="mt-2 flex flex-wrap items-center gap-x-4 gap-y-1 text-xs text-fg-dim">
                      <span className="inline-flex items-center gap-1.5">
                        <MapPin className="h-3.5 w-3.5" aria-hidden="true" />
                        {resume.education.location}
                      </span>
                      <span className="inline-flex items-center gap-1.5">
                        <CalendarDays className="h-3.5 w-3.5" aria-hidden="true" />
                        {resume.education.date}
                      </span>
                    </p>
                  </div>
                </div>
              </section>

              {/* ===== projects ===== */}
              <section id="cv-projects" className="scroll-mt-16">
                <SectionLabel index="04" icon={FolderGit2} title="Selected Projects" meta="production" />
                <div className="grid gap-4 md:grid-cols-2">
                  {resume.projects.map((p, i) => (
                    <ProjectCard key={p.name} project={p} index={i} />
                  ))}
                </div>
              </section>

              {/* ===== independent ===== */}
              <section id="cv-independent" className="scroll-mt-16">
                <SectionLabel index="05" icon={Lightbulb} title="Independent & Client Projects" meta="freelance" />
                <div className="grid gap-4 md:grid-cols-2">
                  {resume.independent.map((p, i) => (
                    <ProjectCard key={p.name} project={p} index={i} accent="amber" />
                  ))}
                </div>
              </section>

              {/* ===== skills ===== */}
              <section id="cv-skills" className="scroll-mt-16">
                <SectionLabel index="06" icon={Wrench} title="Technical Skills" meta="stack" />
                <div className="grid gap-3 sm:grid-cols-2">
                  {resume.skills.map((s) => (
                    <div key={s.label} className="rounded-2xl border border-line bg-panel p-4">
                      <p className="mb-3 flex items-center justify-between gap-2 text-sm font-bold text-fg">
                        {s.label}
                        <span className="font-mono text-[10px] font-normal text-fg-dim">{s.items.length}</span>
                      </p>
                      <div className="flex flex-wrap gap-1.5">
                        {s.items.map((t) => (
                          <span
                            key={t}
                            className="inline-flex items-center gap-1.5 rounded-lg border border-line bg-panel-solid px-2 py-1 text-[11.5px] font-medium text-fg"
                          >
                            <TechIcon name={t} className="h-3.5 w-3.5" />
                            {t}
                          </span>
                        ))}
                      </div>
                    </div>
                  ))}
                </div>
              </section>

              {/* ===== end ===== */}
              <footer className="flex flex-col items-center gap-4 rounded-2xl border border-dashed border-line-strong p-6 text-center">
                <p className="font-mono text-xs text-fg-dim">{'// EOF — thanks for reading'}</p>
                <div className="flex flex-wrap justify-center gap-2">
                  <a
                    href={LINKS.cv}
                    download="Abduselam_Ahmed_CV.pdf"
                    className="inline-flex h-10 items-center gap-2 rounded-full bg-brand px-4 text-sm font-semibold text-brand-fg"
                  >
                    <Download className="h-4 w-4" aria-hidden="true" /> Download PDF
                  </a>
                  <a
                    href={`mailto:${resume.email}`}
                    className="inline-flex h-10 items-center gap-2 rounded-full border border-line-strong px-4 text-sm font-semibold text-fg transition-colors hover:border-brand/50"
                  >
                    <Mail className="h-4 w-4" aria-hidden="true" /> Email me
                  </a>
                  <button
                    type="button"
                    onClick={() => scrollRef.current?.scrollTo({ top: 0, behavior: 'smooth' })}
                    className="inline-flex h-10 items-center gap-2 rounded-full border border-line-strong px-4 text-sm font-semibold text-fg transition-colors hover:border-brand/50"
                  >
                    <ArrowUp className="h-4 w-4" aria-hidden="true" /> Top
                  </button>
                </div>
              </footer>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}
