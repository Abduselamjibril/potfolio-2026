/* GitHub contribution calendar, read from GitHub's public calendar page (no token needed).
   Server-only: the result is cached by Next.js and refreshed every REVALIDATE seconds. */

export const GITHUB_USER = 'Abduselamjibril'
export const REVALIDATE = 3600 // 1 hour

export type ContributionDay = { date: string; level: 0 | 1 | 2 | 3 | 4; count: number }

export type Contributions = {
  user: string
  total: number
  days: ContributionDay[] // sorted, oldest first
  fetchedAt: string
}

export async function getContributions(user = GITHUB_USER): Promise<Contributions | null> {
  try {
    const res = await fetch(`https://github.com/users/${user}/contributions`, {
      headers: { 'User-Agent': 'Mozilla/5.0 (portfolio contribution graph)', Accept: 'text/html' },
      next: { revalidate: REVALIDATE },
      signal: AbortSignal.timeout(8000),
    })
    if (!res.ok) return null
    return parseContributions(await res.text(), user)
  } catch {
    return null
  }
}

export function parseContributions(html: string, user: string): Contributions | null {
  // per-day counts live in the tooltips: <tool-tip for="contribution-day-component-0-2" …>4 contributions on December 14th.</tool-tip>
  const counts = new Map<string, number>()
  for (const m of html.matchAll(/<tool-tip[^>]*\bfor="(contribution-day-component-[\d-]+)"[^>]*>\s*([^<]*)<\/tool-tip>/g)) {
    const n = /^(\d[\d,]*)\s+contribution/i.exec(m[2].trim())
    counts.set(m[1], n ? Number(n[1].replace(/,/g, '')) : 0)
  }

  const days: ContributionDay[] = []
  for (const m of html.matchAll(/<td\b[^>]*\bdata-date="(\d{4}-\d{2}-\d{2})"[^>]*>/g)) {
    const tag = m[0]
    const id = /\bid="([^"]+)"/.exec(tag)?.[1] ?? ''
    const level = Math.min(4, Math.max(0, Number(/\bdata-level="(\d)"/.exec(tag)?.[1] ?? 0))) as ContributionDay['level']
    days.push({ date: m[1], level, count: counts.get(id) ?? 0 })
  }
  if (days.length === 0) return null
  days.sort((a, b) => a.date.localeCompare(b.date))

  const heading = /id="js-contribution-activity-description"[^>]*>\s*([\d,]+)\s+contribution/i.exec(html)
  const total = heading ? Number(heading[1].replace(/,/g, '')) : days.reduce((s, d) => s + d.count, 0)

  return { user, total, days, fetchedAt: new Date().toISOString() }
}
