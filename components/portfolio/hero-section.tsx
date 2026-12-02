'use client'

import { ArrowRight, Download, Github, Linkedin, Terminal } from 'lucide-react'

const coreStack = ['NestJS', 'TypeScript', 'PostgreSQL', 'Laravel', 'React', 'Flutter', 'Docker']

const highlights = [
  { value: '3+ Years', label: 'Production Engineering' },
  { value: '10K+', label: 'App Downloads Shipped' },
  { value: 'End-to-End', label: 'API, Web & Mobile' },
  { value: 'Addis Ababa', label: 'On-site & Remote' },
]

export function HeroSection() {
  return (
    <section
      className="relative min-h-[88vh] flex flex-col items-center justify-center px-6 md:px-8 overflow-hidden pt-28 pb-16"
      id="hero"
    >
      {/* Subtle architectural grid & ambient glow */}
      <div
        className="pointer-events-none absolute inset-0 bg-grid-pattern [mask-image:radial-gradient(ellipse_at_center,black_35%,transparent_75%)]"
        aria-hidden="true"
      />
      <div
        className="pointer-events-none absolute top-1/4 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[360px] bg-teal-500/10 rounded-full blur-[130px]"
        aria-hidden="true"
      />

      <div className="relative z-10 w-full max-w-4xl mx-auto text-center">
        <div className="inline-flex items-center gap-2.5 px-4 py-1.5 rounded-full bg-white/[0.04] border border-white/[0.08] text-xs md:text-sm font-medium text-slate-300 mb-8 backdrop-blur-sm">
          <span className="relative flex h-2 w-2" aria-hidden="true">
            <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-teal-400 opacity-75" />
            <span className="relative inline-flex rounded-full h-2 w-2 bg-teal-400" />
          </span>
          <span>Available for Freelance &amp; Full-Time Roles</span>
        </div>

        <h1 className="font-display text-4xl sm:text-6xl md:text-7xl font-extrabold tracking-tight text-slate-50 mb-6 leading-[1.08]">
          Abduselam Jibril{' '}
          <span className="text-gradient">Ahmed</span>
        </h1>

        <p className="font-display text-lg sm:text-xl md:text-2xl text-slate-300 font-medium mb-5">
          Backend-Focused Software Engineer | Full-Stack &amp; Flutter Developer
        </p>

        <p className="text-base md:text-lg text-slate-400 max-w-2xl mx-auto mb-9 leading-relaxed">
          Designing resilient APIs, payment &amp; media pipelines, and production web &amp; mobile applications from architecture through deployment.
        </p>

        {/* Core stack pills */}
        <div className="flex flex-wrap items-center justify-center gap-2 mb-10">
          <span className="inline-flex items-center gap-1.5 px-2.5 py-1 text-xs font-mono text-teal-400">
            <Terminal className="h-3.5 w-3.5" aria-hidden="true" />
            <span>stack:</span>
          </span>
          {coreStack.map((tech) => (
            <span
              key={tech}
              className="px-3 py-1 rounded-lg bg-white/[0.04] border border-white/[0.08] text-xs font-mono text-slate-300"
            >
              {tech}
            </span>
          ))}
        </div>

        {/* CTAs */}
        <div className="flex flex-wrap justify-center gap-4">
          <a
            href="#projects"
            className="inline-flex items-center gap-2 px-7 py-3.5 rounded-xl bg-teal-500 hover:bg-teal-400 text-[#090D16] font-semibold text-sm md:text-base transition-all duration-200 shadow-lg shadow-teal-500/20 hover:-translate-y-0.5"
          >
            <span>Explore Projects</span>
            <ArrowRight className="h-4 w-4" aria-hidden="true" />
          </a>
          <a
            href="/Abduselam_Ahmed_CV.pdf"
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 px-7 py-3.5 rounded-xl bg-white/[0.04] hover:bg-white/[0.08] border border-white/[0.1] text-slate-100 font-semibold text-sm md:text-base transition-all duration-200 hover:-translate-y-0.5"
          >
            <Download className="h-4 w-4 text-teal-400" aria-hidden="true" />
            <span>Download CV</span>
          </a>
        </div>

        {/* Social links */}
        <div className="flex justify-center gap-6 mt-10">
          <a
            href="https://linkedin.com/in/abduselam-jibril-641698371"
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 text-sm text-slate-400 hover:text-teal-300 transition-colors"
          >
            <Linkedin className="h-4 w-4" aria-hidden="true" />
            <span>LinkedIn</span>
          </a>
          <a
            href="https://github.com/Abduselamjibril"
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 text-sm text-slate-400 hover:text-teal-300 transition-colors"
          >
            <Github className="h-4 w-4" aria-hidden="true" />
            <span>GitHub</span>
          </a>
        </div>

        {/* Key metrics bar */}
        <div className="mt-16 grid grid-cols-2 md:grid-cols-4 gap-4 p-5 rounded-2xl bg-white/[0.02] border border-white/[0.06] backdrop-blur-sm">
          {highlights.map((item) => (
            <div key={item.label} className="text-center px-2 py-1">
              <div className="font-display text-lg md:text-xl font-bold text-slate-100">
                {item.value}
              </div>
              <div className="text-xs text-slate-400 mt-0.5">{item.label}</div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
