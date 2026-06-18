import { cn } from '@/lib/utils'

export function SeverityBar({
  critical,
  major,
  minor,
  className,
}: {
  critical: number
  major: number
  minor: number
  className?: string
}) {
  const total = critical + major + minor

  if (total === 0) {
    return (
      <div className={cn('flex items-center gap-2', className)}>
        <div className="h-1.5 flex-1 rounded-full bg-status-resolved/30" />
        <span className="text-xs font-medium text-status-resolved">Clear</span>
      </div>
    )
  }

  return (
    <div className={cn('space-y-2', className)}>
      <div className="flex h-1.5 w-full overflow-hidden rounded-full bg-secondary">
        {critical > 0 && (
          <div
            className="h-full bg-critical"
            style={{ width: `${(critical / total) * 100}%` }}
          />
        )}
        {major > 0 && (
          <div
            className="h-full bg-major"
            style={{ width: `${(major / total) * 100}%` }}
          />
        )}
        {minor > 0 && (
          <div
            className="h-full bg-minor"
            style={{ width: `${(minor / total) * 100}%` }}
          />
        )}
      </div>
      <div className="flex items-center gap-3 text-xs text-muted-foreground">
        <span className="flex items-center gap-1.5">
          <span className="h-2 w-2 rounded-full bg-critical" />
          {critical} critical
        </span>
        <span className="flex items-center gap-1.5">
          <span className="h-2 w-2 rounded-full bg-major" />
          {major} major
        </span>
        <span className="flex items-center gap-1.5">
          <span className="h-2 w-2 rounded-full bg-minor" />
          {minor} minor
        </span>
      </div>
    </div>
  )
}
