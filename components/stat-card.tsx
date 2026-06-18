import { cn } from '@/lib/utils'
import type { LucideIcon } from 'lucide-react'

export function StatCard({
  label,
  value,
  icon: Icon,
  accent,
  hint,
}: {
  label: string
  value: string | number
  icon: LucideIcon
  accent?: 'critical' | 'accent' | 'major' | 'default'
  hint?: string
}) {
  const accentClasses =
    accent === 'critical'
      ? 'bg-critical/10 text-critical'
      : accent === 'accent'
        ? 'bg-accent/15 text-accent'
        : accent === 'major'
          ? 'bg-major/15 text-major-foreground'
          : 'bg-secondary text-primary'

  return (
    <div className="flex items-center gap-4 rounded-xl border border-border bg-card p-4">
      <div
        className={cn(
          'flex h-11 w-11 shrink-0 items-center justify-center rounded-lg',
          accentClasses,
        )}
      >
        <Icon className="h-5 w-5" />
      </div>
      <div className="min-w-0">
        <p className="font-heading text-2xl font-bold leading-none text-foreground">
          {value}
        </p>
        <p className="mt-1 text-xs text-muted-foreground">{hint ?? label}</p>
      </div>
    </div>
  )
}
