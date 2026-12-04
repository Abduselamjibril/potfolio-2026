'use client'

import {
  useCallback,
  useEffect,
  useRef,
  useState,
  type CSSProperties,
  type PointerEvent as ReactPointerEvent,
} from 'react'
import {
  Activity,
  BatteryFull,
  Bell,
  BookOpen,
  Bookmark,
  CalendarDays,
  ChevronDown,
  ChevronLeft,
  ChevronRight,
  Circle,
  Clapperboard,
  Compass,
  Film,
  GraduationCap,
  Headphones,
  Heart,
  HeartHandshake,
  Home,
  Library,
  MapPin,
  MessageCircle,
  Moon,
  MoreHorizontal,
  Pause,
  Play,
  Plus,
  Radio,
  Repeat,
  Search,
  Settings,
  ShieldCheck,
  Shuffle,
  Signal,
  SkipBack,
  SkipForward,
  Sparkles,
  Ticket,
  User,
  Wifi,
  type LucideIcon,
} from 'lucide-react'
import type { AppShowcase, MockScreen } from '@/lib/apps-data'
import { cn } from '@/lib/utils'

export interface Slide {
  app: AppShowcase
  screen: MockScreen
}

/* ------------------------------------------------------------------ */
/*  Helpers                                                            */
/* ------------------------------------------------------------------ */

const tabIcons: Record<string, LucideIcon> = {
  Home, Library, Deen: Moon, Shorts: Clapperboard, Profile: User, Me: User,
  Movies: Film, Service: Sparkles, Khadim: MapPin, Iqra: BookOpen, Settings,
  Live: Radio, Tickets: Ticket, Donate: HeartHandshake, Courses: GraduationCap,
  Audio: Headphones, Saved: Bookmark, Explore: Compass, Chat: MessageCircle,
  Today: CalendarDays, Vitals: Activity, Risk: ShieldCheck,
}

const art = (i: number): CSSProperties => {
  const list = [
    'radial-gradient(120% 90% at 20% 10%, color-mix(in oklab, var(--a-primary) 85%, #fff 15%), color-mix(in oklab, var(--a-primary) 35%, #000) 70%)',
    'linear-gradient(160deg, var(--a-secondary), color-mix(in oklab, var(--a-secondary) 25%, #000))',
    'linear-gradient(135deg, color-mix(in oklab, var(--a-primary) 55%, var(--a-secondary)), #0b0b0e)',
    'radial-gradient(circle at 70% 30%, color-mix(in oklab, var(--a-secondary) 70%, #fff 10%), color-mix(in oklab, var(--a-primary) 40%, #000) 75%)',
    'linear-gradient(200deg, color-mix(in oklab, var(--a-primary) 70%, #000), color-mix(in oklab, var(--a-secondary) 50%, #000))',
  ]
  return { background: list[i % list.length] }
}

/** Decorative wave lines layered on artwork (echoes the iNaya brand waves) */
function Waves({ className }: { className?: string }) {
  return (
    <svg viewBox="0 0 200 100" preserveAspectRatio="none" className={cn('absolute inset-0 h-full w-full opacity-30', className)} aria-hidden="true">
      {Array.from({ length: 7 }).map((_, i) => (
        <path
          key={i}
          d={`M0 ${60 + i * 3} C 50 ${20 + i * 6}, 100 ${100 - i * 4}, 200 ${40 + i * 5}`}
          fill="none"
          stroke="white"
          strokeWidth="0.6"
        />
      ))}
    </svg>
  )
}

function Mark({ app, size = 24 }: { app: AppShowcase; size?: number }) {
  return (
    <div
      className="flex shrink-0 items-center justify-center overflow-hidden font-display font-extrabold"
      style={{
        width: size,
        height: size,
        borderRadius: size * 0.3,
        background: app.logo ? 'var(--a-bg)' : 'var(--a-primary)',
        color: 'var(--a-on)',
        fontSize: size * 0.4,
      }}
    >
      {app.logo ? (
        <img
          src={app.logo}
          alt={`${app.name} logo`}
          className={cn('h-full w-full', app.logo.endsWith('.png') ? 'object-contain p-1' : 'object-cover')}
        />
      ) : (
        app.mark
      )}
    </div>
  )
}

function StatusBar() {
  return (
    <div className="pointer-events-none absolute inset-x-0 top-0 z-30 flex h-10 items-center justify-between px-7 pt-1 text-[11px] font-semibold" style={{ color: 'var(--a-text)' }}>
      <span>9:41</span>
      <span className="flex items-center gap-1">
        <Signal className="h-3 w-3" strokeWidth={2.5} />
        <Wifi className="h-3 w-3" strokeWidth={2.5} />
        <BatteryFull className="h-3.5 w-3.5" strokeWidth={2} />
      </span>
    </div>
  )
}

