import type { Category, Severity, Status, Trade } from './data'

export const categoryLabels: Record<Category, string> = {
  structural: 'Structural',
  safety: 'Safety',
  electrical: 'Electrical',
  plumbing: 'Plumbing',
  finishing: 'Finishing',
}

export const severityLabels: Record<Severity, string> = {
  critical: 'Critical',
  major: 'Major',
  minor: 'Minor',
}

export const statusLabels: Record<Status, string> = {
  open: 'Open',
  'in-progress': 'In Progress',
  resolved: 'Resolved',
}

export const categories: Category[] = [
  'structural',
  'safety',
  'electrical',
  'plumbing',
  'finishing',
]

export const severities: Severity[] = ['critical', 'major', 'minor']
export const statuses: Status[] = ['open', 'in-progress', 'resolved']

export function severityClasses(s: Severity): string {
  switch (s) {
    case 'critical':
      return 'bg-critical text-critical-foreground'
    case 'major':
      return 'bg-major text-major-foreground'
    case 'minor':
      return 'bg-minor text-minor-foreground'
  }
}

export function severityDot(s: Severity): string {
  switch (s) {
    case 'critical':
      return 'bg-critical'
    case 'major':
      return 'bg-major'
    case 'minor':
      return 'bg-minor'
  }
}

export function statusClasses(s: Status): string {
  switch (s) {
    case 'open':
      return 'bg-status-open/15 text-foreground border border-status-open/40'
    case 'in-progress':
      return 'bg-status-progress/15 text-accent border border-status-progress/40'
    case 'resolved':
      return 'bg-status-resolved/15 text-status-resolved border border-status-resolved/40'
  }
}

export function statusDot(s: Status): string {
  switch (s) {
    case 'open':
      return 'bg-status-open'
    case 'in-progress':
      return 'bg-status-progress'
    case 'resolved':
      return 'bg-status-resolved'
  }
}

export function formatDate(iso: string): string {
  return new Date(iso).toLocaleDateString('en-GB', {
    day: '2-digit',
    month: 'short',
    year: 'numeric',
  })
}

export function formatDateTime(iso: string): string {
  return new Date(iso).toLocaleString('en-GB', {
    day: '2-digit',
    month: 'short',
    hour: '2-digit',
    minute: '2-digit',
  })
}

export function daysSince(iso: string): number {
  const now = new Date('2026-06-17T12:00:00Z').getTime()
  const then = new Date(iso).getTime()
  return Math.floor((now - then) / (1000 * 60 * 60 * 24))
}

export function relativeDate(iso: string): string {
  const d = daysSince(iso)
  if (d <= 0) return 'Today'
  if (d === 1) return 'Yesterday'
  if (d < 7) return `${d} days ago`
  if (d < 14) return '1 week ago'
  return `${Math.floor(d / 7)} weeks ago`
}

export function initials(name: string): string {
  return name
    .split(' ')
    .map((p) => p[0])
    .slice(0, 2)
    .join('')
    .toUpperCase()
}

export const tradeColors: Record<Trade, string> = {
  Electrician: 'bg-major/20 text-major-foreground',
  Plumber: 'bg-accent/20 text-accent',
  Mason: 'bg-primary/15 text-primary',
  Painter: 'bg-status-resolved/20 text-status-resolved',
  Scaffolder: 'bg-critical/15 text-critical',
  'General Contractor': 'bg-muted text-muted-foreground',
  Unassigned: 'bg-muted text-muted-foreground',
}
