import {
  siAngular,
  siBunnydotnet,
  siCloudflare,
  siCloudinary,
  siDart,
  siDocker,
  siDotnet,
  siFirebase,
  siFlutter,
  siGithubactions,
  siGitlab,
  siGraphql,
  siJavascript,
  siJira,
  siLaravel,
  siLinux,
  siMongodb,
  siMui,
  siMysql,
  siNestjs,
  siNextdotjs,
  siNginx,
  siNodedotjs,
  siPhp,
  siPostgresql,
  siPython,
  siReact,
  siRedis,
  siRedux,
  siScrumalliance,
  siSocketdotio,
  siStripe,
  siSupabase,
  siSwagger,
  siTailwindcss,
  siTypescript,
  siWebrtc,
  siScikitlearn,
  siTypeorm,
  siDrizzle,
} from 'simple-icons'
import {
  Blocks,
  Boxes,
  Clock,
  Cpu,
  FileCode2,
  FileText,
  GitPullRequest,
  Layers,
  Network,
  Server,
  Share2,
  Webhook,
  Workflow,
  type LucideIcon,
} from 'lucide-react'
import { cn } from '@/lib/utils'

type SimpleIcon = { path: string; hex: string; title: string }

type Entry =
  | { kind: 'brand'; icon: SimpleIcon; color?: string }
  | { kind: 'lucide'; icon: LucideIcon; color: string }
  | { kind: 'text'; text: string; color: string }

/** Real brand logos (simple-icons) with tasteful fallbacks for concepts that have no logo. */
const registry: Record<string, Entry> = {
  TypeScript: { kind: 'brand', icon: siTypescript },
  JavaScript: { kind: 'brand', icon: siJavascript },
  PHP: { kind: 'brand', icon: siPhp },
  Dart: { kind: 'brand', icon: siDart },
  Python: { kind: 'brand', icon: siPython },
  'C#': { kind: 'text', text: 'C#', color: '#9B4F96' },
  SQL: { kind: 'lucide', icon: FileCode2, color: '#336791' },

  NestJS: { kind: 'brand', icon: siNestjs },
  'Node.js': { kind: 'brand', icon: siNodedotjs },
  Laravel: { kind: 'brand', icon: siLaravel },
  'ASP.NET Core': { kind: 'brand', icon: siDotnet },
  'REST APIs': { kind: 'lucide', icon: Webhook, color: '#10B981' },
  GraphQL: { kind: 'brand', icon: siGraphql },

  React: { kind: 'brand', icon: siReact },
  'Next.js': { kind: 'brand', icon: siNextdotjs },
  Angular: { kind: 'brand', icon: siAngular, color: '#DD0031' },
  Redux: { kind: 'brand', icon: siRedux },
  'Material UI': { kind: 'brand', icon: siMui },
  'Tailwind CSS': { kind: 'brand', icon: siTailwindcss },

  Flutter: { kind: 'brand', icon: siFlutter, color: '#02A9F4' },
  BLoC: { kind: 'lucide', icon: Blocks, color: '#02A9F4' },
  Provider: { kind: 'lucide', icon: Share2, color: '#02A9F4' },

  PostgreSQL: { kind: 'brand', icon: siPostgresql },
  MySQL: { kind: 'brand', icon: siMysql },
  MongoDB: { kind: 'brand', icon: siMongodb },
  Redis: { kind: 'brand', icon: siRedis },
  Firebase: { kind: 'brand', icon: siFirebase, color: '#FFA000' },
  Supabase: { kind: 'brand', icon: siSupabase },

  'Modular monolith': { kind: 'lucide', icon: Boxes, color: '#8B5CF6' },
  Microservices: { kind: 'lucide', icon: Network, color: '#06B6D4' },
  'Layered architecture': { kind: 'lucide', icon: Layers, color: '#F59E0B' },
  BullMQ: { kind: 'text', text: 'MQ', color: '#E0234E' },
  'Background workers': { kind: 'lucide', icon: Cpu, color: '#14B8A6' },
  'Scheduled jobs': { kind: 'lucide', icon: Clock, color: '#6366F1' },

  Docker: { kind: 'brand', icon: siDocker, color: '#2496ED' },
  'Docker Compose': { kind: 'brand', icon: siDocker, color: '#2496ED' },
  Linux: { kind: 'brand', icon: siLinux, color: '#E8B400' },
  Nginx: { kind: 'brand', icon: siNginx },
  'GitHub Actions': { kind: 'brand', icon: siGithubactions },
  'GitLab CI/CD': { kind: 'brand', icon: siGitlab },
  'VPS deployment': { kind: 'lucide', icon: Server, color: '#64748B' },

  Chapa: { kind: 'text', text: 'Ch', color: '#7DC400' },
  Stripe: { kind: 'brand', icon: siStripe },
  'Socket.IO': { kind: 'brand', icon: siSocketdotio },
  WebRTC: { kind: 'brand', icon: siWebrtc },
  'Firebase Cloud Messaging': { kind: 'brand', icon: siFirebase, color: '#FFA000' },

  'Cloudflare R2': { kind: 'brand', icon: siCloudflare },
  'Cloudflare DNS and Security': { kind: 'brand', icon: siCloudflare },
  'Bunny.net': { kind: 'brand', icon: siBunnydotnet },
  Cloudinary: { kind: 'brand', icon: siCloudinary },

  Agile: { kind: 'brand', icon: siJira },
  Scrum: { kind: 'brand', icon: siScrumalliance },
  'Code Review': { kind: 'lucide', icon: GitPullRequest, color: '#8B5CF6' },
  'API Documentation': { kind: 'brand', icon: siSwagger },
  'Technical Documentation': { kind: 'lucide', icon: FileText, color: '#64748B' },

  'Scikit-learn': { kind: 'brand', icon: siScikitlearn },
  TypeORM: { kind: 'brand', icon: siTypeorm },
  'Drizzle ORM': { kind: 'brand', icon: siDrizzle },
}

/** Near-black brand colors would vanish on the dark theme: render those with the foreground color instead. */
function isTooDark(hex: string) {
  const n = parseInt(hex.replace('#', ''), 16)
  const r = (n >> 16) & 255
  const g = (n >> 8) & 255
  const b = n & 255
  return Math.max(r, g, b) < 70
}

export function TechIcon({ name, className }: { name: string; className?: string }) {
  const entry = registry[name] ?? { kind: 'lucide' as const, icon: Workflow, color: '#8B5CF6' }

  if (entry.kind === 'brand') {
    const hex = entry.color ?? `#${entry.icon.hex}`
    const fill = isTooDark(hex) ? 'currentColor' : hex
    return (
      <svg viewBox="0 0 24 24" role="img" aria-label={name} className={cn('h-5 w-5 shrink-0 text-fg', className)}>
        <path d={entry.icon.path} fill={fill} />
      </svg>
    )
  }

  if (entry.kind === 'text') {
    return (
      <span
        role="img"
        aria-label={name}
        className={cn('flex h-5 w-5 shrink-0 items-center justify-center rounded-[6px] font-display text-[9px] font-extrabold text-white', className)}
        style={{ background: entry.color }}
      >
        {entry.text}
      </span>
    )
  }

  const Icon = entry.icon
  return <Icon aria-label={name} className={cn('h-5 w-5 shrink-0', className)} style={{ color: entry.color }} strokeWidth={2} />
}