function TabBar({ tabs }: { tabs: string[] }) {
  return (
    <div
      className="absolute inset-x-0 bottom-0 z-20 flex h-[60px] items-start justify-around px-2 pt-2"
      style={{ background: 'var(--a-surface)', borderTop: '1px solid color-mix(in oklab, var(--a-text) 8%, transparent)' }}
    >
      {tabs.map((t, i) => {
        const Icon = tabIcons[t] ?? Circle
        return (
          <div key={t} className="flex flex-col items-center gap-0.5" style={{ color: i === 0 ? 'var(--a-primary)' : 'var(--a-muted)' }}>
            <Icon className="h-[15px] w-[15px]" strokeWidth={i === 0 ? 2.4 : 1.8} />
            <span className="text-[8px] font-medium">{t}</span>
          </div>
        )
      })}
    </div>
  )
}

const split = (s: string) => {
  const [a, b] = s.split('|')
  return [a, b ?? ''] as const
}

/* ------------------------------------------------------------------ */
/*  Screen layouts                                                     */
/* ------------------------------------------------------------------ */

function SplashScreen({ app, s }: { app: AppShowcase; s: MockScreen }) {
  return (
    <div className="relative h-full overflow-hidden" style={{ background: 'linear-gradient(180deg, color-mix(in oklab, var(--a-primary) 45%, var(--a-bg)) 0%, var(--a-bg) 78%)' }}>
      <div className="absolute inset-0 grid grid-cols-3 gap-1.5 p-1.5 opacity-25">
        {Array.from({ length: 18 }).map((_, i) => (
          <div key={i} className="aspect-[3/4] rounded-lg" style={art(i)} />
        ))}
      </div>
      <Waves className="top-[35%] h-1/3 opacity-25" />
      <div className="absolute inset-0" style={{ background: 'linear-gradient(180deg, transparent 0%, color-mix(in oklab, var(--a-bg) 60%, transparent) 40%, var(--a-bg) 72%)' }} />

      <div className="relative flex h-full flex-col items-center px-6 pt-24 text-center">
        <div className="rounded-[22px] p-1.5 shadow-2xl" style={{ background: 'color-mix(in oklab, var(--a-text) 12%, transparent)' }}>
          <Mark app={app} size={62} />
        </div>
        <p className="mt-3 font-display text-[19px] font-extrabold" style={{ color: 'var(--a-text)' }}>
          {app.name}
        </p>
        <p className="mt-0.5 text-[8.5px] uppercase tracking-[0.4em]" style={{ color: 'var(--a-muted)' }}>
          {app.tagline}
        </p>

        <div className="mt-auto w-full pb-10">
          <p className="font-display text-[19px] font-extrabold uppercase leading-[1.1]" style={{ color: 'var(--a-text)' }}>
            {s.title}
          </p>
          <p className="mx-auto mt-2 max-w-[200px] text-[10px] leading-snug" style={{ color: 'var(--a-secondary)' }}>
            {s.subtitle}
          </p>
          <div className="mt-5 flex h-10 w-full items-center justify-center rounded-full text-[11.5px] font-bold" style={{ background: 'var(--a-primary)', color: 'var(--a-on)' }}>
            {s.cta}
          </div>
          <p className="mt-3 text-[9px]" style={{ color: 'var(--a-muted)' }}>
            Skip for now
          </p>
        </div>
      </div>
    </div>
  )
}

