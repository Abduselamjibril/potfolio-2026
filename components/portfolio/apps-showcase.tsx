'use client'

import { useMemo, useState } from 'react'
import { Hand, Smartphone } from 'lucide-react'
import { Reveal } from '@/components/fx/reveal'
import { MagneticButton } from '@/components/fx/magnetic'
import { PlayStoreIcon } from '@/components/fx/icons'
import { apps } from '@/lib/apps-data'
import { cn } from '@/lib/utils'
import { PhoneMockup } from './phone-mockup'
import { SectionHeading } from './section-heading'

export function AppsShowcase() {
  const [active, setActive] = useState(0)
  const [screen, setScreen] = useState(0)
  const app = apps[active]
  const slides = useMemo(() => app.screens.map((s) => ({ app, screen: s })), [app])

  const select = (i: number) => {
    setActive(i)
    setScreen(0)
  }

  return (
    <section id="work" className="relative overflow-hidden px-5 py-28 md:px-8 md:py-36">
      <div className="mx-auto max-w-7xl">
        <SectionHeading
          index="02"
          eyebrow="Live app mocks"
          title={
            <>
              Apps I&apos;ve built, <em>in your hand.</em>
            </>
          }
          description="Pick an app, then swipe the phone screen or use the arrows. Every screen is a live, interactive preview: try the play button."
          aside={
            <div className="inline-flex items-center gap-2 rounded-full border border-line bg-panel px-4 py-2 text-xs text-fg-muted">
              <Hand className="h-4 w-4 text-brand" aria-hidden="true" /> Drag · Swipe · Tap
            </div>
          }
        />

        <div className="grid items-center gap-10 lg:grid-cols-12 lg:gap-12">
          {/* selector + details */}
          <div className="order-2 lg:order-1 lg:col-span-5">
            <Reveal className="grid grid-cols-2 gap-2">
              {apps.map((a, i) => (
                <button
                  key={a.id}
                  type="button"
                  onClick={() => select(i)}
                  aria-pressed={i === active}
                  className={cn(
                    'group relative flex items-center gap-2.5 overflow-hidden rounded-2xl border p-2.5 text-left transition-all duration-300',
                    i === active ? 'border-transparent bg-fg text-ink shadow-lg' : 'border-line bg-panel text-fg hover:border-line-strong',
                  )}
                >
                  <span
                    className="flex h-9 w-9 shrink-0 items-center justify-center overflow-hidden rounded-xl font-display text-[11px] font-extrabold text-white transition-transform duration-500 group-hover:rotate-[-10deg]"
                    style={{ background: a.logo ? a.theme.bg : a.theme.primary }}
                  >
                    {a.logo ? (
                      <img
                        src={a.logo}
                        alt={`${a.name} logo`}
                        className={cn('h-full w-full', a.logo.endsWith('.png') ? 'object-contain p-1.5' : 'object-cover')}
                      />
                    ) : (
                      a.mark
                    )}
                  </span>
                  <span className="min-w-0">
                    <span className="block truncate text-[13px] font-semibold">{a.name}</span>
                    <span className={cn('block truncate text-[10.5px]', i === active ? 'opacity-60' : 'text-fg-dim')}>{a.category}</span>
                  </span>
                </button>
              ))}
            </Reveal>

            <div key={app.id} className="mt-6 rounded-[1.75rem] border border-line bg-panel p-6 md:p-7" style={{ animation: 'modal-in 0.6s cubic-bezier(0.16,1,0.3,1) both' }}>
              <div className="flex items-center gap-3">
                <span className="h-2.5 w-2.5 rounded-full" style={{ background: app.theme.primary, boxShadow: `0 0 14px ${app.theme.primary}` }} />
                <p className="font-mono text-[11px] uppercase tracking-[0.25em] text-fg-dim">{app.category}</p>
              </div>
              <h3 className="mt-3 text-3xl font-bold text-fg">{app.name}</h3>
              <p className="mt-1 font-script text-2xl" style={{ color: app.theme.primary }}>
                {app.tagline}
              </p>
              <p className="mt-4 leading-relaxed text-fg-muted">{app.description}</p>

              <div className="mt-6 grid grid-cols-3 divide-x divide-line rounded-2xl border border-line">
                {app.stats.map((s) => (
                  <div key={s.label} className="px-3 py-3 text-center">
                    <p className="font-display text-lg font-bold text-fg">{s.value}</p>
                    <p className="text-[11px] text-fg-dim">{s.label}</p>
                  </div>
                ))}
              </div>

              <div className="mt-5 flex flex-wrap gap-1.5">
                {app.stack.map((t) => (
                  <span key={t} className="rounded-full border border-line px-3 py-1 font-mono text-[11px] text-fg-muted">
                    {t}
                  </span>
                ))}
              </div>

              {app.link && (
                <div className="mt-6">
                  <MagneticButton href={app.link} external icon={<PlayStoreIcon className="h-4 w-4" />}>
                    Get it on Google Play
                  </MagneticButton>
                </div>
              )}
            </div>
          </div>

          {/* stage */}
          <Reveal variant="scale" className="relative order-1 lg:order-2 lg:col-span-7">
            <div data-anim className="relative flex min-h-[640px] flex-col items-center justify-center overflow-hidden rounded-[2.5rem] border border-line py-12 md:min-h-[720px]">
              <div
                aria-hidden="true"
                className="absolute inset-0 transition-[background] duration-700"
                style={{
                  background: `radial-gradient(60% 55% at 50% 45%, color-mix(in oklab, ${app.theme.primary} 38%, transparent), transparent 70%), radial-gradient(40% 40% at 80% 90%, color-mix(in oklab, ${app.theme.secondary} 22%, transparent), transparent 70%)`,
                }}
              />
              <div className="absolute inset-0 bg-grid opacity-60 mask-radial" aria-hidden="true" />
              <p
                aria-hidden="true"
                className="pointer-events-none absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 select-none whitespace-nowrap font-display text-[clamp(4rem,13vw,10rem)] font-black leading-none text-fg/[0.04]"
              >
                {app.name}
              </p>

              {/* screen tabs */}
              <div className="relative z-10 mb-8 flex flex-wrap justify-center gap-1 rounded-full border border-line bg-panel p-1">
                {app.screens.map((s, i) => (
                  <button
                    key={s.label}
                    type="button"
                    onClick={() => setScreen(i)}
                    className={cn(
                      'rounded-full px-3.5 py-1.5 text-xs font-medium transition-all duration-300',
                      i === screen ? 'text-white shadow' : 'text-fg-muted hover:text-fg',
                    )}
                    style={i === screen ? { background: app.theme.primary } : undefined}
                  >
                    {s.label}
                  </button>
                ))}
              </div>

              <PhoneMockup key={app.id} slides={slides} index={screen} onIndexChange={setScreen} autoPlay={3800} className="relative z-10" />

              <div className="absolute bottom-5 left-5 z-10 hidden items-center gap-2 rounded-full border border-line bg-panel px-3 py-1.5 text-[11px] text-fg-muted md:flex">
                <Smartphone className="h-3.5 w-3.5 text-brand" aria-hidden="true" />
                {screen + 1} / {app.screens.length} · {app.screens[screen]?.label}
              </div>
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  )
}
