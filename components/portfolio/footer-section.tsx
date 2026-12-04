'use client'

import { useState, type FormEvent } from 'react'
import { ArrowUp, ArrowUpRight, Check, Copy, Mail, MapPin, Phone, Send } from 'lucide-react'
import { Magnetic, MagneticButton } from '@/components/fx/magnetic'
import { Reveal } from '@/components/fx/reveal'
import { GithubIcon, LinkedinIcon, LINKS } from '@/components/fx/icons'
import { cn } from '@/lib/utils'
import { SectionHeading } from './section-heading'

/* ------------------------------------------------------------------ */
/*  CTA banner                                                         */
/* ------------------------------------------------------------------ */

export function CtaSection() {
  return (
    <section data-anim className="relative px-5 md:px-8">
      <Reveal variant="scale" className="relative mx-auto max-w-7xl overflow-hidden rounded-[2.5rem] bg-[#0b0a12] px-7 py-16 text-white md:px-16 md:py-20">
        <div aria-hidden="true" className="absolute inset-0">
          <div className="absolute inset-0" style={{ background: 'radial-gradient(30rem 22rem at 0% 0%, color-mix(in oklab, var(--brand) 55%, transparent), transparent 70%), radial-gradient(30rem 22rem at 90% 110%, color-mix(in oklab, var(--brand-2) 45%, transparent), transparent 70%)' }} />
          <div className="absolute inset-0 bg-circuit-dark opacity-90" />
          {/* mountains silhouette */}
          <svg viewBox="0 0 1200 200" preserveAspectRatio="none" className="absolute inset-x-0 bottom-0 h-32 w-full opacity-40">
            <path d="M0 200 L0 140 L120 80 L220 130 L360 40 L480 120 L600 60 L720 130 L860 30 L980 110 L1100 70 L1200 120 L1200 200 Z" fill="rgba(255,255,255,0.06)" />
            <path d="M0 200 L0 170 L160 110 L300 160 L440 100 L600 160 L760 90 L920 150 L1060 110 L1200 150 L1200 200 Z" fill="rgba(255,255,255,0.08)" />
          </svg>
        </div>

        <div className="relative flex flex-col items-start justify-between gap-10 md:flex-row md:items-center">
          <div className="max-w-2xl">
            <p className="mb-4 flex items-center gap-3 font-mono text-[11px] uppercase tracking-[0.3em] text-white/60">
              <span className="h-px w-8 bg-white/60" /> Let&apos;s work together
            </p>
            <h2 className="text-[clamp(2.2rem,5.5vw,4.2rem)] font-bold leading-[1.02] text-white">
              Have a project <br className="hidden sm:block" />
              in mind?
            </h2>
            <p className="mt-5 max-w-lg text-white/70">
              I&apos;m always open to new opportunities, interesting products, and teams that care about shipping reliable
              software.
            </p>
          </div>

          <Magnetic strength={0.4}>
            <a
              href="#contact"
              className="group relative flex h-40 w-40 items-center justify-center rounded-full bg-white text-[#0b0a12] shadow-[0_20px_60px_-15px_rgba(255,255,255,0.4)] transition-transform duration-500 hover:scale-105 md:h-44 md:w-44"
            >
              <svg viewBox="0 0 200 200" className="absolute inset-0 h-full w-full animate-spin-slow" aria-hidden="true">
                <defs>
                  <path id="circle-text" d="M100,100 m-78,0 a78,78 0 1,1 156,0 a78,78 0 1,1 -156,0" />
                </defs>
                <text className="font-mono" fontSize="13" letterSpacing="5" fill="currentColor">
                  <textPath href="#circle-text">LET&apos;S TALK • GET IN TOUCH • LET&apos;S TALK •</textPath>
                </text>
              </svg>
              <span className="flex h-16 w-16 items-center justify-center rounded-full bg-gradient-to-br from-brand to-brand-2 text-white transition-transform duration-500 group-hover:rotate-45">
                <ArrowUpRight className="h-7 w-7" aria-hidden="true" />
              </span>
            </a>
          </Magnetic>
        </div>

        <p className="pointer-events-none absolute bottom-6 right-8 hidden rotate-[-6deg] text-right font-script text-3xl leading-none text-white/70 lg:block">
          Good ideas,
          <br />
          build great things.
        </p>
      </Reveal>
    </section>
  )
}