function StreamScreen({ app, s }: { app: AppShowcase; s: MockScreen }) {
  const [heroTitle, heroSub] = (s.subtitle ?? '').split(' · ')
  const rows = s.items ?? []
  return (
    <div className="relative h-full overflow-hidden" style={{ background: 'var(--a-bg)', color: 'var(--a-text)' }}>
      <div className="px-4 pt-11">
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-2">
            <Mark app={app} size={24} />
            <span className="font-display text-[13px] font-bold">{app.name}</span>
          </div>
          <div className="flex gap-1.5">
            {[Search, Bell].map((Icon, i) => (
              <span key={i} className="relative flex h-7 w-7 items-center justify-center rounded-full" style={{ background: 'var(--a-surface)' }}>
                <Icon className="h-3.5 w-3.5" />
                {i === 1 && <span className="absolute right-1.5 top-1.5 h-1.5 w-1.5 rounded-full" style={{ background: 'var(--a-primary)' }} />}
              </span>
            ))}
          </div>
        </div>

        <p className="mt-4 text-[14px] font-bold">{s.title}</p>
        <div className="relative mt-2 h-[168px] overflow-hidden rounded-2xl" style={art(0)}>
          <Waves />
          <div className="absolute -right-10 -top-10 h-36 w-36 rounded-full opacity-50" style={{ background: 'radial-gradient(circle, var(--a-secondary), transparent 65%)' }} />
          <div className="absolute inset-0 bg-gradient-to-t from-black/75 via-black/10 to-transparent" />
          <div className="absolute inset-x-3 bottom-3">
            <p className="font-display text-[24px] font-black leading-none text-white">{heroTitle}</p>
            <p className="mt-1 text-[9px] text-white/70">{heroSub}</p>
            <div className="mt-2.5 flex items-center justify-between">
              <span className="inline-flex h-7 items-center gap-1 rounded-full px-3 text-[9.5px] font-bold" style={{ background: 'var(--a-primary)', color: 'var(--a-on)' }}>
                <Play className="h-3 w-3 fill-current" /> {s.cta}
              </span>
              <span className="flex gap-1">
                {[0, 1, 2, 3].map((d) => (
                  <span key={d} className={cn('h-1 rounded-full', d === 0 ? 'w-3.5' : 'w-1 opacity-50')} style={{ background: d === 0 ? 'var(--a-primary)' : '#fff' }} />
                ))}
              </span>
            </div>
          </div>
        </div>

        <div className="mt-4 flex items-center justify-between">
          <p className="text-[12px] font-bold">{rows[0]}</p>
          <p className="text-[9px] font-semibold" style={{ color: 'var(--a-primary)' }}>See all</p>
        </div>
        {s.circles ? (
          <div className="mt-2 flex gap-3">
            {['Muaz', 'Tewfiq', 'Sualih', 'Amin'].map((n, i) => (
              <div key={n} className="flex flex-col items-center gap-1">
                <div className="rounded-full p-[2px]" style={{ background: 'var(--a-primary)' }}>
                  <div className="h-[46px] w-[46px] rounded-full border-2" style={{ ...art(i + 1), borderColor: 'var(--a-bg)' }} />
                </div>
                <span className="text-[8.5px] font-medium">{n}</span>
              </div>
            ))}
          </div>
        ) : (
          <div className="mt-2 grid grid-cols-3 gap-2">
            {[1, 2, 3].map((i) => (
              <div key={i} className="relative aspect-[3/4] overflow-hidden rounded-xl" style={art(i)}>
                <div className="absolute inset-0 bg-gradient-to-t from-black/50 to-transparent" />
                <div className="absolute bottom-1.5 left-1.5 h-1 w-8 rounded-full bg-white/70" />
              </div>
            ))}
          </div>
        )}

        <div className="mt-3.5 flex items-center justify-between">
          <p className="text-[12px] font-bold">{rows[1]}</p>
          <p className="text-[9px] font-semibold" style={{ color: 'var(--a-primary)' }}>See all</p>
        </div>
        <div className="mt-2 grid grid-cols-2 gap-2">
          {[rows[1], rows[2]].map((label, i) => (
            <div key={i} className="relative h-[58px] overflow-hidden rounded-xl" style={art(i + 3)}>
              <Waves />
              <span className="absolute bottom-1.5 left-2 text-[10px] font-bold text-white">{label}</span>
              <span className="absolute right-1.5 top-1.5 flex h-4 w-4 items-center justify-center rounded-full bg-white/90">
                <Play className="h-2 w-2 fill-black text-black" />
              </span>
            </div>
          ))}
        </div>
      </div>
      <TabBar tabs={app.tabs} />
    </div>
  )
}

