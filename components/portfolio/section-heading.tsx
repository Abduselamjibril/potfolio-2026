import type { ReactNode } from 'react'
import { Reveal } from '@/components/fx/reveal'
import { cn } from '@/lib/utils'

/**
 * Eyebrow ("— 01 · About me") + display title.
 * Wrap the highlighted word of the title in <em> to get the animated gradient.
 */
export function SectionHeading({
  index,
  eyebrow,
  title,
  description,
  aside,
  align = 'left',
  className,
}: {
  index: string
  eyebrow: string
  title: ReactNode
  description?: ReactNode
  aside?: ReactNode
  align?: 'left' | 'center'
  className?: string
}) {
  return (
    <div
      className={cn(
        'mb-12 flex flex-col gap-6 md:mb-16',
        align === 'center' ? 'items-center text-center' : 'md:flex-row md:items-end md:justify-between',
        className,
      )}
    >
      <div className={cn('max-w-3xl', align === 'center' && 'flex flex-col items-center')}>
        <Reveal className="mb-4 flex items-center gap-3 font-mono text-[11px] font-medium uppercase tracking-[0.3em] text-brand">
          <span className="h-px w-8 bg-brand" aria-hidden="true" />
          <span>
            {index} · {eyebrow}
          </span>
        </Reveal>
        <Reveal
          as="h2"
          delay={80}
          className="text-[clamp(2rem,4.6vw,3.6rem)] font-bold leading-[1.05] text-fg [&_em]:not-italic [&_em]:text-gradient"
        >
          {title}
        </Reveal>
        {description && (
          <Reveal as="p" delay={160} className="mt-5 max-w-2xl text-base leading-relaxed text-fg-muted md:text-lg">
            {description}
          </Reveal>
        )}
      </div>
      {aside && <Reveal delay={200}>{aside}</Reveal>}
    </div>
  )
}
