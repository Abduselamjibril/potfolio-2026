import { Sparkle } from 'lucide-react'

const products = ['Minber TV', 'Alfaruq', 'Basirah', 'iNaya Records', 'RMS', 'BMS', 'Cafe Arigato', 'HOBBE', 'Diabetic Aid']

export function MarqueeBand() {
  const row = [...products, ...products]
  return (
    <section aria-label="Products shipped" data-anim className="relative z-[1] border-y border-line bg-ink-2/60 py-6">
      <p className="mb-4 text-center font-mono text-[10px] uppercase tracking-[0.35em] text-fg-dim">
        Products I&apos;ve engineered &amp; shipped
      </p>
      <div className="marquee mask-fade-x flex overflow-hidden">
        <div className="marquee-track flex shrink-0 animate-marquee items-center gap-10 pr-10" style={{ '--marquee-duration': '80s' } as React.CSSProperties}>
          {row.map((p, i) => (
            <span key={i} className="flex items-center gap-10">
              <span
                className={
                  i % 2
                    ? 'text-outline whitespace-nowrap font-display text-3xl font-extrabold md:text-5xl'
                    : 'whitespace-nowrap font-display text-3xl font-extrabold text-fg md:text-5xl'
                }
              >
                {p}
              </span>
              <Sparkle className="h-5 w-5 shrink-0 fill-brand text-brand" aria-hidden="true" />
            </span>
          ))}
        </div>
      </div>
    </section>
  )
}
