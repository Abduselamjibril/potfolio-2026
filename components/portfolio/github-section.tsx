'use client'

import { useEffect, useMemo, useRef, useState } from 'react'
import { ArrowUpRight, CalendarCheck, Flame, GitCommitHorizontal, Trophy, Zap } from 'lucide-react'
import { Reveal } from '@/components/fx/reveal'
import { Counter } from '@/components/fx/counter'
import { Magnetic } from '@/components/fx/magnetic'
import { GithubIcon } from '@/components/fx/icons'
import type { ContributionDay, Contributions } from '@/lib/github'
import { cn } from '@/lib/utils'
import { SectionHeading } from './section-heading'

/* GitHub's own palette, light and dark */
const LEVEL = [
  'bg-fg/[0.07]',
  'bg-[#9be9a8] dark:bg-[#0e4429]',
  'bg-[#40c463] dark:bg-[#006d32]',
  'bg-[#30a14e] dark:bg-[#26a641]',
  'bg-[#216e39] dark:bg-[#39d353]',
]

const MONTHS = ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec']
const parse = (d: string) => new Date(`${d}T00:00:00Z`)
const fmt = (d: string) =>
  parse(d).toLocaleDateString('en-US', { month: 'short', day: 'numeric', year: 'numeric', timeZone: 'UTC' })

function stats(days: ContributionDay[]) {
  let longest = 0
  let run = 0
  let best: ContributionDay | null = null
  let active = 0
  for (const d of days) {
    if (d.count > 0) {
      active++
      run++
      longest = Math.max(longest, run)
      if (!best || d.count > best.count) best = d
    } else run = 0
  }
  // current streak: count back from the last day; today may still be empty
  let current = 0
  let i = days.length - 1
  if (i >= 0 && days[i].count === 0) i--
  for (; i >= 0 && days[i].count > 0; i--) current++
  return { longest, current, best, active }
}

function timeAgo(iso: string) {
  const mins = Math.max(0, Math.round((Date.now() - new Date(iso).getTime()) / 60000))
  if (mins < 1) return 'just now'
  if (mins < 60) return `${mins} min ago`
  const h = Math.round(mins / 60)
  return h < 24 ? `${h} h ago` : `${Math.round(h / 24)} d ago`
}

