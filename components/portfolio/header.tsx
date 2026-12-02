'use client'

import { useEffect, useState } from 'react'
import { Download, Menu, X } from 'lucide-react'

const navigation = [
  ['About', '#about'],
  ['Experience', '#experience'],
  ['Projects', '#projects'],
  ['Education', '#education'],
  ['Skills', '#skills'],
  ['Contact', '#contact'],
] as const

export function Header() {
  const [menuOpen, setMenuOpen] = useState(false)
  const [scrolled, setScrolled] = useState(false)

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 16)
    onScroll()
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  return (
    <header
      className={`fixed top-0 inset-x-0 z-50 transition-all duration-300 ${
        scrolled
          ? 'bg-[#090D16]/85 backdrop-blur-xl border-b border-white/[0.08] shadow-lg shadow-black/20'
          : 'bg-[#090D16]/40 backdrop-blur-md border-b border-transparent'
      }`}
    >
      <nav
        className="max-w-7xl mx-auto px-6 md:px-8 flex justify-between items-center h-16 md:h-20"
        aria-label="Main navigation"
      >
        <a
          href="#hero"
          className="flex items-center gap-3 group"
          onClick={() => setMenuOpen(false)}
        >
          <span className="flex h-9 w-9 items-center justify-center rounded-xl bg-teal-500/10 border border-teal-500/25 text-teal-400 font-mono text-sm font-bold tracking-tight group-hover:bg-teal-500/20 group-hover:border-teal-400/40 transition-colors">
            AJ
          </span>
          <span className="font-display text-base md:text-lg font-bold tracking-tight text-slate-100 group-hover:text-teal-300 transition-colors">
            Abduselam Jibril
          </span>
        </a>

        <div className="hidden md:flex items-center gap-1">
          {navigation.map(([label, href]) => (
            <a
              key={href}
              href={href}
              className="px-3.5 py-2 rounded-lg text-sm font-medium text-slate-400 hover:text-slate-100 hover:bg-white/[0.04] transition-colors"
            >
              {label}
            </a>
          ))}
          <a
            href="/Abduselam_Ahmed_CV.pdf"
            target="_blank"
            rel="noopener noreferrer"
            className="ml-3 inline-flex items-center gap-2 px-4 py-2 rounded-xl bg-teal-500 hover:bg-teal-400 text-[#090D16] font-semibold text-sm transition-all duration-200 shadow-sm shadow-teal-500/20"
          >
            <Download className="h-4 w-4" aria-hidden="true" />
            <span>Resume</span>
          </a>
        </div>

        <button
          className="md:hidden inline-flex items-center justify-center h-10 w-10 rounded-xl text-slate-300 hover:text-white hover:bg-white/[0.06] border border-white/[0.08] transition-colors"
          type="button"
          aria-label={menuOpen ? 'Close navigation menu' : 'Open navigation menu'}
          aria-expanded={menuOpen}
          aria-controls="mobile-navigation"
          onClick={() => setMenuOpen((open) => !open)}
        >
          {menuOpen ? <X className="h-5 w-5" aria-hidden="true" /> : <Menu className="h-5 w-5" aria-hidden="true" />}
        </button>
      </nav>

      {menuOpen && (
        <div
          id="mobile-navigation"
          className="md:hidden border-t border-white/[0.08] bg-[#090D16]/95 backdrop-blur-xl px-6 py-4 shadow-2xl"
        >
          <div className="max-w-7xl mx-auto flex flex-col gap-1">
            {navigation.map(([label, href]) => (
              <a
                key={href}
                href={href}
                onClick={() => setMenuOpen(false)}
                className="rounded-xl px-3.5 py-3 text-sm font-medium text-slate-300 hover:bg-white/[0.05] hover:text-teal-300 transition-colors"
              >
                {label}
              </a>
            ))}
            <a
              href="/Abduselam_Ahmed_CV.pdf"
              target="_blank"
              rel="noopener noreferrer"
              onClick={() => setMenuOpen(false)}
              className="mt-2 inline-flex items-center justify-center gap-2 rounded-xl bg-teal-500 px-4 py-3 text-sm font-semibold text-[#090D16] hover:bg-teal-400 transition-colors"
            >
              <Download className="h-4 w-4" aria-hidden="true" />
              <span>Download Resume</span>
            </a>
          </div>
        </div>
      )}
    </header>
  )
}
