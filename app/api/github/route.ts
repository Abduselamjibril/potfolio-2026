import { NextResponse } from 'next/server'
import { getContributions } from '@/lib/github'

export const revalidate = 3600

export async function GET() {
  const data = await getContributions()
  if (!data) return NextResponse.json({ error: 'unavailable' }, { status: 502 })
  return NextResponse.json(data, {
    headers: { 'Cache-Control': 'public, s-maxage=3600, stale-while-revalidate=86400' },
  })
}
