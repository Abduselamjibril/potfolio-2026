'use client'

import { useEffect, useState } from 'react'
import { ArrowDown, ArrowRight, FileText, Mail } from 'lucide-react'
import { Magnetic, MagneticButton } from '@/components/fx/magnetic'
import { Reveal, Rise } from '@/components/fx/reveal'
import { Counter } from '@/components/fx/counter'
import { GithubIcon, LinkedinIcon, LINKS } from '@/components/fx/icons'
import { apps, heroSlides } from '@/lib/apps-data'
import { PhoneMockup, type Slide } from './phone-mockup'
import { useResume } from './resume-viewer'

const roles = ['Backend Engineer', 'Full-Stack Developer', 'Flutter Developer', 'API Architect']

const stats = [
  { value: '3+', label: 'Years in production' },
  { value: '9+', label: 'Products shipped' },
  { value: '30K+', label: 'App downloads' },
  { value: '5.0★', label: 'Play Store rating' },
]

const slides: Slide[] = heroSlides.map(({ appId, screen }) => {
  const app = apps.find((a) => a.id === appId)!
  return { app, screen: app.screens[screen] }
})

const socials = [
  { href: LINKS.linkedin, label: 'LinkedIn', icon: LinkedinIcon, external: true },
  { href: LINKS.github, label: 'GitHub', icon: GithubIcon, external: true },
  { href: `mailto:${LINKS.email}`, label: 'Email', icon: Mail, external: false },
]

function RotatingRole() {
  const [i, setI] = useState(0)
  useEffect(() => {
    const t = setInterval(() => setI((v) => (v + 1) % roles.length), 2600)
    return () => clearInterval(t)
  }, [])
  return (
    <span className="relative inline-flex h-[1.25em] overflow-hidden align-bottom">
      <span key={i} className="animate-word-in inline-block text-gradient">
        {roles[i]}
      </span>
    </span>
  )
}

