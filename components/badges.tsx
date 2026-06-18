import { cn } from '@/lib/utils'
import {
  categoryLabels,
  severityClasses,
  severityLabels,
  statusClasses,
  statusDot,
  statusLabels,
} from '@/lib/ui'
import type { Category, Severity, Status } from '@/lib/data'
import {
  Hammer,
  HardHat,
  Plug,
  Droplets,
  PaintRoller,
  type LucideIcon,
} from 'lucide-react'

const categoryIcons: Record<Category, LucideIcon> = {
  structural: Hammer,
  safety: HardHat,
  electrical: Plug,
  plumbing: Droplets,
  finishing: PaintRoller,
}

export function SeverityBadge({
  severity,
  className,
}: {
  severity: Severity
  className?: string
}) {
  return (
    <span
      className={cn(
        'inline-flex items-center rounded-full px-2.5 py-0.5 text-xs font-semibold',
        severityClasses(severity),
        className,
      )}
    >
      {severityLabels[severity]}
    </span>
  )
}

export function StatusBadge({
  status,
  className,
}: {
  status: Status
  className?: string
}) {
  return (
    <span
      className={cn(
        'inline-flex items-center gap-1.5 rounded-full px-2.5 py-0.5 text-xs font-medium',
        statusClasses(status),
        className,
      )}
    >
      <span className={cn('h-1.5 w-1.5 rounded-full', statusDot(status))} />
      {statusLabels[status]}
    </span>
  )
}

export function CategoryBadge({
  category,
  className,
}: {
  category: Category
  className?: string
}) {
  const Icon = categoryIcons[category]
  return (
    <span
      className={cn(
        'inline-flex items-center gap-1.5 rounded-full border border-border bg-secondary px-2.5 py-0.5 text-xs font-medium text-secondary-foreground',
        className,
      )}
    >
      <Icon className="h-3 w-3" />
      {categoryLabels[category]}
    </span>
  )
}

export { categoryIcons }
