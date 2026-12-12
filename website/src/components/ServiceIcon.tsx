import {
  Bot,
  Workflow,
  MonitorSmartphone,
  GraduationCap,
  Compass,
  type LucideProps,
} from 'lucide-react'

const MAP: Record<string, React.ComponentType<LucideProps>> = {
  'ai-agents': Bot,
  automation: Workflow,
  'web-development': MonitorSmartphone,
  education: GraduationCap,
  consulting: Compass,
}

export default function ServiceIcon({
  slug,
  size = 18,
  className,
}: {
  slug: string
  size?: number
  className?: string
}) {
  const Icon = MAP[slug] || Bot
  return <Icon size={size} strokeWidth={1.7} className={className} aria-hidden />
}