export function HeroSection() {
  const { open: openResume } = useResume()

  return (
    <section id="hero" data-anim className="relative flex min-h-[100svh] items-center overflow-hidden px-5 pb-16 pt-28 md:px-8 md:pt-32">
      <div className="relative z-10 mx-auto grid w-full max-w-7xl items-center gap-14 lg:grid-cols-12 lg:gap-8">
        {/* ---------- copy ---------- */}
        <div className="lg:col-span-7">
          <Reveal className="mb-7 inline-flex items-center gap-2.5 rounded-full border border-line bg-panel py-1.5 pl-2 pr-4 text-xs font-medium text-fg-muted">
            <span className="relative flex h-5 w-5 items-center justify-center rounded-full bg-emerald-500/15">
              <span className="absolute h-2 w-2 animate-ping rounded-full bg-emerald-500 opacity-70" />
              <span className="relative h-2 w-2 rounded-full bg-emerald-500" />
            </span>
            Available for freelance & full-time roles
          </Reveal>

          <p className="mb-3 flex items-center gap-3 font-mono text-xs uppercase tracking-[0.3em] text-fg-muted">
            <Rise delay={100}>
              <span className="mr-3 inline-block h-px w-8 bg-brand align-middle" aria-hidden="true" />
              Hello, I&apos;m
            </Rise>
          </p>

          <h1 className="text-[clamp(2.9rem,8.4vw,6.6rem)] font-extrabold leading-[0.95] tracking-[-0.045em] text-fg">
            <Rise delay={150}>Abduselam</Rise>
            <br />
            <Rise delay={280}>
              Jibril <span className="text-gradient">Ahmed.</span>
            </Rise>
          </h1>

          <Reveal delay={450} className="mt-6 text-xl font-semibold text-fg md:text-2xl">
            Software Engineer <span className="text-fg-dim">/</span> <RotatingRole />
          </Reveal>

          <Reveal as="p" delay={550} className="mt-5 max-w-xl text-base leading-relaxed text-fg-muted md:text-lg">
            I design resilient APIs, payment & media pipelines, and production web & mobile apps from architecture
            through deployment. My work is used by <span className="font-semibold text-fg">30,000+ people</span> across
            streaming, events & learning apps.
          </Reveal>

          <Reveal delay={650} className="mt-9 flex flex-wrap items-center gap-3">
            <MagneticButton href="#work" size="lg" icon={<ArrowRight className="h-4 w-4" aria-hidden="true" />}>
              View My Work
            </MagneticButton>
            <MagneticButton
              variant="outline"
              size="lg"
              onClick={openResume}
              icon={<FileText className="h-4 w-4 text-brand" aria-hidden="true" />}
            >
              Preview Resume
            </MagneticButton>
          </Reveal>

          <Reveal delay={750} className="mt-8 flex items-center gap-3">
            {socials.map(({ href, label, icon: Icon, external }) => (
              <Magnetic key={label} strength={0.5}>
                <a
                  href={href}
                  aria-label={label}
                  {...(external ? { target: '_blank', rel: 'noopener noreferrer' } : {})}
                  className="flex h-11 w-11 items-center justify-center rounded-full border border-line bg-panel text-fg-muted transition-all hover:border-brand hover:bg-brand hover:text-brand-fg"
                >
                  <Icon className="h-[18px] w-[18px]" />
                </a>
              </Magnetic>
            ))}
            <span className="ml-2 hidden font-script text-xl text-fg-dim sm:block">← say salaam</span>
          </Reveal>

          <Reveal delay={850} className="mt-12 grid max-w-2xl grid-cols-2 gap-y-6 border-t border-line pt-8 sm:grid-cols-4">
            {stats.map((s, i) => (
              <div key={s.label} className={i > 0 ? 'sm:border-l sm:border-line sm:pl-6' : ''}>
                <p className="font-display text-3xl font-extrabold text-fg md:text-4xl">
                  <Counter value={s.value} />
                </p>
                <p className="mt-1 text-xs text-fg-muted">{s.label}</p>
              </div>
            ))}
          </Reveal>
        </div>

        {/* ---------- portrait ---------- */}
        <Reveal variant="scale" delay={350} className="relative flex justify-center lg:col-span-5 lg:-mt-20 xl:-mt-24">
          <div className="relative w-full max-w-[460px]">
            <div className="relative aspect-[3/4]">
              {/* arch backdrop */}
              <div
                aria-hidden="true"
                className="absolute inset-x-[7%] bottom-0 top-[11%] overflow-hidden rounded-b-[2.5rem] rounded-t-full border border-line-strong"
                style={{
                  background:
                    'linear-gradient(180deg, color-mix(in oklab, var(--brand) 34%, transparent) 0%, color-mix(in oklab, var(--brand-2) 16%, transparent) 55%, color-mix(in oklab, var(--ink-2) 70%, transparent) 100%)',
                }}
              >
                <div className="absolute inset-0 bg-grid opacity-70" />
                <div
                  className="absolute left-1/2 top-[14%] aspect-square w-[85%] -translate-x-1/2 rounded-full"
                  style={{ background: 'radial-gradient(circle, color-mix(in oklab, var(--brand) 50%, transparent), transparent 68%)' }}
                />
                <div className="absolute inset-x-0 bottom-0 h-1/3 bg-gradient-to-t from-ink-2/80 to-transparent" />
              </div>

              {/* orbit ring around the head */}
              <div
                aria-hidden="true"
                className="absolute left-1/2 top-[1%] aspect-square w-[80%] -translate-x-1/2 rounded-full border border-dashed border-line-strong animate-spin-slow"
              >
                <span className="absolute -top-1.5 left-1/2 h-3 w-3 -translate-x-1/2 rounded-full bg-brand shadow-[0_0_16px_var(--brand)]" />
                <span className="absolute -bottom-1 left-[20%] h-2 w-2 rounded-full bg-brand-2" />
              </div>

              {/* the portrait: head and shoulders break out of the arch */}
              <img
                src="/profile.webp"
                alt="Abduselam Jibril Ahmed"
                width={900}
                height={1198}
                fetchPriority="high"
                decoding="async"
                draggable={false}
                className="absolute bottom-0 left-1/2 h-full w-auto max-w-none -translate-x-1/2 select-none object-contain drop-shadow-[0_24px_30px_rgba(0,0,0,0.35)]"
                style={{
                  maskImage: 'linear-gradient(to bottom, #000 80%, transparent 100%)',
                  WebkitMaskImage: 'linear-gradient(to bottom, #000 80%, transparent 100%)',
                }}
              />

              {/* name plate */}
              <div className="absolute inset-x-0 bottom-4 z-20 flex justify-center">
                <div className="flex items-center gap-3 rounded-full border border-line bg-panel-solid py-2 pl-2 pr-5 shadow-[0_12px_28px_-16px_rgba(0,0,0,0.45)]">
                  <span className="flex h-9 w-9 items-center justify-center rounded-full bg-gradient-to-br from-brand to-brand-2 font-display text-xs font-extrabold text-white">
                    AJ
                  </span>
                  <div className="leading-tight">
                    <p className="text-sm font-bold text-fg">Abduselam Jibril</p>
                    <p className="text-[11px] text-fg-muted">Senior Software Developer</p>
                  </div>
                </div>
              </div>
            </div>

            {/* floating: available */}
            <div
              className="absolute right-0 top-[22%] z-20 hidden items-center gap-3 rounded-2xl border border-line bg-panel-solid px-4 py-3 shadow-[0_12px_28px_-16px_rgba(0,0,0,0.4)] animate-float sm:flex lg:-right-8"
              style={{ animationDelay: '-3s' }}
            >
              <span className="flex h-2.5 w-2.5 rounded-full bg-emerald-500 shadow-[0_0_12px_#10b981]" />
              <div>
                <p className="text-sm font-semibold text-fg">Open to work</p>
                <p className="text-[11px] text-fg-muted">Addis Ababa · Remote</p>
              </div>
            </div>

            {/* floating: experience */}
            <div className="absolute right-2 top-[50%] z-20 hidden rounded-2xl border border-line bg-panel-solid px-4 py-3 text-center shadow-[0_12px_28px_-16px_rgba(0,0,0,0.4)] animate-float sm:block lg:-right-4">
              <p className="font-display text-2xl font-extrabold text-gradient">3+</p>
              <p className="text-[11px] text-fg-muted">Years shipping</p>
            </div>

            {/* mini live phone: still swipeable */}
            <div className="absolute -left-4 bottom-10 z-30 hidden origin-bottom-left scale-[0.42] sm:block xl:-left-12 xl:scale-[0.46]">
              <PhoneMockup slides={slides} tilt={false} showDots={false} autoPlay={3800} />
            </div>

            {/* handwritten note */}
            <div className="pointer-events-none absolute -left-2 top-2 hidden -rotate-[8deg] font-script text-[26px] leading-[0.95] text-brand xl:block">
              Build.
              <br />
              Ship.
              <br />
              Scale.
              <svg viewBox="0 0 120 30" className="mt-1 h-6 w-24" aria-hidden="true">
                <path d="M4 20 C 30 4, 60 30, 116 8" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" />
              </svg>
            </div>
          </div>
        </Reveal>
      </div>

      <a
        href="#about"
        className="absolute bottom-6 left-1/2 z-10 hidden -translate-x-1/2 flex-col items-center gap-2 text-[10px] font-medium uppercase tracking-[0.3em] text-fg-dim transition-colors hover:text-brand md:flex"
      >
        Scroll
        <span className="flex h-9 w-6 justify-center rounded-full border border-line-strong pt-1.5">
          <ArrowDown className="h-3 w-3 animate-bounce" aria-hidden="true" />
        </span>
      </a>
    </section>
  )
}
