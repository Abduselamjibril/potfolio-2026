'use client'

import { useEffect, useMemo, useRef, useState } from 'react'
import { ArrowUpRight, Maximize2, TrendingUp, X, ZoomIn, ZoomOut } from 'lucide-react'
import { Reveal } from '@/components/fx/reveal'
import { Magnetic } from '@/components/fx/magnetic'
import { projects, type Project } from '@/lib/portfolio-data'
import { cn } from '@/lib/utils'
import { SectionHeading } from './section-heading'

type FilterKey = 'all' | 'backend' | 'fullstack' | 'mobile'

const filters: { key: FilterKey; label: string }[] = [
  { key: 'all', label: 'All' },
  { key: 'backend', label: 'Backend & APIs' },
  { key: 'fullstack', label: 'Full-Stack' },
  { key: 'mobile', label: 'Mobile' },
]

function matchesFilter(project: Project, filter: FilterKey): boolean {
  if (filter === 'all') return true
  const role = project.role.toLowerCase()
  const tags = project.tags.map((t) => t.toLowerCase())
  if (filter === 'backend') return role.includes('backend')
  if (filter === 'fullstack') return role.includes('full-stack') || role.includes('independent')
  if (filter === 'mobile') return role.includes('flutter') || tags.includes('flutter')
  return true
}

function Lightbox({ project, onClose }: { project: Project; onClose: () => void }) {
  const [zoom, setZoom] = useState(1)
  const ref = useRef<HTMLDivElement>(null)

  useEffect(() => {
    ref.current?.focus()
    const prev = document.body.style.overflow
    document.body.style.overflow = 'hidden'
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose()
      if (e.key === '+' || e.key === '=') setZoom((z) => Math.min(3, z + 0.5))
      if (e.key === '-') setZoom((z) => Math.max(1, z - 0.5))
    }
    document.addEventListener('keydown', onKey)
    return () => {
      document.body.style.overflow = prev
      document.removeEventListener('keydown', onKey)
    }
  }, [onClose])

  return (
    <div
      ref={ref}
      role="dialog"
      aria-modal="true"
      aria-label={`${project.title} image viewer`}
      tabIndex={-1}
      className="fixed inset-0 z-[250] flex flex-col bg-black/90 p-4 backdrop-blur-xl focus:outline-none md:p-8"
      style={{ animation: 'fade-in 0.3s ease both' }}
      onClick={onClose}
    >
      <div className="mb-4 flex items-center justify-between gap-4 text-white" onClick={(e) => e.stopPropagation()}>
        <h2 className="truncate text-base font-semibold md:text-lg">{project.title}</h2>
        <button
          type="button"
          className="inline-flex h-10 w-10 items-center justify-center rounded-full bg-white/10 transition-all hover:rotate-90 hover:bg-white/20"
          aria-label="Close image viewer"
          onClick={onClose}
        >
          <X className="h-4 w-4" aria-hidden="true" />
        </button>
      </div>
      <div className="flex min-h-0 flex-1 items-center justify-center overflow-auto" onClick={(e) => e.stopPropagation()}>
        <img
          src={project.image}
          alt={`${project.title} enlarged preview`}
          className="max-h-[78vh] max-w-[95vw] rounded-xl object-contain transition-transform duration-300"
          style={{ transform: `scale(${zoom})`, animation: 'modal-in 0.5s cubic-bezier(0.16,1,0.3,1) both' }}
        />
      </div>
      <div className="mt-4 flex items-center justify-center gap-2 text-white" onClick={(e) => e.stopPropagation()}>
        <button type="button" aria-label="Zoom out" disabled={zoom <= 1} onClick={() => setZoom((z) => Math.max(1, z - 0.5))} className="inline-flex h-10 w-10 items-center justify-center rounded-full bg-white/10 hover:bg-white/20 disabled:opacity-40">
          <ZoomOut className="h-4 w-4" aria-hidden="true" />
        </button>
        <button type="button" aria-label="Reset zoom" onClick={() => setZoom(1)} className="min-w-16 rounded-full bg-white/10 px-3 py-2 font-mono text-xs hover:bg-white/20">
          {Math.round(zoom * 100)}%
        </button>
        <button type="button" aria-label="Zoom in" disabled={zoom >= 3} onClick={() => setZoom((z) => Math.min(3, z + 0.5))} className="inline-flex h-10 w-10 items-center justify-center rounded-full bg-white/10 hover:bg-white/20 disabled:opacity-40">
          <ZoomIn className="h-4 w-4" aria-hidden="true" />
        </button>
      </div>
    </div>
  )
}

