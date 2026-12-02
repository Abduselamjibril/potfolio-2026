'use client'

import { useEffect, useMemo, useRef, useState } from 'react'
import { ArrowUpRight, TrendingUp, X, ZoomIn, ZoomOut } from 'lucide-react'
import { projects, type Project } from '@/lib/portfolio-data'

type FilterKey = 'all' | 'backend' | 'fullstack' | 'mobile'

const filters: { key: FilterKey; label: string }[] = [
  { key: 'all', label: 'All Projects' },
  { key: 'backend', label: 'Backend & APIs' },
  { key: 'fullstack', label: 'Full-Stack' },
  { key: 'mobile', label: 'Mobile & Flutter' },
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

function ProjectCard({ project }: { project: Project }) {
  const [imageFailed, setImageFailed] = useState(false)
  const [imageOpen, setImageOpen] = useState(false)
  const [zoom, setZoom] = useState(1)
  const viewerRef = useRef<HTMLDivElement>(null)
  const initials = project.id.toUpperCase().slice(0, 3)

  useEffect(() => {
    if (!imageOpen) return

    viewerRef.current?.focus()
    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') setImageOpen(false)
    }
    document.addEventListener('keydown', handleKeyDown)
    return () => document.removeEventListener('keydown', handleKeyDown)
  }, [imageOpen])

  return (
    <article className="group relative rounded-2xl bg-[#111827]/75 border border-white/[0.08] hover:border-teal-500/35 transition-all duration-300 hover:shadow-[0_12px_40px_-15px_rgba(20,184,166,0.2)] flex flex-col overflow-hidden">
      {project.image && !imageFailed ? (
        <div className="relative aspect-[16/10] bg-gradient-to-br from-[#0B1120] to-[#131C2E] border-b border-white/[0.06] p-3">
          <button
            type="button"
            className="relative h-full w-full cursor-zoom-in rounded-xl overflow-hidden focus-visible:outline focus-visible:outline-2 focus-visible:outline-teal-400"
            aria-label={`Open and zoom ${project.title} image`}
            onClick={() => {
              setZoom(1)
              setImageOpen(true)
            }}
          >
            <img
              className="w-full h-full object-contain transition-transform duration-300 group-hover:scale-[1.02]"
              alt={`${project.title} project preview`}
              src={project.image}
              loading="lazy"
              onError={() => setImageFailed(true)}
            />
            <span className="absolute bottom-2 right-2 inline-flex items-center gap-1 px-2.5 py-1 rounded-lg bg-[#090D16]/80 border border-white/10 text-[11px] font-medium text-slate-300 opacity-0 group-hover:opacity-100 transition-opacity backdrop-blur-sm">
              <ZoomIn className="h-3.5 w-3.5 text-teal-400" aria-hidden="true" />
              <span>Preview</span>
            </span>
          </button>
        </div>
      ) : (
        <div
          role="img"
          aria-label={`${project.title} image placeholder`}
          className="aspect-[16/10] bg-gradient-to-br from-[#0B1120] via-[#111827] to-teal-950/50 border-b border-white/[0.06] flex items-center justify-center"
        >
          <span className="font-mono text-4xl font-bold tracking-widest text-teal-400/40" aria-hidden="true">
            {initials}
          </span>
        </div>
      )}

      {imageOpen && project.image && !imageFailed && (
        <div
          ref={viewerRef}
          role="dialog"
          aria-modal="true"
          aria-label={`${project.title} image viewer`}
          tabIndex={-1}
          className="fixed inset-0 z-[100] bg-black/90 backdrop-blur-md flex flex-col p-4 md:p-8 focus:outline-none"
          onClick={() => setImageOpen(false)}
        >
          <div
            className="flex items-center justify-between gap-4 text-slate-100 mb-4"
            onClick={(event) => event.stopPropagation()}
          >
            <h2 className="font-display text-base md:text-lg font-semibold truncate">{project.title}</h2>
            <button
              type="button"
              className="inline-flex items-center gap-1.5 rounded-xl bg-white/10 px-3.5 py-2 text-sm font-medium hover:bg-white/20 transition-colors"
              aria-label="Close image viewer"
              onClick={() => setImageOpen(false)}
            >
              <span>Close</span>
              <X className="h-4 w-4" aria-hidden="true" />
            </button>
          </div>
          <div
            className="min-h-0 flex-1 overflow-auto flex items-center justify-center"
            onClick={(event) => event.stopPropagation()}
          >
            <img
              src={project.image}
              alt={`${project.title} enlarged project image`}
              className="max-h-[75vh] max-w-[95vw] object-contain transition-transform duration-200 rounded-lg"
              style={{ transform: `scale(${zoom})` }}
            />
          </div>
          <div
            className="flex items-center justify-center gap-2 text-slate-100 mt-4"
            onClick={(event) => event.stopPropagation()}
          >
            <button
              type="button"
              className="inline-flex h-10 w-10 items-center justify-center rounded-xl bg-white/10 hover:bg-white/20 disabled:opacity-40 transition-colors"
              aria-label="Zoom out"
              disabled={zoom <= 1}
              onClick={() => setZoom((value) => Math.max(1, value - 0.5))}
            >
              <ZoomOut className="h-4 w-4" aria-hidden="true" />
            </button>
            <button
              type="button"
              className="min-w-16 rounded-xl bg-white/10 px-3 py-2 font-mono text-xs hover:bg-white/20 transition-colors"
              aria-label="Reset zoom"
              onClick={() => setZoom(1)}
            >
              {Math.round(zoom * 100)}%
            </button>
            <button
              type="button"
              className="inline-flex h-10 w-10 items-center justify-center rounded-xl bg-white/10 hover:bg-white/20 disabled:opacity-40 transition-colors"
              aria-label="Zoom in"
              disabled={zoom >= 3}
              onClick={() => setZoom((value) => Math.min(3, value + 0.5))}
            >
              <ZoomIn className="h-4 w-4" aria-hidden="true" />
            </button>
          </div>
        </div>
      )}

      <div className="p-6 flex-1 flex flex-col">
        <div className="flex flex-wrap items-center justify-between gap-2 mb-3">
          <span className="text-xs font-medium text-teal-400">
            {project.role}
          </span>
          {project.status && (
            <span
              className={`px-2.5 py-0.5 rounded-full text-[11px] font-mono font-medium ${
                project.statusTone === 'amber'
                  ? 'bg-amber-500/10 text-amber-300 border border-amber-500/20'
                  : 'bg-slate-500/15 text-slate-300 border border-white/10'
              }`}
            >
              {project.status}
            </span>
          )}
        </div>

        <h3 className="font-display text-lg md:text-xl font-bold text-slate-100 mb-2 group-hover:text-teal-300 transition-colors">
          {project.title}
        </h3>

        <p className="text-slate-400 text-sm mb-4 leading-relaxed">
          {project.description}
        </p>

        <ul className="space-y-1.5 mb-5">
          {project.highlights.map((highlight) => (
            <li key={highlight} className="text-slate-400 text-xs md:text-sm leading-relaxed flex gap-2">
              <span className="text-teal-400 shrink-0" aria-hidden="true">—</span>
              <span>{highlight}</span>
            </li>
          ))}
        </ul>

        <div className="mt-auto space-y-4">
          {project.metrics && (
            <div className="flex flex-wrap gap-2">
              {project.metrics.map((metric) => (
                <span
                  key={metric}
                  className="inline-flex items-center gap-1.5 rounded-lg bg-teal-500/10 border border-teal-500/20 px-2.5 py-1 text-xs font-medium text-teal-300"
                >
                  <TrendingUp className="h-3.5 w-3.5 text-teal-400" aria-hidden="true" />
                  <span>{metric}</span>
                </span>
              ))}
            </div>
          )}

          <div className="flex flex-wrap gap-1.5 pt-3 border-t border-white/[0.06]">
            {project.tags.map((tag) => (
              <span
                key={tag}
                className="px-2.5 py-1 text-[11px] font-mono bg-white/[0.04] border border-white/[0.07] text-slate-300 rounded-md"
              >
                {tag}
              </span>
            ))}
          </div>

          {project.link && (
            <a
              href={project.link}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1.5 text-teal-400 hover:text-teal-300 text-sm font-semibold transition-colors pt-1"
            >
              <span>{project.linkLabel ?? 'View project'}</span>
              <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
            </a>
          )}
        </div>
      </div>
    </article>
  )
}

