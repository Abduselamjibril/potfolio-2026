'use client'

import { useEffect, useRef, useState } from 'react'
import { projects, type Project } from '@/lib/portfolio-data'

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
    <article className="group relative bg-surface-container rounded-2xl overflow-hidden border border-outline-variant/10 hover:border-primary/30 transition-all duration-300 hover:shadow-[0_0_25px_rgba(20,184,166,0.18)] flex flex-col">
      {project.image && !imageFailed ? (
        <div className="h-64 md:h-72 bg-slate-950/70 p-3">
          <button
            type="button"
            className="h-full w-full cursor-zoom-in rounded-lg focus-visible:outline focus-visible:outline-2 focus-visible:outline-primary"
            aria-label={`Open and zoom ${project.title} image`}
            onClick={() => { setZoom(1); setImageOpen(true) }}
          >
            <img
              className="w-full h-full object-contain"
              alt={`${project.title} project preview`}
              src={project.image}
              loading="lazy"
              onError={() => setImageFailed(true)}
            />
          </button>
        </div>
      ) : (
        <div role="img" aria-label={`${project.title} image placeholder`} className="h-64 md:h-72 bg-gradient-to-br from-slate-900 via-slate-800 to-teal-950 flex items-center justify-center">
          <span className="text-5xl font-bold tracking-widest text-primary/60" aria-hidden="true">{initials}</span>
        </div>
      )}

      {imageOpen && project.image && !imageFailed && (
        <div
          ref={viewerRef}
          role="dialog"
          aria-modal="true"
          aria-label={`${project.title} image viewer`}
          tabIndex={-1}
          className="fixed inset-0 z-[100] bg-black/90 backdrop-blur-sm flex flex-col p-4 md:p-8 focus:outline-none"
          onClick={() => setImageOpen(false)}
        >
          <div className="flex items-center justify-between gap-4 text-white mb-4" onClick={(event) => event.stopPropagation()}>
            <h2 className="text-base md:text-lg font-semibold truncate">{project.title}</h2>
            <button type="button" className="rounded-lg bg-white/10 px-3 py-2 hover:bg-white/20" aria-label="Close image viewer" onClick={() => setImageOpen(false)}>
              Close <span aria-hidden="true">×</span>
            </button>
          </div>
          <div className="min-h-0 flex-1 overflow-auto flex items-center justify-center" onClick={(event) => event.stopPropagation()}>
            <img
              src={project.image}
              alt={`${project.title} enlarged project image`}
              className="max-h-[75vh] max-w-[95vw] object-contain transition-transform duration-200"
              style={{ transform: `scale(${zoom})` }}
            />
          </div>
          <div className="flex items-center justify-center gap-3 text-white mt-4" onClick={(event) => event.stopPropagation()}>
            <button type="button" className="h-10 w-10 rounded-lg bg-white/10 text-xl hover:bg-white/20 disabled:opacity-40" aria-label="Zoom out" disabled={zoom <= 1} onClick={() => setZoom((value) => Math.max(1, value - 0.5))}>−</button>
            <button type="button" className="min-w-16 rounded-lg bg-white/10 px-3 py-2 text-sm hover:bg-white/20" aria-label="Reset zoom" onClick={() => setZoom(1)}>{Math.round(zoom * 100)}%</button>
            <button type="button" className="h-10 w-10 rounded-lg bg-white/10 text-xl hover:bg-white/20 disabled:opacity-40" aria-label="Zoom in" disabled={zoom >= 3} onClick={() => setZoom((value) => Math.min(3, value + 0.5))}>+</button>
          </div>
        </div>
      )}

      <div className="p-7 flex-1 flex flex-col">
        <div className="flex flex-wrap gap-2 mb-4">
          {project.tags.map((tag) => (
            <span key={tag} className="px-2 py-1 text-[10px] font-label font-bold uppercase tracking-wider bg-primary/10 text-primary rounded">
              {tag}
            </span>
          ))}
        </div>

        <h3 className="text-xl font-bold text-on-surface mb-2">{project.title}</h3>
        {project.status && (
          <span className={`self-start mb-3 px-2.5 py-1 rounded-full text-xs font-semibold ${project.statusTone === 'amber' ? 'bg-amber-500/10 text-amber-300' : 'bg-slate-500/20 text-slate-300'}`}>
            {project.status}
          </span>
        )}
        <p className="text-on-surface-variant text-sm mb-3 leading-relaxed">{project.description}</p>
        <p className="text-xs text-on-surface-variant/80 mb-4">{project.role} <span aria-hidden="true">·</span> {project.context}</p>

        <ul className="space-y-2 mb-5">
          {project.highlights.map((highlight) => (
            <li key={highlight} className="text-on-surface-variant text-sm leading-relaxed flex gap-2">
              <span className="text-primary shrink-0" aria-hidden="true">•</span>
              <span>{highlight}</span>
            </li>
          ))}
        </ul>

        {project.metrics && (
          <div className="flex flex-wrap gap-2 mt-auto mb-4">
            {project.metrics.map((metric) => (
              <span key={metric} className="rounded-lg bg-primary/10 px-2.5 py-1.5 text-xs font-semibold text-primary">{metric}</span>
            ))}
          </div>
        )}

        {project.link && (
          <a href={project.link} target="_blank" rel="noopener noreferrer" className="text-primary hover:underline text-sm font-bold flex items-center gap-1">
            {project.linkLabel ?? 'View project'} <span aria-hidden="true">↗</span>
          </a>
        )}
      </div>
    </article>
  )
}

export function ProjectsSection() {
  const featuredProjects = projects.filter((project) => project.type !== 'additional')
  const additionalProjects = projects.filter((project) => project.type === 'additional')

  return (
    <section className="py-24 px-8 bg-surface-container-low" id="projects">
      <div className="max-w-7xl mx-auto">
        <div className="mb-12">
          <h2 className="text-4xl font-bold text-on-surface mb-4" style={{ fontFamily: 'Manrope, sans-serif' }}>
            <span className="text-primary">03.</span> Selected Projects
          </h2>
          <p className="text-on-surface-variant max-w-3xl">Backend-focused and full-stack products across media, real estate, building management, and hospitality.</p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {featuredProjects.map((project) => <ProjectCard key={project.id} project={project} />)}
        </div>

        {additionalProjects.length > 0 && (
          <div className="mt-20">
            <h3 className="text-2xl font-bold text-on-surface mb-8">Additional Projects</h3>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
              {additionalProjects.map((project) => <ProjectCard key={project.id} project={project} />)}
            </div>
          </div>
        )}
      </div>
    </section>
  )
}