export function GithubSection({ initial, profileUrl }: { initial: Contributions | null; profileUrl: string }) {
  const [data, setData] = useState(initial)
  const [failed, setFailed] = useState(false)
  const [shown, setShown] = useState(false)
  const [ago, setAgo] = useState('')
  const [tip, setTip] = useState<{ x: number; y: number; text: string; align: 'left' | 'center' | 'right' } | null>(null)
  const gridRef = useRef<HTMLDivElement>(null)
  const scrollRef = useRef<HTMLDivElement>(null)

  // server copy missing (e.g. GitHub was unreachable at build time): fetch it live
  useEffect(() => {
    if (data) return
    let alive = true
    fetch('/api/github')
      .then((r) => (r.ok ? r.json() : Promise.reject()))
      .then((d: Contributions) => alive && setData(d))
      .catch(() => alive && setFailed(true))
    return () => {
      alive = false
    }
  }, [data])

  useEffect(() => {
    if (!data) return
    setAgo(timeAgo(data.fetchedAt))
    const t = setInterval(() => setAgo(timeAgo(data.fetchedAt)), 60000)
    return () => clearInterval(t)
  }, [data])

  // reveal the grid column by column once it scrolls into view
  useEffect(() => {
    const el = gridRef.current
    if (!el) return
    const io = new IntersectionObserver(
      ([e]) => {
        if (e.isIntersecting) {
          setShown(true)
          io.disconnect()
        }
      },
      { threshold: 0.25 },
    )
    io.observe(el)
    return () => io.disconnect()
  }, [data])

  // on small screens start the scroller at the most recent weeks
  useEffect(() => {
    const s = scrollRef.current
    if (s) s.scrollLeft = s.scrollWidth
  }, [data])

  const view = useMemo(() => {
    if (!data) return null
    const days = data.days
    const pad = parse(days[0].date).getUTCDay() // GitHub columns start on Sunday
    const cells: (ContributionDay | null)[] = [...Array(pad).fill(null), ...days]
    const weeks = Math.ceil(cells.length / 7)
    const months: { col: number; label: string }[] = []
    cells.forEach((d, i) => {
      if (!d) return
      const col = Math.floor(i / 7)
      const dt = parse(d.date)
      if (dt.getUTCDate() <= 7 && i % 7 === dt.getUTCDay() && (months.length === 0 || col - months[months.length - 1].col >= 3)) {
        if (col <= weeks - 2) months.push({ col, label: MONTHS[dt.getUTCMonth()] })
      }
    })
    return { cells, weeks, months, ...stats(days) }
  }, [data])

  const onOver = (e: React.PointerEvent) => {
    const t = (e.target as HTMLElement).closest<HTMLElement>('[data-i]')
    const wrap = gridRef.current
    if (!t || !wrap || !view) return setTip(null)
    const d = view.cells[Number(t.dataset.i)]
    if (!d) return setTip(null)
    const r = t.getBoundingClientRect()
    const w = wrap.getBoundingClientRect()
    const x = r.left - w.left + r.width / 2
    setTip({
      x,
      y: r.top - w.top,
      align: x < 110 ? 'left' : x > w.width - 110 ? 'right' : 'center',
      text: `${d.count === 0 ? 'No' : d.count} contribution${d.count === 1 ? '' : 's'} on ${fmt(d.date)}`,
    })
  }

  const statCards = view
    ? [
        { icon: GitCommitHorizontal, label: 'Contributions', sub: 'in the last year', value: String(data!.total) },
        { icon: CalendarCheck, label: 'Active days', sub: `of ${data!.days.length}`, value: String(view.active) },
        { icon: Trophy, label: 'Longest streak', sub: 'consecutive days', value: String(view.longest) },
        { icon: Flame, label: 'Current streak', sub: view.current ? 'keep it going' : 'starting fresh', value: String(view.current) },
        {
          icon: Zap,
          label: 'Best day',
          sub: view.best ? fmt(view.best.date) : '—',
          value: String(view.best?.count ?? 0),
        },
      ]
    : []

  return (
    <section id="github" className="relative px-5 py-28 md:px-8 md:py-36">
      <div className="mx-auto max-w-7xl">
        <SectionHeading
          index="06"
          eyebrow="Open source activity"
          title={
            <>
              Shipping, <em>every week.</em>
            </>
          }
          description="My GitHub contribution graph, synced live from GitHub. Most production work lives in private company repositories, so this is only the public part of the story."
          aside={
            <Magnetic strength={0.3}>
              <a
                href={profileUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="group inline-flex items-center gap-3 rounded-full border border-line-strong bg-panel py-2 pl-2 pr-5 text-sm font-semibold text-fg transition-colors hover:border-brand"
              >
                <span className="flex h-9 w-9 items-center justify-center rounded-full bg-fg text-ink">
                  <GithubIcon className="h-[18px] w-[18px]" />
                </span>
                @{data?.user ?? 'Abduselamjibril'}
                <ArrowUpRight className="h-4 w-4 transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5" aria-hidden="true" />
              </a>
            </Magnetic>
          }
        />

        <Reveal className="spot overflow-hidden rounded-[1.75rem] border border-line bg-panel">
          {/* card bar */}
          <div className="flex flex-wrap items-center justify-between gap-3 border-b border-line px-5 py-4 md:px-7">
            <p className="text-sm text-fg">
              <span className="font-display text-lg font-bold">{data ? data.total.toLocaleString('en-US') : '—'}</span>{' '}
              <span className="text-fg-muted">contributions in the last year</span>
            </p>
            <p className="flex items-center gap-2 font-mono text-[11px] text-fg-dim">
              <span className="relative flex h-2 w-2">
                <span className={cn('absolute inset-0 rounded-full', data ? 'animate-ping bg-emerald-500/60' : 'bg-fg-dim/40')} />
                <span className={cn('relative h-2 w-2 rounded-full', data ? 'bg-emerald-500' : 'bg-fg-dim')} />
              </span>
              {data ? `synced from github.com · ${ago}` : failed ? 'GitHub is unreachable right now' : 'syncing with GitHub…'}
            </p>
          </div>

          {/* graph */}
          <div className="px-3 pb-5 pt-0 md:px-7 md:pb-6">
            <div ref={scrollRef} className="no-scrollbar overflow-x-auto">
              <div ref={gridRef} className="relative min-w-[720px] pl-9 pt-9" onPointerOver={onOver} onPointerLeave={() => setTip(null)}>
                {view ? (
                  <>
                    {/* month labels */}
                    <div className="relative mb-2 h-4 text-[11px] text-fg-muted" aria-hidden="true">
                      {view.months.map((m) => (
                        <span key={`${m.col}-${m.label}`} className="absolute top-0" style={{ left: `${(m.col / view.weeks) * 100}%` }}>
                          {m.label}
                        </span>
                      ))}
                    </div>
                    {/* weekday labels */}
                    <div className="absolute bottom-0 left-0 top-[3.75rem] grid grid-rows-7 gap-[3px] text-[10.5px] text-fg-muted" aria-hidden="true">
                      {['', 'Mon', '', 'Wed', '', 'Fri', ''].map((d, i) => (
                        <span key={i} className="flex items-center leading-none">
                          {d}
                        </span>
                      ))}
                    </div>
                    <div
                      role="img"
                      aria-label={`${data!.total} GitHub contributions in the last year`}
                      className="grid grid-flow-col grid-rows-7 gap-[3px]"
                      style={{ gridTemplateColumns: `repeat(${view.weeks}, minmax(0, 1fr))` }}
                    >
                      {view.cells.map((d, i) => (
                        <span
                          key={i}
                          data-i={d ? i : undefined}
                          className={cn(
                            'aspect-square rounded-[3px] transition-[opacity,transform] duration-500 ease-out',
                            d ? LEVEL[d.level] : 'invisible',
                            d && 'hover:ring-2 hover:ring-fg/40',
                            shown ? 'scale-100 opacity-100' : 'scale-50 opacity-0',
                          )}
                          style={{ transitionDelay: shown ? `${Math.floor(i / 7) * 14}ms` : '0ms' }}
                        />
                      ))}
                    </div>
                  </>
                ) : (
                  // skeleton while syncing (or a quiet empty grid if GitHub is down)
                  <div className="mt-6 grid grid-flow-col grid-rows-7 gap-[3px]" style={{ gridTemplateColumns: 'repeat(53, minmax(0, 1fr))' }}>
                    {Array.from({ length: 371 }, (_, i) => (
                      <span key={i} className={cn('aspect-square rounded-[3px] bg-fg/[0.07]', !failed && 'animate-pulse')} />
                    ))}
                  </div>
                )}

                {tip && (
                  <div
                    className={cn(
                      'pointer-events-none absolute z-10 -translate-y-full whitespace-nowrap rounded-lg bg-fg px-2.5 py-1.5 text-[11.5px] font-medium text-ink shadow-lg',
                      tip.align === 'center' && '-translate-x-1/2',
                      tip.align === 'left' && '-translate-x-3',
                      tip.align === 'right' && '-translate-x-[calc(100%-0.75rem)]',
                    )}
                    style={{ left: tip.x, top: tip.y - 6 }}
                  >
                    {tip.text}
                    <span
                      className={cn(
                        'absolute top-full border-4 border-transparent border-t-fg',
                        tip.align === 'center' && 'left-1/2 -translate-x-1/2',
                        tip.align === 'left' && 'left-3 -translate-x-1/2',
                        tip.align === 'right' && 'right-3 translate-x-1/2',
                      )}
                    />
                  </div>
                )}
              </div>
            </div>

            <div className="mt-4 flex flex-wrap items-center justify-between gap-3 text-[11.5px] text-fg-muted">
              <a href={profileUrl} target="_blank" rel="noopener noreferrer" className="transition-colors hover:text-brand">
                See the full history on GitHub
              </a>
              <span className="flex items-center gap-1.5">
                Less
                {LEVEL.map((c) => (
                  <span key={c} className={cn('h-[11px] w-[11px] rounded-[3px]', c)} />
                ))}
                More
              </span>
            </div>
          </div>

          {/* stats */}
          {view && (
            <dl className="grid grid-cols-2 gap-px border-t border-line bg-line lg:grid-cols-5">
              {statCards.map(({ icon: Icon, label, sub, value }, i) => (
                <div key={label} className={cn('bg-panel-solid px-5 py-5 md:px-6', i === 4 && 'col-span-2 lg:col-span-1')}>
                  <dt className="flex items-center gap-2 text-xs font-medium text-fg-muted">
                    <Icon className="h-3.5 w-3.5 text-brand" aria-hidden="true" />
                    {label}
                  </dt>
                  <dd className="mt-2 font-display text-3xl font-extrabold text-fg">
                    <Counter value={value} />
                  </dd>
                  <dd className="mt-0.5 text-[11px] text-fg-dim">{sub}</dd>
                </div>
              ))}
            </dl>
          )}
        </Reveal>
      </div>
    </section>
  )
}