function PlayerScreen({ s }: { app: AppShowcase; s: MockScreen }) {
  const [playing, setPlaying] = useState(true)
  return (
    <div className="relative h-full overflow-hidden px-5 pt-11" style={{ background: 'linear-gradient(180deg, color-mix(in oklab, var(--a-primary) 38%, var(--a-bg)) 0%, var(--a-bg) 62%)', color: 'var(--a-text)' }}>
      <div className="flex items-center justify-between">
        <ChevronDown className="h-4 w-4" />
        <span className="text-[8.5px] font-semibold uppercase tracking-[0.25em]" style={{ color: 'var(--a-muted)' }}>Now playing</span>
        <MoreHorizontal className="h-4 w-4" />
      </div>

      <div className="relative mt-5 aspect-square overflow-hidden rounded-[22px] shadow-2xl" style={art(0)}>
        <Waves className="opacity-40" />
        <div className="absolute inset-0 flex items-center justify-center">
          {[0, 1, 2].map((r) => (
            <span
              key={r}
              className="absolute h-20 w-20 rounded-full border border-white/40"
              style={{ animation: playing ? `pulse-ring 2.4s ease-out ${r * 0.8}s infinite` : 'none' }}
            />
          ))}
          <span className="flex h-14 w-14 items-center justify-center rounded-full bg-white/20">
            <Headphones className="h-6 w-6 text-white" />
          </span>
        </div>
        <div className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-black/60 to-transparent p-3">
          <p className="font-display text-[15px] font-black leading-tight text-white">{s.title}</p>
        </div>
      </div>

      <div className="mt-4 flex items-start justify-between gap-2">
        <div className="min-w-0">
          <p className="truncate text-[13.5px] font-bold">{s.title}</p>
          <p className="text-[10px]" style={{ color: 'var(--a-muted)' }}>{s.subtitle}</p>
        </div>
        <div className="flex h-6 items-end gap-[2px]" aria-hidden="true">
          {[0, 1, 2, 3].map((b) => (
            <span
              key={b}
              className="w-[3px] rounded-full animate-eq"
              style={{ height: '100%', background: 'var(--a-primary)', animationDelay: `${b * 0.15}s`, animationPlayState: playing ? 'running' : 'paused' }}
            />
          ))}
        </div>
      </div>

      <div className="mt-3">
        <div className="h-1 overflow-hidden rounded-full" style={{ background: 'color-mix(in oklab, var(--a-text) 15%, transparent)' }}>
          <div
            className="h-full w-full origin-left rounded-full"
            style={{ background: 'var(--a-primary)', animation: 'progress 40s linear infinite', animationPlayState: playing ? 'running' : 'paused' }}
          />
        </div>
        <div className="mt-1 flex justify-between text-[8.5px] tabular-nums" style={{ color: 'var(--a-muted)' }}>
          <span>1:57</span>
          <span>-8:45</span>
        </div>
      </div>

      <div className="mt-3 flex items-center justify-between px-1">
        <Shuffle className="h-3.5 w-3.5" style={{ color: 'var(--a-muted)' }} />
        <SkipBack className="h-5 w-5 fill-current" />
        <button
          type="button"
          onPointerDown={(e) => e.stopPropagation()}
          onClick={() => setPlaying((p) => !p)}
          aria-label={playing ? 'Pause preview' : 'Play preview'}
          className="flex h-14 w-14 items-center justify-center rounded-full shadow-lg transition-transform active:scale-90"
          style={{ background: 'var(--a-primary)', color: 'var(--a-on)' }}
        >
          {playing ? <Pause className="h-5 w-5 fill-current" /> : <Play className="ml-0.5 h-5 w-5 fill-current" />}
        </button>
        <SkipForward className="h-5 w-5 fill-current" />
        <Repeat className="h-3.5 w-3.5" style={{ color: 'var(--a-muted)' }} />
      </div>

      <div className="mt-4 flex h-8 items-end justify-center gap-[3px]" aria-hidden="true">
        {/* 3 animated groups (3 GPU layers) instead of 28 individually animated bars */}
        {[0, 1, 2].map((g) => (
          <span
            key={g}
            className="flex h-full items-end gap-[3px] animate-eq"
            style={{
              animationDelay: `${g * 0.18}s`,
              animationDuration: `${0.9 + g * 0.25}s`,
              animationPlayState: playing ? 'running' : 'paused',
            }}
          >
            {Array.from({ length: 9 }).map((_, i) => (
              <span
                key={i}
                className="w-[3px] rounded-full"
                style={{ height: `${30 + (((g * 9 + i) * 37) % 70)}%`, background: 'color-mix(in oklab, var(--a-primary) 70%, transparent)' }}
              />
            ))}
          </span>
        ))}
      </div>
    </div>
  )
}

function ListScreen({ app, s }: { app: AppShowcase; s: MockScreen }) {
  return (
    <div className="relative h-full overflow-hidden" style={{ background: 'var(--a-bg)', color: 'var(--a-text)' }}>
      <div className="px-4 pt-11">
        <div className="flex items-center justify-between">
          <p className="font-display text-[18px] font-extrabold">{s.title}</p>
          <span className="flex h-7 w-7 items-center justify-center rounded-full" style={{ background: 'var(--a-surface)' }}>
            <Plus className="h-3.5 w-3.5" />
          </span>
        </div>
        <div className="mt-3 flex h-9 items-center gap-2 rounded-xl px-3 text-[10px]" style={{ background: 'var(--a-surface)', color: 'var(--a-muted)' }}>
          <Search className="h-3.5 w-3.5" /> Search
        </div>
        <div className="no-scrollbar mt-3 flex gap-1.5 overflow-hidden">
          {['All', 'This week', 'Popular', 'Nearby'].map((c, i) => (
            <span
              key={c}
              className="shrink-0 rounded-full px-3 py-1 text-[9px] font-semibold"
              style={i === 0 ? { background: 'var(--a-primary)', color: 'var(--a-on)' } : { background: 'var(--a-surface)', color: 'var(--a-muted)' }}
            >
              {c}
            </span>
          ))}
        </div>

        <div className="mt-3 space-y-2">
          {(s.items ?? []).map((item, i) => {
            const [title, meta] = split(item)
            return (
              <div key={item} className="flex items-center gap-2.5 rounded-2xl p-2" style={{ background: 'var(--a-surface)' }}>
                <div className="relative h-12 w-12 shrink-0 overflow-hidden rounded-xl" style={art(i)}>
                  <Waves />
                </div>
                <div className="min-w-0 flex-1">
                  <p className="truncate text-[11px] font-semibold">{title}</p>
                  <p className="truncate text-[9px]" style={{ color: 'var(--a-muted)' }}>{meta}</p>
                </div>
                <span className="rounded-full px-2.5 py-1 text-[8.5px] font-bold" style={{ background: 'color-mix(in oklab, var(--a-primary) 18%, transparent)', color: 'var(--a-primary)' }}>
                  {s.cta ?? 'Open'}
                </span>
              </div>
            )
          })}
        </div>

        <div className="mt-3 rounded-2xl p-3" style={art(2)}>
          <p className="text-[10px] font-bold text-white">{app.tagline}</p>
          <p className="mt-0.5 text-[8.5px] text-white/70">Personalised picks refresh daily</p>
        </div>
      </div>
      <TabBar tabs={app.tabs} />
    </div>
  )
}