/* ------------------------------------------------------------------ */
/*  Contact + footer                                                   */
/* ------------------------------------------------------------------ */

const topics = ['Backend / API', 'Full-stack app', 'Mobile app', 'Consulting', 'Full-time role']

const navigation = [
  ['Home', '#hero'],
  ['About', '#about'],
  ['Work', '#work'],
  ['Projects', '#projects'],
  ['Experience', '#experience'],
  ['Skills', '#skills'],
] as const

export function FooterSection() {
  const [copied, setCopied] = useState(false)
  const [topic, setTopic] = useState(topics[0])
  const [sent, setSent] = useState(false)

  const copyEmail = async () => {
    try {
      await navigator.clipboard.writeText(LINKS.email)
      setCopied(true)
      setTimeout(() => setCopied(false), 2000)
    } catch {
      window.location.href = `mailto:${LINKS.email}`
    }
  }

  const onSubmit = (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault()
    const data = new FormData(e.currentTarget)
    const name = String(data.get('name') ?? '')
    const email = String(data.get('email') ?? '')
    const message = String(data.get('message') ?? '')
    const subject = encodeURIComponent(`Portfolio inquiry: ${topic}`)
    const body = encodeURIComponent(`Hi Abduselam,\n\n${message}\n\n${name}\n${email}`)
    window.location.href = `mailto:${LINKS.email}?subject=${subject}&body=${body}`
    setSent(true)
    setTimeout(() => setSent(false), 4000)
  }

  const contactRows = [
    { icon: Mail, label: 'Email', value: LINKS.email, href: `mailto:${LINKS.email}` },
    { icon: Phone, label: 'Phone', value: LINKS.phoneDisplay, href: `tel:${LINKS.phone}` },
    { icon: MapPin, label: 'Location', value: 'Addis Ababa, Ethiopia', href: undefined },
  ]

  const field =
    'w-full rounded-2xl border border-line bg-ink/50 px-4 py-3.5 text-sm text-fg placeholder:text-fg-dim outline-none transition-all focus:border-brand focus:ring-4 focus:ring-brand/15'

  return (
    <footer id="contact" className="relative px-5 pt-28 md:px-8 md:pt-36">
      <div className="mx-auto max-w-7xl">
        <div className="grid gap-12 lg:grid-cols-12">
          <div className="lg:col-span-5">
            <SectionHeading
              index="07"
              eyebrow="Contact"
              title={
                <>
                  Let&apos;s <em>talk.</em>
                </>
              }
              description="Open to backend, full-stack and Flutter opportunities, and to consulting on production architecture."
              className="!mb-10"
            />

            <div className="space-y-3">
              {contactRows.map(({ icon: Icon, label, value, href }, i) => {
                const inner = (
                  <>
                    <span className="flex h-12 w-12 shrink-0 items-center justify-center rounded-2xl bg-brand/10 text-brand transition-colors group-hover:bg-brand group-hover:text-brand-fg">
                      <Icon className="h-5 w-5" aria-hidden="true" />
                    </span>
                    <span className="min-w-0 flex-1">
                      <span className="block font-mono text-[11px] uppercase tracking-wider text-fg-dim">{label}</span>
                      <span className="block truncate font-semibold text-fg">{value}</span>
                    </span>
                  </>
                )
                return (
                  <Reveal key={label} delay={i * 80} className="spot glass group flex items-center gap-4 rounded-[1.25rem] p-3 pr-4">
                    {href ? (
                      <a href={href} className="flex min-w-0 flex-1 items-center gap-4">
                        {inner}
                      </a>
                    ) : (
                      <div className="flex min-w-0 flex-1 items-center gap-4">{inner}</div>
                    )}
                    {label === 'Email' && (
                      <button
                        type="button"
                        onClick={copyEmail}
                        aria-label="Copy email address"
                        className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full border border-line text-fg-muted transition-colors hover:border-brand hover:text-brand"
                      >
                        {copied ? <Check className="h-4 w-4 text-emerald-500" aria-hidden="true" /> : <Copy className="h-4 w-4" aria-hidden="true" />}
                      </button>
                    )}
                  </Reveal>
                )
              })}
            </div>

            <div className="mt-6 flex gap-3">
              {[
                { href: LINKS.linkedin, icon: LinkedinIcon, label: 'LinkedIn' },
                { href: LINKS.github, icon: GithubIcon, label: 'GitHub' },
              ].map(({ href, icon: Icon, label }) => (
                <Magnetic key={label} strength={0.5}>
                  <a
                    href={href}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex h-12 items-center gap-2 rounded-full border border-line bg-panel px-5 text-sm font-medium text-fg transition-colors hover:border-brand hover:text-brand"
                  >
                    <Icon className="h-4 w-4" /> {label}
                  </a>
                </Magnetic>
              ))}
            </div>
          </div>

          <Reveal delay={120} variant="right" className="lg:col-span-7">
            <form onSubmit={onSubmit} className="glass rounded-[2rem] p-6 md:p-9">
              <p className="text-sm font-semibold text-fg">What can I help you with?</p>
              <div className="mt-3 flex flex-wrap gap-2">
                {topics.map((t) => (
                  <button
                    key={t}
                    type="button"
                    onClick={() => setTopic(t)}
                    aria-pressed={topic === t}
                    className={cn(
                      'rounded-full border px-4 py-2 text-xs font-medium transition-all duration-300',
                      topic === t ? 'border-brand bg-brand text-brand-fg' : 'border-line text-fg-muted hover:border-line-strong hover:text-fg',
                    )}
                  >
                    {t}
                  </button>
                ))}
              </div>

              <div className="mt-6 grid gap-4 sm:grid-cols-2">
                <label className="block">
                  <span className="mb-2 block text-xs font-medium text-fg-muted">Your name</span>
                  <input name="name" required autoComplete="name" placeholder="Jane Doe" className={field} />
                </label>
                <label className="block">
                  <span className="mb-2 block text-xs font-medium text-fg-muted">Your email</span>
                  <input name="email" type="email" required autoComplete="email" placeholder="jane@company.com" className={field} />
                </label>
              </div>
              <label className="mt-4 block">
                <span className="mb-2 block text-xs font-medium text-fg-muted">Message</span>
                <textarea name="message" required rows={5} placeholder="Tell me about your project, timeline and goals…" className={cn(field, 'resize-none')} />
              </label>

              <div className="mt-6 flex flex-wrap items-center justify-between gap-4">
                <p className="text-xs text-fg-dim">{sent ? '✓ Opening your email app…' : 'Your message opens in your email app.'}</p>
                <MagneticButton type="submit" icon={<Send className="h-4 w-4" aria-hidden="true" />}>
                  Send Message
                </MagneticButton>
              </div>
            </form>
          </Reveal>
        </div>

        {/* big signature */}
        <div className="relative mt-28 overflow-hidden" aria-hidden="true">
          <p className="text-outline select-none whitespace-nowrap text-center font-display text-[17vw] font-black leading-[0.8] tracking-[-0.05em] xl:text-[15rem]">
            ABDUSELAM
          </p>
        </div>

        <div className="flex flex-col items-center justify-between gap-6 border-t border-line py-8 md:flex-row">
          <div className="flex items-center gap-3">
            <span className="flex h-9 w-9 items-center justify-center rounded-xl bg-gradient-to-br from-brand to-brand-2 font-display text-sm font-extrabold text-white">AJ</span>
            <p className="text-xs text-fg-muted">© {new Date().getFullYear()} Abduselam Jibril Ahmed. All rights reserved.</p>
          </div>
          <nav aria-label="Footer navigation" className="flex flex-wrap justify-center gap-x-6 gap-y-2">
            {navigation.map(([label, href]) => (
              <a key={href} href={href} className="text-xs font-medium text-fg-muted transition-colors hover:text-brand">
                {label}
              </a>
            ))}
          </nav>
          <div className="flex items-center gap-4">
            <p className="text-xs text-fg-dim">
              Made with <span className="text-brand">♥</span> in Addis Ababa
            </p>
            <Magnetic strength={0.5}>
              <a
                href="#hero"
                aria-label="Back to top"
                className="flex h-11 w-11 items-center justify-center rounded-full bg-brand text-brand-fg shadow-[0_10px_30px_-10px_var(--glow)] transition-transform hover:-translate-y-1"
              >
                <ArrowUp className="h-4 w-4" aria-hidden="true" />
              </a>
            </Magnetic>
          </div>
        </div>
      </div>
    </footer>
  )
}
