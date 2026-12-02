'use client'

import { useState } from 'react'
import { ArrowUpRight, Check, Copy, Github, Linkedin, Mail, Phone } from 'lucide-react'

const EMAIL = 'Abduselamjibril78@gmail.com'

export function FooterSection() {
  const [copied, setCopied] = useState(false)

  const handleCopyEmail = async () => {
    try {
      await navigator.clipboard.writeText(EMAIL)
      setCopied(true)
      setTimeout(() => setCopied(false), 2000)
    } catch {
      // Fallback: open mail client if clipboard is unavailable
      window.location.href = `mailto:${EMAIL}`
    }
  }

  return (
    <footer
      className="py-24 px-6 md:px-8 bg-[#0D1320]/60 border-t border-white/[0.06] scroll-mt-20"
      id="contact"
    >
      <div className="max-w-5xl mx-auto">
        <div className="text-center mb-12">
          <p className="font-mono text-xs uppercase tracking-[0.2em] text-teal-400 mb-3">
            06 / Contact
          </p>
          <h2 className="font-display text-3xl md:text-4xl font-bold text-slate-50 tracking-tight mb-4">
            Let&apos;s build something reliable.
          </h2>
          <p className="text-slate-400 max-w-xl mx-auto">
            Open to backend, full-stack, and Flutter opportunities, as well as consulting on production architectures.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mb-12">
          <div className="rounded-2xl bg-[#111827]/75 border border-white/[0.08] hover:border-teal-500/30 p-5 transition-all flex items-center justify-between gap-3">
            <a
              href={`mailto:${EMAIL}`}
              className="flex items-center gap-3.5 min-w-0 group"
            >
              <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-teal-500/10 border border-teal-500/20 text-teal-400">
                <Mail className="h-5 w-5" aria-hidden="true" />
              </div>
              <div className="min-w-0">
                <p className="text-xs font-mono text-slate-400">Email</p>
                <p className="text-sm font-semibold text-slate-100 truncate group-hover:text-teal-300 transition-colors">
                  {EMAIL}
                </p>
              </div>
            </a>
            <button
              type="button"
              onClick={handleCopyEmail}
              aria-label="Copy email address"
              className="shrink-0 inline-flex h-9 w-9 items-center justify-center rounded-lg bg-white/[0.04] hover:bg-white/[0.08] border border-white/[0.08] text-slate-300 hover:text-teal-300 transition-colors"
            >
              {copied ? <Check className="h-4 w-4 text-teal-400" aria-hidden="true" /> : <Copy className="h-4 w-4" aria-hidden="true" />}
            </button>
          </div>

          <a
            href="tel:+251946693599"
            className="rounded-2xl bg-[#111827]/75 border border-white/[0.08] hover:border-teal-500/30 p-5 transition-all flex items-center justify-between gap-3 group"
          >
            <div className="flex items-center gap-3.5 min-w-0">
              <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-teal-500/10 border border-teal-500/20 text-teal-400">
                <Phone className="h-5 w-5" aria-hidden="true" />
              </div>
              <div className="min-w-0">
                <p className="text-xs font-mono text-slate-400">Phone</p>
                <p className="text-sm font-semibold text-slate-100 group-hover:text-teal-300 transition-colors">
                  +251 946 693 599
                </p>
              </div>
            </div>
            <ArrowUpRight className="h-4 w-4 text-slate-500 group-hover:text-teal-400 transition-colors shrink-0" aria-hidden="true" />
          </a>

          <a
            href="https://linkedin.com/in/abduselam-jibril-641698371"
            target="_blank"
            rel="noopener noreferrer"
            className="rounded-2xl bg-[#111827]/75 border border-white/[0.08] hover:border-teal-500/30 p-5 transition-all flex items-center justify-between gap-3 group"
          >
            <div className="flex items-center gap-3.5 min-w-0">
              <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-teal-500/10 border border-teal-500/20 text-teal-400">
                <Linkedin className="h-5 w-5" aria-hidden="true" />
              </div>
              <div className="min-w-0">
                <p className="text-xs font-mono text-slate-400">LinkedIn</p>
                <p className="text-sm font-semibold text-slate-100 group-hover:text-teal-300 transition-colors">
                  abduselam-jibril
                </p>
              </div>
            </div>
            <ArrowUpRight className="h-4 w-4 text-slate-500 group-hover:text-teal-400 transition-colors shrink-0" aria-hidden="true" />
          </a>
        </div>

        <div className="flex flex-wrap justify-center gap-4">
          <a
            href="https://github.com/Abduselamjibril"
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 px-6 py-3 rounded-xl bg-teal-500 hover:bg-teal-400 text-[#090D16] font-semibold text-sm transition-all duration-200 shadow-lg shadow-teal-500/20"
          >
            <Github className="h-4 w-4" aria-hidden="true" />
            <span>Visit GitHub</span>
          </a>
          <a
            href="https://linkedin.com/in/abduselam-jibril-641698371"
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 px-6 py-3 rounded-xl bg-white/[0.04] hover:bg-white/[0.08] border border-white/[0.1] text-slate-100 font-semibold text-sm transition-all duration-200"
          >
            <Linkedin className="h-4 w-4 text-teal-400" aria-hidden="true" />
            <span>View LinkedIn</span>
          </a>
        </div>

        <div className="mt-16 pt-8 border-t border-white/[0.06] flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-slate-500">
          <p>© {new Date().getFullYear()} Abduselam Jibril Ahmed. All rights reserved.</p>
          <p className="font-mono">Built with Next.js, React &amp; Tailwind CSS</p>
        </div>
      </div>
    </footer>
  )
}