function DashboardScreen({ app, s }: { app: AppShowcase; s: MockScreen }) {
  const items = s.items ?? []
  const stats = items.slice(2).map(split)
  const bars = [42, 68, 55, 80, 62, 92, 74]
  return (
    <div className="relative h-full overflow-hidden" style={{ background: 'var(--a-bg)', color: 'var(--a-text)' }}>
      <div className="px-4 pt-11">
        <div className="flex items-center justify-between">
          <div>
            <p className="text-[9.5px]" style={{ color: 'var(--a-muted)' }}>Good morning 👋</p>
            <p className="font-display text-[15px] font-extrabold">{s.title}</p>
          </div>
          <Mark app={app} size={28} />
        </div>

        <div className="relative mt-3 overflow-hidden rounded-3xl p-4" style={{ background: 'linear-gradient(135deg, var(--a-primary), color-mix(in oklab, var(--a-primary) 55%, #000))', color: 'var(--a-on)' }}>
          <Waves />
          <p className="relative text-[9px] opacity-80">{s.subtitle}</p>
          <div className="relative mt-1 flex items-end justify-between">
            <div>
              <p className="font-display text-[24px] font-black leading-none">{items[0]}</p>
              <p className="mt-1 text-[8.5px] opacity-80">{items[1]}</p>
            </div>
            <svg viewBox="0 0 40 40" className="h-14 w-14 -rotate-90" aria-hidden="true">
              <circle cx="20" cy="20" r="16" fill="none" stroke="currentColor" strokeOpacity="0.25" strokeWidth="4" />
              <circle cx="20" cy="20" r="16" fill="none" stroke="currentColor" strokeWidth="4" strokeLinecap="round" strokeDasharray="100" strokeDashoffset="30" pathLength="100" />
            </svg>
          </div>
        </div>

        <div className="mt-2.5 grid grid-cols-2 gap-2">
          {stats.map(([label, value]) => (
            <div key={label} className="rounded-2xl p-2.5" style={{ background: 'var(--a-surface)', boxShadow: '0 1px 0 color-mix(in oklab, var(--a-text) 6%, transparent)' }}>
              <p className="text-[8.5px]" style={{ color: 'var(--a-muted)' }}>{label}</p>
              <p className="mt-0.5 text-[13px] font-bold">{value}</p>
            </div>
          ))}
        </div>

        <div className="mt-2.5 rounded-2xl p-3" style={{ background: 'var(--a-surface)' }}>
          <div className="flex items-center justify-between">
            <p className="text-[10px] font-bold">This week</p>
            <p className="text-[8.5px]" style={{ color: 'var(--a-muted)' }}>+12%</p>
          </div>
          <div className="mt-2 flex h-16 items-end gap-1.5">
            {bars.map((h, i) => (
              <div key={i} className="flex h-full flex-1 flex-col items-center justify-end gap-1">
                <div
                  className="w-full min-h-0 rounded-md"
                  style={{ height: `${h}%`, background: i === 5 ? 'var(--a-primary)' : 'color-mix(in oklab, var(--a-primary) 25%, transparent)' }}
                />
                <span className="text-[7px]" style={{ color: 'var(--a-muted)' }}>{'MTWTFSS'[i]}</span>
              </div>
            ))}
          </div>
        </div>

        <div className="mt-2.5 flex h-9 items-center justify-center rounded-full text-[10.5px] font-bold" style={{ background: 'var(--a-primary)', color: 'var(--a-on)' }}>
          {s.cta}
        </div>
      </div>
      <TabBar tabs={app.tabs} />
    </div>
  )
}