function ProjectCard({ project, index, onOpen }: { project: Project; index: number; onOpen: () => void }) {
  const [failed, setFailed] = useState(false)
  const [name, kind] = project.title.split(' - ')

  return (
    <Reveal delay={(index % 3) * 100} className="h-full">
      <article className="spot group flex h-full flex-col overflow-hidden rounded-[1.75rem] border border-line bg-panel transition-all duration-500 hover:-translate-y-1.5 hover:shadow-[0_18px_36px_-22px_var(--glow)]">
        <div className="relative m-2 aspect-[16/11] overflow-hidden rounded-[1.35rem] bg-ink-2">
          {project.image && !failed ? (
            <button type="button" onClick={onOpen} aria-label={`Open ${project.title} preview`} className="relative block h-full w-full cursor-zoom-in">
              {/* blurred fill so full mockups fit without cropping */}
              <img src={project.image.replace(/\.webp$/, '-bg.webp')} alt="" aria-hidden="true" loading="lazy" decoding="async" className="absolute inset-0 h-full w-full object-cover opacity-70" />
              <img
                src={project.image}
                alt={`${project.title} preview`}
                loading="lazy"
                decoding="async"
                onError={() => setFailed(true)}
                className="relative h-full w-full object-contain transition-transform duration-[900ms] ease-[cubic-bezier(0.2,0.8,0.2,1)] group-hover:scale-[1.06]"
              />
            </button>
          ) : (
            <div className="flex h-full items-center justify-center bg-gradient-to-br from-brand/20 to-brand-2/10">
              <span className="font-display text-5xl font-black text-brand/40">{project.id.slice(0, 3).toUpperCase()}</span>
            </div>
          )}
          <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-black/40 via-transparent to-transparent opacity-0 transition-opacity duration-500 group-hover:opacity-100" />
          <div className="pointer-events-none absolute left-3 top-3 flex gap-1.5">
            {project.category && (
              <span className="rounded-full bg-brand px-3 py-1 text-[11px] font-semibold text-brand-fg shadow">{project.category}</span>
            )}
            {project.status && (
              <span className={cn('rounded-full px-3 py-1 text-[11px] font-semibold shadow', project.statusTone === 'amber' ? 'bg-amber-400/90 text-amber-950' : 'bg-white/80 text-neutral-800')}>
                {project.status}
              </span>
            )}
          </div>
          <span className="pointer-events-none absolute right-3 top-3 flex h-9 w-9 translate-y-2 items-center justify-center rounded-full bg-white/90 text-neutral-900 opacity-0 transition-all duration-500 group-hover:translate-y-0 group-hover:opacity-100">
            <Maximize2 className="h-4 w-4" aria-hidden="true" />
          </span>
        </div>

        <div className="flex flex-1 flex-col p-5 pt-3 md:p-6 md:pt-4">
          <p className="font-mono text-[11px] uppercase tracking-wider text-fg-dim">
            {project.role} · {project.context}
          </p>
          <h3 className="mt-2 text-xl font-bold leading-tight text-fg">
            {name}
            {kind && <span className="mt-0.5 block text-sm font-medium text-fg-muted">{kind}</span>}
          </h3>
          <p className="mt-3 text-sm leading-relaxed text-fg-muted">{project.description}</p>
          {project.highlights[0] && (
            <p className="mt-3 border-l-2 border-brand/50 pl-3 text-[13px] leading-relaxed text-fg-muted">{project.highlights[0]}</p>
          )}

          {project.metrics && (
            <div className="mt-4 flex flex-wrap gap-1.5">
              {project.metrics.map((m) => (
                <span key={m} className="inline-flex items-center gap-1.5 rounded-full bg-emerald-500/10 px-2.5 py-1 text-[11px] font-semibold text-emerald-600 dark:text-emerald-400">
                  <TrendingUp className="h-3 w-3" aria-hidden="true" /> {m}
                </span>
              ))}
            </div>
          )}

          <div className="mt-auto flex items-end justify-between gap-3 pt-5">
            <div className="flex flex-wrap gap-1.5">
              {project.tags.slice(0, 4).map((t) => (
                <span key={t} className="rounded-md border border-line px-2 py-0.5 font-mono text-[10.5px] text-fg-muted">
                  {t}
                </span>
              ))}
              {project.tags.length > 4 && <span className="px-1 font-mono text-[10.5px] text-fg-dim">+{project.tags.length - 4}</span>}
            </div>
            {project.link ? (
              <Magnetic strength={0.5}>
                <a
                  href={project.link}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label={project.linkLabel ?? `Open ${name}`}
                  className="flex h-11 w-11 shrink-0 items-center justify-center rounded-full border border-line-strong text-fg transition-all duration-300 hover:rotate-45 hover:border-brand hover:bg-brand hover:text-brand-fg"
                >
                  <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
                </a>
              </Magnetic>
            ) : null}
          </div>
        </div>
      </article>
    </Reveal>
  )
}

export function ProjectsSection() {
  const [filter, setFilter] = useState<FilterKey>('all')
  const [open, setOpen] = useState<Project | null>(null)
  const visible = useMemo(() => projects.filter((p) => matchesFilter(p, filter)), [filter])

  return (
    <section id="projects" className="relative px-5 py-28 md:px-8 md:py-36">
      <div className="mx-auto max-w-7xl">
        <SectionHeading
          index="03"
          eyebrow="Featured projects"
          title={
            <>
              Selected <em>work.</em>
            </>
          }
          description="Production platforms, admin systems and apps, from media streaming to real estate and hospitality."
          aside={
            <div className="flex flex-wrap gap-1 rounded-full border border-line bg-panel p-1" role="tablist" aria-label="Filter projects">
              {filters.map((f) => (
                <button
                  key={f.key}
                  type="button"
                  role="tab"
                  aria-selected={filter === f.key}
                  onClick={() => setFilter(f.key)}
                  className={cn(
                    'rounded-full px-4 py-2 text-xs font-medium transition-all duration-300',
                    filter === f.key ? 'bg-fg text-ink shadow' : 'text-fg-muted hover:text-fg',
                  )}
                >
                  {f.label}
                  <span className="ml-1.5 opacity-50">{projects.filter((p) => matchesFilter(p, f.key)).length}</span>
                </button>
              ))}
            </div>
          }
        />

        <div key={filter} className="grid gap-5 md:grid-cols-2 lg:grid-cols-3">
          {visible.map((p, i) => (
            <ProjectCard key={p.id} project={p} index={i} onOpen={() => setOpen(p)} />
          ))}
        </div>
      </div>
      {open && <Lightbox project={open} onClose={() => setOpen(null)} />}
    </section>
  )
}
