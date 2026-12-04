import {
  Cloud,
  Code2,
  Container,
  Database,
  GitBranch,
  Layout,
  Server,
  Smartphone,
  Webhook,
  Workflow,
  type LucideIcon,
} from 'lucide-react'
import type { CSSProperties } from 'react'
import { Reveal } from '@/components/fx/reveal'
import { TechIcon } from '@/components/fx/tech-icon'
import { skillCategories } from '@/lib/portfolio-data'
import { SectionHeading } from './section-heading'

const categoryIcons: Record<string, LucideIcon> = {
  Languages: Code2,
  'Backend & APIs': Server,
  Frontend: Layout,
  'Mobile Development': Smartphone,
  'Databases & Caching': Database,
  'Architecture & Processing': Workflow,
  'DevOps & Infrastructure': Container,
  'Integrations & Real-Time Systems': Webhook,
  'Cloud & Media Services': Cloud,
  'Development Practices': GitBranch,
}

/** Logo marquee rows: the tools with real brand logos, deduplicated */
const featured = [
  'TypeScript', 'NestJS', 'Node.js', 'Laravel', 'PHP', 'React', 'Next.js', 'Angular', 'Flutter', 'Dart',
  'PostgreSQL', 'Redis', 'MySQL', 'MongoDB', 'Docker', 'Nginx', 'Linux', 'GitHub Actions',
]
const featured2 = [
  'JavaScript', 'Python', 'ASP.NET Core', 'GraphQL', 'Redux', 'Tailwind CSS', 'Material UI', 'Firebase',
  'Supabase', 'Socket.IO', 'WebRTC', 'Stripe', 'Cloudflare R2', 'Cloudinary', 'Bunny.net', 'GitLab CI/CD', 'API Documentation',
]
const label = (s: string) => (s === 'Cloudflare R2' ? 'Cloudflare' : s === 'API Documentation' ? 'Swagger' : s)

/** Constant, slow speed on every screen: ~4.5s per tile regardless of row length. */
function Row({ items, reverse }: { items: string[]; reverse?: boolean }) {
  const doubled = [...items, ...items]
  return (
    <div className="marquee mask-fade-x flex overflow-hidden py-2">
      <div
        className={`marquee-track flex shrink-0 gap-3 pr-3 ${reverse ? 'animate-marquee-reverse' : 'animate-marquee'}`}
        style={{ '--marquee-duration': `${items.length * 4.5}s` } as CSSProperties}
      >
        {doubled.map((s, i) => (
          <div
            key={i}
            aria-hidden={i >= items.length}
            className="flex items-center gap-3 whitespace-nowrap rounded-2xl border border-line bg-panel-solid/70 py-2.5 pl-2.5 pr-5 transition-colors hover:border-brand/60"
          >
            <span className="flex h-10 w-10 items-center justify-center rounded-xl border border-line bg-ink/60">
              <TechIcon name={s} className="h-5 w-5" />
            </span>
            <span className="text-sm font-semibold text-fg">{label(s)}</span>
          </div>
        ))}
      </div>
    </div>
  )
}

export function SkillsSection() {
  return (
    <section id="skills" className="relative py-28 md:py-36">
      <div className="mx-auto max-w-7xl px-5 md:px-8">
        <SectionHeading
          index="05"
          eyebrow="Tools I work with"
          title={
            <>
              Technical <em>stack.</em>
            </>
          }
          description="The backend, frontend, mobile, data, infrastructure and integration tools I use in production."
        />
      </div>

      <Reveal variant="fade" className="mb-16 space-y-1">
        <div data-anim className="space-y-1">
        <Row items={featured} />
        <Row items={featured2} reverse />
        </div>
      </Reveal>

      <div className="mx-auto grid max-w-7xl gap-4 px-5 md:grid-cols-2 md:px-8 lg:grid-cols-3">
        {Object.entries(skillCategories).map(([category, skills], i) => {
          const Icon = categoryIcons[category] ?? Code2
          return (
            <Reveal
              key={category}
              delay={(i % 3) * 80}
              className={`spot glass group rounded-[1.5rem] p-6 ${i === 0 ? 'lg:col-span-2' : ''}`}
            >
              <div className="mb-5 flex items-center justify-between">
                <div className="flex items-center gap-3">
                  <span className="flex h-10 w-10 items-center justify-center rounded-xl bg-brand/10 text-brand transition-colors duration-300 group-hover:bg-brand group-hover:text-brand-fg">
                    <Icon className="h-[18px] w-[18px]" aria-hidden="true" />
                  </span>
                  <h3 className="text-base font-bold text-fg">{category}</h3>
                </div>
                <span className="font-mono text-xs text-fg-dim">{String(skills.length).padStart(2, '0')}</span>
              </div>
              <ul className="flex flex-wrap gap-2">
                {skills.map((skill) => (
                  <li
                    key={skill}
                    className="flex items-center gap-2 rounded-xl border border-line bg-ink/40 py-1.5 pl-1.5 pr-3 text-[13px] font-medium text-fg-muted transition-colors hover:border-brand/60 hover:text-fg"
                  >
                    <span className="flex h-7 w-7 items-center justify-center rounded-lg bg-panel-solid">
                      <TechIcon name={skill} className="h-4 w-4" />
                    </span>
                    {skill}
                  </li>
                ))}
              </ul>
            </Reveal>
          )
        })}
      </div>
    </section>
  )
}