function DetailScreen({ s }: { app: AppShowcase; s: MockScreen }) {
  const chips = (s.subtitle ?? '').split(' · ')
  return (
    <div className="relative h-full overflow-hidden" style={{ background: 'var(--a-bg)', color: 'var(--a-text)' }}>
      <div className="relative h-[52%] overflow-hidden" style={art(0)}>
        <Waves className="opacity-40" />
        <div className="absolute -left-16 top-4 h-52 w-52 rounded-full opacity-60" style={{ background: 'radial-gradient(circle, var(--a-secondary), transparent 65%)' }} />
        <div className="absolute inset-0" style={{ background: 'linear-gradient(180deg, transparent 35%, var(--a-bg) 100%)' }} />
        <div className="absolute inset-x-4 top-11 flex justify-between">
          <span className="flex h-7 w-7 items-center justify-center rounded-full bg-black/40 text-white"><ChevronLeft className="h-4 w-4" /></span>
          <span className="flex h-7 w-7 items-center justify-center rounded-full bg-black/40 text-white"><Bookmark className="h-3.5 w-3.5" /></span>
        </div>
        {s.live && (
          <span className="absolute left-4 top-[84px] inline-flex items-center gap-1 rounded-md bg-red-600 px-1.5 py-0.5 text-[8.5px] font-bold text-white">
            <span className="h-1.5 w-1.5 animate-pulse rounded-full bg-white" /> LIVE
          </span>
        )}
        <span className="absolute left-1/2 top-[44%] flex h-14 w-14 -translate-x-1/2 -translate-y-1/2 items-center justify-center rounded-full bg-white/25 text-white">
          <Play className="ml-0.5 h-6 w-6 fill-current" />
        </span>
      </div>

      <div className="relative -mt-10 px-5">
        <div className="flex flex-wrap gap-1">
          {chips.map((c) => (
            <span key={c} className="rounded-md px-1.5 py-0.5 text-[8.5px] font-semibold" style={{ background: 'var(--a-surface)', color: 'var(--a-muted)' }}>{c}</span>
          ))}
        </div>
        <p className="mt-2 font-display text-[21px] font-black leading-tight">{s.title}</p>
        <div className="mt-3 flex gap-2">
          <span className="flex h-10 flex-1 items-center justify-center gap-1.5 rounded-full text-[11px] font-bold" style={{ background: 'var(--a-primary)', color: 'var(--a-on)' }}>
            <Play className="h-3.5 w-3.5 fill-current" /> {s.cta}
          </span>
          <span className="flex h-10 w-10 items-center justify-center rounded-full" style={{ background: 'var(--a-surface)' }}>
            <Heart className="h-4 w-4" />
          </span>
        </div>
        <div className="mt-3 space-y-1.5">
          {[100, 92, 64].map((w) => (
            <div key={w} className="h-1.5 rounded-full" style={{ width: `${w}%`, background: 'color-mix(in oklab, var(--a-text) 12%, transparent)' }} />
          ))}
        </div>
        {s.live ? (
          <div className="mt-3 space-y-1.5">
            {['Mashallah, beautiful voice 🔥', 'Watching from Adama!', 'Can we get an encore?'].map((m, i) => (
              <div key={m} className="flex items-center gap-1.5">
                <span className="h-5 w-5 shrink-0 rounded-full" style={art(i + 1)} />
                <span className="rounded-xl px-2 py-1 text-[9px]" style={{ background: 'var(--a-surface)' }}>{m}</span>
              </div>
            ))}
          </div>
        ) : (
          <>
            <p className="mt-3 text-[11px] font-bold">Episodes</p>
            <div className="mt-1.5 grid grid-cols-3 gap-1.5">
              {[1, 2, 3].map((i) => (
                <div key={i} className="relative aspect-video overflow-hidden rounded-lg" style={art(i)}>
                  <span className="absolute bottom-1 left-1 text-[7.5px] font-bold text-white">EP {i}</span>
                </div>
              ))}
            </div>
          </>
        )}
      </div>
    </div>
  )
}

function ScreenRenderer({ app, screen }: Slide) {
  const t = app.theme
  const vars = {
    '--a-bg': t.bg,
    '--a-surface': t.surface,
    '--a-primary': t.primary,
    '--a-secondary': t.secondary,
    '--a-text': t.text,
    '--a-muted': t.muted,
    '--a-on': t.onPrimary,
  } as CSSProperties

  if (screen.image) {
    return (
      <div className="relative h-full w-full" style={vars}>
        <img src={screen.image} alt={`${app.name} ${screen.label} screen`} className="h-full w-full object-cover" draggable={false} />
      </div>
    )
  }

  const props = { app, s: screen }
  return (
    <div className="relative h-full w-full select-none font-sans" style={vars}>
      <StatusBar />
      {screen.kind === 'splash' && <SplashScreen {...props} />}
      {screen.kind === 'stream' && <StreamScreen {...props} />}
      {screen.kind === 'player' && <PlayerScreen {...props} />}
      {screen.kind === 'list' && <ListScreen {...props} />}
      {screen.kind === 'dashboard' && <DashboardScreen {...props} />}
      {screen.kind === 'detail' && <DetailScreen {...props} />}
    </div>
  )
}

/* ------------------------------------------------------------------ */
/*  Phone                                                              */
/* ------------------------------------------------------------------ */

