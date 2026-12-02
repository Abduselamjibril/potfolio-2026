'use client'

import { useState } from 'react'

const navigation = [
  ['About', '#about'],
  ['Experience', '#experience'],
  ['Projects', '#projects'],
  ['Education', '#education'],
  ['Skills', '#skills'],
  ['Contact', '#contact'],
]

export function Header() {
  const [menuOpen, setMenuOpen] = useState(false)

  return (
    <header className="fixed top-0 w-full z-50 bg-[#0F172A]/90 backdrop-blur-xl border-b border-slate-800/50 transition-all duration-300">
      <nav className="max-w-7xl mx-auto px-6 md:px-8 flex justify-between items-center min-h-20" aria-label="Main navigation">
        <a href="#hero" className="flex items-center gap-3" onClick={() => setMenuOpen(false)}>
          <span className="text-primary font-bold text-lg md:text-xl tracking-tighter" aria-hidden="true">▲</span>
          <span className="text-lg md:text-xl font-bold tracking-tighter text-primary" style={{ fontFamily: 'Manrope, sans-serif' }}>ABDUSELAM JIBRIL AHMED</span>
        </a>

        <div className="hidden md:flex gap-6 items-center">
          {navigation.map(([label, href]) => (
            <a key={href} href={href} className="text-slate-400 font-medium hover:text-primary transition-colors uppercase tracking-[0.1em] text-xs">
              {label}
            </a>
          ))}
          <a href="/Abduselam_Jibril_CV.pdf" target="_blank" rel="noopener noreferrer" className="px-5 py-2 bg-primary text-[#0F172A] font-bold rounded-xl hover:scale-95 transition-all duration-300 text-sm">
            Download CV
          </a>
        </div>

        <button
          className="md:hidden text-primary p-2 rounded-lg hover:bg-surface-container"
          type="button"
          aria-label={menuOpen ? 'Close navigation menu' : 'Open navigation menu'}
          aria-expanded={menuOpen}
          aria-controls="mobile-navigation"
          onClick={() => setMenuOpen((open) => !open)}
        >
          <span className="text-2xl leading-none" aria-hidden="true">{menuOpen ? '×' : '☰'}</span>
        </button>
      </nav>

      {menuOpen && (
        <div id="mobile-navigation" className="md:hidden border-t border-slate-800 bg-[#0F172A] px-6 py-4 shadow-xl">
          <div className="max-w-7xl mx-auto flex flex-col gap-1">
            {navigation.map(([label, href]) => (
              <a key={href} href={href} onClick={() => setMenuOpen(false)} className="rounded-lg px-3 py-3 text-sm font-medium text-slate-300 hover:bg-surface-container hover:text-primary">
                {label}
              </a>
            ))}
            <a href="/Abduselam_Jibril_CV.pdf" target="_blank" rel="noopener noreferrer" onClick={() => setMenuOpen(false)} className="mt-2 rounded-lg bg-primary px-4 py-3 text-center text-sm font-bold text-[#0F172A]">
              Download CV
            </a>
          </div>
        </div>
      )}
    </header>
  )
}
