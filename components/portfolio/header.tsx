'use client'

import { useEffect, useLayoutEffect, useRef, useState } from 'react'
import { ArrowUpRight, FileText, Menu, X } from 'lucide-react'
import { Magnetic } from '@/components/fx/magnetic'
import { ThemeToggle } from '@/components/fx/theme-toggle'
import { GithubIcon, LinkedinIcon, LINKS } from '@/components/fx/icons'
import { useResume } from './resume-viewer'
import { cn } from '@/lib/utils'

const navigation = [
  ['Home', '#hero'],
  ['About', '#about'],
  ['Work', '#work'],
  ['Projects', '#projects'],
  ['Experience', '#experience'],
  ['Skills', '#skills'],
  ['Contact', '#contact'],
] as const

export function Header() {
  const { open: openResume } = useResume()
  const [menuOpen, setMenuOpen] = useState(false)
  const [scrolled, setScrolled] = useState(false)
  const [active, setActive] = useState('')
  const navRef = useRef<HTMLDivElement>(null)
  const [pill, setPill] = useState<{ left: number; width: number } | null>(null)

  // glass on scroll + hide on scroll down / show on scroll up
  useEffect(() => {
    let raf = 0
    let isScrolled: boolean | null = null
    // the header always stays visible; it only switches to its glass style once you scroll
    const update = () => {
      raf = 0
      const s = window.scrollY > 24
      if (s !== isScrolled) setScrolled((isScrolled = s))
    }
    const onScroll = () => {
      if (!raf) raf = requestAnimationFrame(update)
    }
    update()
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => {
      cancelAnimationFrame(raf)
      window.removeEventListener('scroll', onScroll)
    }
  }, [])

  // scroll-spy: the active link is the last section whose top has passed 40% of the viewport
  useEffect(() => {
    const sections = navigation
      .map(([, href]) => document.getElementById(href.slice(1)))
      .filter((el): el is HTMLElement => Boolean(el))
    let raf = 0
    const update = () => {
      raf = 0
      const line = window.innerHeight * 0.4
      let current = sections[0]
      for (const el of sections) if (el.getBoundingClientRect().top <= line) current = el
      // bottom of the page: highlight the last section (contact)
      if (window.innerHeight + window.scrollY >= document.documentElement.scrollHeight - 4) current = sections[sections.length - 1]
      setActive(`#${current.id}`)
    }
    const onScroll = () => {
      if (!raf) raf = requestAnimationFrame(update)
    }
    update()
    window.addEventListener('scroll', onScroll, { passive: true })
    window.addEventListener('resize', onScroll)
    return () => {
      cancelAnimationFrame(raf)
      window.removeEventListener('scroll', onScroll)
      window.removeEventListener('resize', onScroll)
    }
  }, [])

  // sliding active pill
  useLayoutEffect(() => {
    const nav = navRef.current
    const link = nav?.querySelector<HTMLAnchorElement>(`a[href="${active}"]`)
    setPill(link ? { left: link.offsetLeft, width: link.offsetWidth } : null)
  }, [active])

  useEffect(() => {
    document.body.style.overflow = menuOpen ? 'hidden' : ''
    return () => {
      document.body.style.overflow = ''
    }
  }, [menuOpen])

  return (
    <>
      <header
        className={cn(
          'fixed inset-x-0 top-0 z-[100] px-3 pt-3 md:px-6 md:pt-4',
        )}
      >
        <nav
          aria-label="Main navigation"
          className={cn(
            'mx-auto flex h-16 max-w-7xl items-center justify-between rounded-full px-3 pl-4 transition-all duration-500 md:px-4 md:pl-5',
            scrolled || menuOpen ? 'glass-blur' : 'border border-transparent',
          )}
        >
          <a href="#hero" className="group flex items-center gap-2.5" onClick={() => setMenuOpen(false)}>
            <span className="relative flex h-9 w-9 items-center justify-center overflow-hidden rounded-xl bg-gradient-to-br from-brand to-brand-2 font-display text-sm font-extrabold text-white shadow-[0_6px_20px_-6px_var(--glow)] transition-transform duration-500 group-hover:rotate-[-8deg]">
              AJ
            </span>
            <span className="hidden font-display text-[15px] font-bold tracking-tight text-fg sm:block">
              Abduselam<span className="text-brand">.</span>
            </span>
          </a>

          <div ref={navRef} className="relative hidden items-center rounded-full border border-line bg-panel p-1 lg:flex">
            {pill && (
              <span
                aria-hidden="true"
                className="absolute top-1 h-[calc(100%-8px)] rounded-full bg-fg transition-all duration-500 ease-[cubic-bezier(0.22,1,0.36,1)]"
                style={{ left: pill.left, width: pill.width }}
              />
            )}
            {navigation.map(([label, href]) => (
              <a
                key={href}
                href={href}
                className={cn(
                  'relative z-10 rounded-full px-4 py-2 text-[13px] font-medium transition-colors duration-300',
                  active === href ? 'text-ink' : 'text-fg-muted hover:text-fg',
                )}
              >
                {label}
              </a>
            ))}
          </div>

          <div className="flex items-center gap-2">
            <ThemeToggle />
            <Magnetic className="hidden sm:inline-flex">
              <button
                type="button"
                onClick={openResume}
                className="group inline-flex h-10 items-center gap-2 rounded-full bg-brand px-4 text-[13px] font-semibold text-brand-fg shadow-[0_8px_24px_-10px_var(--glow)]"
              >
                <FileText className="h-4 w-4" aria-hidden="true" />
                <span className="roll">
                  <span>Resume</span>
                  <span aria-hidden="true">Preview</span>
                </span>
              </button>
            </Magnetic>
            <button
              type="button"
              className="inline-flex h-10 w-10 items-center justify-center rounded-full border border-line bg-panel text-fg lg:hidden"
              aria-label={menuOpen ? 'Close navigation menu' : 'Open navigation menu'}
              aria-expanded={menuOpen}
              aria-controls="mobile-navigation"
              onClick={() => setMenuOpen((o) => !o)}
            >
              {menuOpen ? <X className="h-5 w-5" aria-hidden="true" /> : <Menu className="h-5 w-5" aria-hidden="true" />}
            </button>
          </div>
        </nav>
      </header>

      {/* mobile full-screen menu */}
      <div
        id="mobile-navigation"
        className={cn(
          'fixed inset-0 z-[95] flex flex-col bg-ink px-6 pb-10 pt-28 transition-[clip-path,visibility] duration-700 ease-[cubic-bezier(0.76,0,0.24,1)] lg:hidden',
          menuOpen ? 'visible [clip-path:circle(150%_at_100%_0)]' : 'pointer-events-none invisible [clip-path:circle(0%_at_100%_0)]',
        )}
        aria-hidden={!menuOpen}
      >
        <ul className="flex flex-col gap-1">
          {navigation.map(([label, href], i) => (
            <li
              key={href}
              className="overflow-hidden"
            >
              <a
                href={href}
                tabIndex={menuOpen ? 0 : -1}
                onClick={() => setMenuOpen(false)}
                className={cn(
                  'flex items-center justify-between border-b border-line py-4 font-display text-4xl font-bold text-fg transition-all duration-700 ease-[cubic-bezier(0.16,1,0.3,1)]',
                  menuOpen ? 'translate-y-0 opacity-100' : 'translate-y-full opacity-0',
                )}
                style={{ transitionDelay: menuOpen ? `${150 + i * 60}ms` : '0ms' }}
              >
                <span>
                  <span className="mr-3 font-mono text-xs text-brand">0{i + 1}</span>
                  {label}
                </span>
                <ArrowUpRight className="h-6 w-6 text-fg-dim" aria-hidden="true" />
              </a>
            </li>
          ))}
        </ul>
        <div className="mt-auto flex items-center justify-between gap-3">
          <button
            type="button"
            tabIndex={menuOpen ? 0 : -1}
            onClick={() => {
              setMenuOpen(false)
              openResume()
            }}
            className="inline-flex h-12 flex-1 items-center justify-center gap-2 rounded-full bg-brand font-semibold text-brand-fg"
          >
            <FileText className="h-4 w-4" aria-hidden="true" /> View Resume
          </button>
          <a href={LINKS.github} target="_blank" rel="noopener noreferrer" tabIndex={menuOpen ? 0 : -1} aria-label="GitHub" className="flex h-12 w-12 items-center justify-center rounded-full border border-line text-fg">
            <GithubIcon className="h-5 w-5" />
          </a>
          <a href={LINKS.linkedin} target="_blank" rel="noopener noreferrer" tabIndex={menuOpen ? 0 : -1} aria-label="LinkedIn" className="flex h-12 w-12 items-center justify-center rounded-full border border-line text-fg">
            <LinkedinIcon className="h-5 w-5" />
          </a>
        </div>
      </div>
    </>
  )
}
