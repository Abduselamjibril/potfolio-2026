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
      <div className="relative z-10 mx-auto grid w-full max-w-7xl items-center gap-14 lg:grid-cols-12 lg:items-start lg:gap-8">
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
        <Reveal variant="scale" delay={350} className="relative flex justify-center lg:col-span-5 lg:-mt-6 xl:-mt-8">
          <div className="relative w-full max-w-[440px]">
            <div className="relative aspect-[3/4]">
              {/* clean arch backdrop */}
              <div
                aria-hidden="true"
                className="absolute inset-x-[7%] bottom-0 top-[11%] overflow-hidden rounded-b-[2.5rem] rounded-t-full border border-line-strong"
                style={{
                  background:
                    'linear-gradient(180deg, color-mix(in oklab, var(--brand) 28%, transparent) 0%, color-mix(in oklab, var(--brand-2) 12%, transparent) 55%, color-mix(in oklab, var(--ink-2) 70%, transparent) 100%)',
                }}
              >
                <div
                  className="absolute left-1/2 top-[14%] aspect-square w-[85%] -translate-x-1/2 rounded-full"
                  style={{ background: 'radial-gradient(circle, color-mix(in oklab, var(--brand) 42%, transparent), transparent 68%)' }}
                />
                <div className="absolute inset-x-0 bottom-0 h-1/3 bg-gradient-to-t from-ink-2/80 to-transparent" />
              </div>

              {/* the portrait: head and shoulders break out of the arch */}
              <img
                src="/profile.webp"
                alt="Abduselam Jibril Ahmed"
                width={754}
                height={1024}
                fetchPriority="high"
                decoding="async"
                draggable={false}
                className="absolute bottom-0 left-1/2 h-full w-auto max-w-none -translate-x-1/2 select-none object-contain drop-shadow-[0_24px_30px_rgba(0,0,0,0.35)]"
                style={{
                  maskImage: 'linear-gradient(to bottom, #000 82%, transparent 100%)',
                  WebkitMaskImage: 'linear-gradient(to bottom, #000 82%, transparent 100%)',
                }}
              />
            </div>

            {/* mini live phone: still swipeable */}
            <div className="absolute -left-4 bottom-10 z-30 hidden origin-bottom-left scale-[0.42] sm:block xl:-left-12 xl:scale-[0.46]">
              <PhoneMockup slides={slides} tilt={false} showDots={false} autoPlay={3800} />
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
