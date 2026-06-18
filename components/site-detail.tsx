'use client'

import Image from 'next/image'
import Link from 'next/link'
import { notFound } from 'next/navigation'
import { useMemo, useState } from 'react'
import { useStore } from '@/lib/store'
import {
  categories,
  categoryLabels,
  severities,
  severityLabels,
  statuses,
  statusLabels,
} from '@/lib/ui'
import type { Category, Severity, Status, Trade } from '@/lib/data'
import { trades } from '@/lib/data'
import { InspectionRow } from './inspection-row'
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from '@/components/ui/select'
import { Button, buttonVariants } from '@/components/ui/button'
import { ArrowLeft, MapPin, Plus, FilterX, SearchX } from 'lucide-react'

export function SiteDetail({ projectId }: { projectId: string }) {
  const { projects, getProjectInspections } = useStore()
  const project = projects.find((p) => p.id === projectId)
  const all = getProjectInspections(projectId)

  const [category, setCategory] = useState<Category | 'all'>('all')
  const [severity, setSeverity] = useState<Severity | 'all'>('all')
  const [status, setStatus] = useState<Status | 'all'>('all')
  const [assignee, setAssignee] = useState<Trade | 'all'>('all')

  const filtered = useMemo(() => {
    return all.filter(
      (i) =>
        (category === 'all' || i.category === category) &&
        (severity === 'all' || i.severity === severity) &&
        (status === 'all' || i.status === status) &&
        (assignee === 'all' || i.assignee === assignee),
    )
  }, [all, category, severity, status, assignee])

  if (!project) notFound()

  const openCount = all.filter((i) => i.status !== 'resolved').length
  const hasFilters =
    category !== 'all' ||
    severity !== 'all' ||
    status !== 'all' ||
    assignee !== 'all'

  const clearFilters = () => {
    setCategory('all')
    setSeverity('all')
    setStatus('all')
    setAssignee('all')
  }

  return (
    <div className="mx-auto max-w-5xl px-4 py-6 md:px-8 md:py-8">
      <Link
        href="/"
        className="mb-4 inline-flex items-center gap-1.5 text-sm text-muted-foreground transition-colors hover:text-foreground"
      >
        <ArrowLeft className="h-4 w-4" />
        All projects
      </Link>

      <header className="overflow-hidden rounded-xl border border-border bg-card">
        <div className="relative h-32 w-full sm:h-40">
          <Image
            src={project.cover || '/placeholder.svg'}
            alt={`${project.name} site`}
            fill
            className="object-cover"
            sizes="(max-width: 1024px) 100vw, 1024px"
          />
        </div>
        <div className="flex flex-col gap-4 p-4 sm:flex-row sm:items-center sm:justify-between sm:p-5">
          <div className="min-w-0">
            <div className="flex items-center gap-2">
              <h1 className="font-heading text-xl font-bold text-foreground md:text-2xl">
                {project.name}
              </h1>
              <span className="rounded-full bg-secondary px-2.5 py-0.5 text-xs font-medium text-secondary-foreground">
                {project.status}
              </span>
            </div>
            <p className="mt-1 flex items-center gap-1.5 text-sm text-muted-foreground">
              <MapPin className="h-3.5 w-3.5" />
              {project.address}
            </p>
            <p className="mt-2 text-sm text-muted-foreground">
              <span className="font-semibold text-foreground">{openCount}</span>{' '}
              open issues ·{' '}
              <span className="font-semibold text-foreground">
                {all.length}
              </span>{' '}
              total inspections
            </p>
          </div>
          <Link
            href={`/projects/${project.id}/new`}
            className={buttonVariants({ size: 'lg', className: 'shrink-0' })}
          >
            <Plus className="h-4 w-4" />
            New inspection
          </Link>
        </div>
      </header>

      <div className="mt-6 flex flex-wrap items-center gap-2">
        <FilterSelect
          value={category}
          onChange={(v) => setCategory(v as Category | 'all')}
          allLabel="All categories"
          options={categories.map((c) => ({
            value: c,
            label: categoryLabels[c],
          }))}
        />
        <FilterSelect
          value={severity}
          onChange={(v) => setSeverity(v as Severity | 'all')}
          allLabel="All severities"
          options={severities.map((s) => ({
            value: s,
            label: severityLabels[s],
          }))}
        />
        <FilterSelect
          value={status}
          onChange={(v) => setStatus(v as Status | 'all')}
          allLabel="All statuses"
          options={statuses.map((s) => ({ value: s, label: statusLabels[s] }))}
        />
        <FilterSelect
          value={assignee}
          onChange={(v) => setAssignee(v as Trade | 'all')}
          allLabel="All assignees"
          options={trades
            .filter((t) => t !== 'Unassigned')
            .map((t) => ({ value: t, label: t }))}
        />
        {hasFilters && (
          <Button
            variant="ghost"
            size="sm"
            onClick={clearFilters}
            className="text-muted-foreground"
          >
            <FilterX className="h-4 w-4" />
            Clear
          </Button>
        )}
        <span className="ml-auto text-sm text-muted-foreground">
          {filtered.length} {filtered.length === 1 ? 'entry' : 'entries'}
        </span>
      </div>

      <div className="mt-4 flex flex-col gap-3">
        {filtered.length === 0 ? (
          <div className="flex flex-col items-center justify-center rounded-xl border border-dashed border-border bg-card py-16 text-center">
            <SearchX className="h-8 w-8 text-muted-foreground" />
            <p className="mt-3 text-sm font-medium text-foreground">
              No inspections match these filters
            </p>
            <p className="mt-1 text-sm text-muted-foreground">
              Try adjusting or clearing the filters above.
            </p>
          </div>
        ) : (
          filtered.map((i) => <InspectionRow key={i.id} inspection={i} />)
        )}
      </div>
    </div>
  )
}

function FilterSelect({
  value,
  onChange,
  allLabel,
  options,
}: {
  value: string
  onChange: (v: string) => void
  allLabel: string
  options: { value: string; label: string }[]
}) {
  return (
    <Select value={value} onValueChange={(v) => onChange(v as string)}>
      <SelectTrigger
        size="sm"
        className={
          value !== 'all'
            ? 'border-accent/50 bg-accent/10 text-accent'
            : 'bg-card'
        }
      >
        <SelectValue />
      </SelectTrigger>
      <SelectContent>
        <SelectItem value="all">{allLabel}</SelectItem>
        {options.map((o) => (
          <SelectItem key={o.value} value={o.value}>
            {o.label}
          </SelectItem>
        ))}
      </SelectContent>
    </Select>
  )
}