export function ProjectsSection() {
  const [activeFilter, setActiveFilter] = useState<FilterKey>('all')

  const featuredProjects = useMemo(
    () => projects.filter((p) => p.type !== 'additional' && matchesFilter(p, activeFilter)),
    [activeFilter]
  )
  const additionalProjects = useMemo(
    () => projects.filter((p) => p.type === 'additional' && matchesFilter(p, activeFilter)),
    [activeFilter]
  )

  return (
    <section className="py-24 px-6 md:px-8 border-t border-white/[0.05] scroll-mt-20" id="projects">
      <div className="max-w-7xl mx-auto">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-12">
          <div>
            <p className="font-mono text-xs uppercase tracking-[0.2em] text-teal-400 mb-3">
              03 / Projects
            </p>
            <h2 className="font-display text-3xl md:text-4xl font-bold text-slate-50 tracking-tight">
              Selected Work
            </h2>
            <p className="text-slate-400 mt-3 max-w-2xl">
              Production backend, full-stack, and mobile systems across media, real estate, building management, and hospitality.
            </p>
          </div>

          <div
            className="inline-flex flex-wrap gap-1.5 p-1.5 rounded-xl bg-[#111827]/80 border border-white/[0.07]"
            role="tablist"
            aria-label="Filter projects by category"
          >
            {filters.map((filter) => {
              const isActive = activeFilter === filter.key
              return (
                <button
                  key={filter.key}
                  type="button"
                  role="tab"
                  aria-selected={isActive}
                  onClick={() => setActiveFilter(filter.key)}
                  className={`px-3.5 py-1.5 rounded-lg text-xs font-medium transition-all ${
                    isActive
                      ? 'bg-teal-500 text-[#090D16] font-semibold shadow-sm'
                      : 'text-slate-400 hover:text-slate-200 hover:bg-white/[0.04]'
                  }`}
                >
                  {filter.label}
                </button>
              )
            })}
          </div>
        </div>

        {featuredProjects.length > 0 && (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {featuredProjects.map((project) => (
              <ProjectCard key={project.id} project={project} />
            ))}
          </div>
        )}

        {additionalProjects.length > 0 && (
          <div className="mt-16">
            <h3 className="font-display text-xl md:text-2xl font-bold text-slate-200 mb-6">
              Additional Projects
            </h3>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              {additionalProjects.map((project) => (
                <ProjectCard key={project.id} project={project} />
              ))}
            </div>
          </div>
        )}
      </div>
    </section>
  )
}