interface PhoneProps {
  slides: Slide[]
  index?: number
  onIndexChange?: (i: number) => void
  autoPlay?: number
  className?: string
  tilt?: boolean
  showDots?: boolean
  size?: 'md' | 'lg'
}

export function PhoneMockup({
  slides,
  index: controlled,
  onIndexChange,
  autoPlay = 4200,
  className,
  tilt = true,
  showDots = true,
  size = 'md',
}: PhoneProps) {
  const [internal, setInternal] = useState(0)
  const index = controlled ?? internal
  const count = slides.length

  const setIndex = useCallback(
    (i: number) => {
      const next = ((i % count) + count) % count
      if (controlled === undefined) setInternal(next)
      onIndexChange?.(next)
    },
    [controlled, count, onIndexChange],
  )

  const wrapRef = useRef<HTMLDivElement>(null)
  const frameRef = useRef<HTMLDivElement>(null)
  const trackRef = useRef<HTMLDivElement>(null)
  const drag = useRef<{ x: number; id: number; captured: boolean; dx: number } | null>(null)
  const [dragging, setDragging] = useState(false)
  const [hovered, setHovered] = useState(false)
  const [inView, setInView] = useState(false)

  // autoplay only while visible & idle
  useEffect(() => {
    const el = wrapRef.current
    if (!el) return
    const io = new IntersectionObserver(([e]) => setInView(e.isIntersecting), { threshold: 0.3 })
    io.observe(el)
    return () => io.disconnect()
  }, [])

  useEffect(() => {
    if (!autoPlay || hovered || dragging || !inView || count < 2) return
    const t = setTimeout(() => setIndex(index + 1), autoPlay)
    return () => clearTimeout(t)
  }, [autoPlay, hovered, dragging, inView, index, count, setIndex])

  // 3D tilt
  useEffect(() => {
    const wrap = wrapRef.current
    const frame = frameRef.current
    if (!tilt || !wrap || !frame) return
    if (!window.matchMedia('(hover: hover) and (pointer: fine)').matches) return
    let raf = 0
    let rect: DOMRect | null = null
    let px = 0
    let py = 0
    const apply = () => {
      raf = 0
      frame.style.transform = `rotateY(${px * 14}deg) rotateX(${-py * 10}deg)`
    }
    const enter = () => {
      rect = wrap.getBoundingClientRect()
    }
    const move = (e: PointerEvent) => {
      if (drag.current || e.pointerType !== 'mouse') return
      if (!rect) rect = wrap.getBoundingClientRect()
      px = (e.clientX - rect.left) / rect.width - 0.5
      py = (e.clientY - rect.top) / rect.height - 0.5
      if (!raf) raf = requestAnimationFrame(apply)
    }
    const leave = () => {
      cancelAnimationFrame(raf)
      raf = 0
      rect = null
      frame.style.transform = 'rotateY(0deg) rotateX(0deg)'
    }
    wrap.addEventListener('pointerenter', enter)
    wrap.addEventListener('pointermove', move, { passive: true })
    wrap.addEventListener('pointerleave', leave)
    return () => {
      cancelAnimationFrame(raf)
      wrap.removeEventListener('pointerenter', enter)
      wrap.removeEventListener('pointermove', move)
      wrap.removeEventListener('pointerleave', leave)
    }
  }, [tilt])

  const onPointerDown = (e: ReactPointerEvent<HTMLDivElement>) => {
    if (e.button !== 0) return
    drag.current = { x: e.clientX, id: e.pointerId, captured: false, dx: 0 }
  }
  const onPointerMove = (e: ReactPointerEvent<HTMLDivElement>) => {
    const d = drag.current
    if (!d) return
    let delta = e.clientX - d.x
    if (!d.captured && Math.abs(delta) > 6) {
      d.captured = true
      setDragging(true)
      e.currentTarget.setPointerCapture(d.id)
    }
    if (!d.captured) return
    if ((index === 0 && delta > 0) || (index === count - 1 && delta < 0)) delta *= 0.35
    d.dx = delta
    // follow the finger with a direct transform write: no React render per move
    const track = trackRef.current
    if (track) {
      track.style.transition = 'none'
      track.style.transform = `translate3d(calc(${-index * 100}% + ${delta}px), 0, 0)`
    }
  }
  const endDrag = () => {
    const d = drag.current
    drag.current = null
    if (!d?.captured) return
    const next = d.dx < -50 ? index + 1 : d.dx > 50 ? index - 1 : index
    const wrapped = ((next % count) + count) % count
    const track = trackRef.current
    if (track) {
      track.style.transition = ''
      track.style.transform = `translate3d(${-wrapped * 100}%, 0, 0)`
    }
    if (wrapped !== index) setIndex(wrapped)
    setDragging(false)
  }

  const current = slides[index]

  return (
    <div className={cn('relative flex flex-col items-center', className)}>
      <div ref={wrapRef} className="relative [perspective:1400px]" onPointerEnter={() => setHovered(true)} onPointerLeave={() => setHovered(false)}>
        <div
          ref={frameRef}
          className={cn(
            'relative aspect-[9/19.5] rounded-[3.1rem] p-[10px] transition-transform duration-500 ease-out [transform-style:preserve-3d]',
            size === 'lg' ? 'w-[268px] sm:w-[300px]' : 'w-[250px] sm:w-[276px]',
          )}
          style={{
            background: 'linear-gradient(145deg, #4a4a52 0%, #18181b 30%, #2c2c31 65%, #0f0f11 100%)',
            boxShadow:
              '0 0 0 1px rgba(255,255,255,0.08), inset 0 0 0 1.5px rgba(255,255,255,0.12), 0 30px 50px -24px rgba(0,0,0,0.5)',
          }}
        >
          {/* hardware buttons */}
          <span className="absolute -left-[3px] top-[96px] h-6 w-[3px] rounded-l-sm bg-[#2b2b30]" aria-hidden="true" />
          <span className="absolute -left-[3px] top-[134px] h-11 w-[3px] rounded-l-sm bg-[#2b2b30]" aria-hidden="true" />
          <span className="absolute -left-[3px] top-[186px] h-11 w-[3px] rounded-l-sm bg-[#2b2b30]" aria-hidden="true" />
          <span className="absolute -right-[3px] top-[150px] h-16 w-[3px] rounded-r-sm bg-[#2b2b30]" aria-hidden="true" />

          <div
            className="relative h-full w-full cursor-grab touch-pan-y overflow-hidden rounded-[2.5rem] bg-black active:cursor-grabbing"
            onPointerDown={onPointerDown}
            onPointerMove={onPointerMove}
            onPointerUp={endDrag}
            onPointerCancel={endDrag}
            role="region"
            aria-roledescription="carousel"
            aria-label={`${current.app.name} app preview`}
            onKeyDown={(e) => {
              if (e.key === 'ArrowRight') setIndex(index + 1)
              if (e.key === 'ArrowLeft') setIndex(index - 1)
            }}
            tabIndex={0}
          >
            {/* dynamic island */}
            <div className="absolute left-1/2 top-2.5 z-40 h-[24px] w-[84px] -translate-x-1/2 rounded-full bg-black" aria-hidden="true">
              <span className="absolute right-3 top-1/2 h-2 w-2 -translate-y-1/2 rounded-full bg-[#1b1b2b] ring-1 ring-white/5" />
            </div>

            <div
              ref={trackRef}
              className="flex h-full transition-transform duration-[650ms] ease-[cubic-bezier(0.22,1,0.36,1)] will-change-transform"
              style={{ transform: `translate3d(${-index * 100}%, 0, 0)` }}
            >
              {slides.map((slide, i) => (
                <div
                  key={`${slide.app.id}-${i}`}
                  className="h-full w-full shrink-0"
                  aria-hidden={i !== index}
                  {...(i !== index || !inView ? { 'data-slide-hidden': '' } : {})}
                >
                  <ScreenRenderer {...slide} />
                </div>
              ))}
            </div>

            {/* home indicator + glass glare */}
            <div className="pointer-events-none absolute bottom-1.5 left-1/2 z-40 h-1 w-24 -translate-x-1/2 rounded-full bg-white/60 mix-blend-difference" aria-hidden="true" />
            <div
              className="pointer-events-none absolute inset-0 z-40 rounded-[2.5rem]"
              style={{ background: 'linear-gradient(125deg, rgba(255,255,255,0.14) 0%, rgba(255,255,255,0.03) 28%, transparent 45%)' }}
              aria-hidden="true"
            />
          </div>
        </div>
      </div>

      {showDots && count > 1 && (
        <div className="mt-6 flex items-center gap-3">
          <button
            type="button"
            onClick={() => setIndex(index - 1)}
            aria-label="Previous screen"
            className="flex h-8 w-8 items-center justify-center rounded-full border border-line bg-panel text-fg transition-colors hover:border-brand/50"
          >
            <ChevronLeft className="h-4 w-4" aria-hidden="true" />
          </button>
          <div className="flex items-center gap-1.5">
            {slides.map((s, i) => (
              <button
                key={i}
                type="button"
                onClick={() => setIndex(i)}
                aria-label={`Show ${s.app.name} ${s.screen.label}`}
                aria-current={i === index}
                className={cn('h-1.5 rounded-full transition-all duration-500', i === index ? 'w-7 bg-brand' : 'w-1.5 bg-fg/20 hover:bg-fg/40')}
              />
            ))}
          </div>
          <button
            type="button"
            onClick={() => setIndex(index + 1)}
            aria-label="Next screen"
            className="flex h-8 w-8 items-center justify-center rounded-full border border-line bg-panel text-fg transition-colors hover:border-brand/50"
          >
            <ChevronRight className="h-4 w-4" aria-hidden="true" />
          </button>
        </div>
      )}
    </div>
  )
}
