'use client'

import Image from 'next/image'
import Link from 'next/link'
import { useMemo } from 'react'
import { useStore } from '@/lib/store'
import { daysSince, formatDate, relativeDate } from '@/lib/ui'
import { SeverityBar } from './severity-bar'
import { StatCard } from './stat-card'
import {
  AlertTriangle,
  ArrowUpRight,
  CalendarClock,
  ListChecks,
  MapPin,
} from 'lucide-react'

export function ProjectsOverview() {
  const { projects, inspections } = useStore()

  const perProject = useMemo(() => {
    return projects.map((p) => {
      const open = inspections.filter(
        (i) => i.projectId === p.id && i.status !== 'resolved',
      )
      return {
        project: p,
        openCount: open.length,
        critical: open.filter((i) => i.severity === 'critical').length,
        major: open.filter((i) => i.severity === 'major').length,
        minor: open.filter((i) => i.severity === 'minor').length,
        stale: daysSince(p.lastInspection) >= 7,
      }
    })
  }, [projects, inspections])

  const totals = useMemo(() => {
    const open = inspections.filter((i) => i.status !== 'resolved')
    return {
      open: open.length,
      critical: open.filter((i) => i.severity === 'critical').length,
      stale: perProject.filter((p) => p.stale).length,
      inProgress: inspections.filter((i) => i.status === 'in-progress').length,
    }
  }, [inspections, perProject])

  return (
    <div className="mx-auto max-w-7xl px-4 py-6 md:px-8 md:py-8">
      <header className="mb-6">
        <h1 className="font-heading text-2xl font-bold text-foreground md:text-3xl">
          Projects Overview
        </h1>
        <p className="mt-1 text-sm text-muted-foreground">
          Live inspection status across all active job sites.
        </p>
      </header>

      <div className="mb-8 grid grid-cols-2 gap-3 lg:grid-cols-4">
        <StatCard
          label="Open issues"
          hint="Total open issues"
          value={totals.open}
          icon={ListChecks}
          accent="default"
        />
        <StatCard
          label="Critical"
          hint="Critical issues open"
          value={totals.critical}
          icon={AlertTriangle}
          accent="critical"
        />
        <StatCard
          label="In progress"
          hint="Issues being worked"
          value={totals.inProgress}
          icon={ArrowUpRight}
          accent="accent"
        />
        <StatCard
          label="Stale sites"
          hint="No inspection in 7+ days"
          value={totals.stale}
          icon={CalendarClock}
          accent="major"
        />
      </div>

      <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-2">
        {perProject.map(
          ({ project, openCount, critical, major, minor, stale }) => (
            <Link
              key={project.id}
              href={`/projects/${project.id}`}
              className="group flex flex-col overflow-hidden rounded-xl border border-border bg-card transition-shadow hover:shadow-md"
            >
              <div className="relative h-36 w-full overflow-hidden bg-secondary">
                <Image
                  src={project.cover || '/placeholder.svg'}
                  alt={`${project.name} construction site`}
                  fill
                  className="object-cover transition-transform duration-300 group-hover:scale-105"
                  sizes="(max-width: 640px) 100vw, 50vw"
                />
                <div className="absolute right-3 top-3 flex gap-2">
                  {stale && (
                    <span className="rounded-full bg-highlight px-2.5 py-0.5 text-xs font-semibold text-highlight-foreground">
                      Needs inspection
                    </span>
                  )}
                  <span className="rounded-full bg-card/90 px-2.5 py-0.5 text-xs font-medium text-foreground backdrop-blur">
                    {project.status}
                  </span>
                </div>
              </div>

              <div className="flex flex-1 flex-col p-4">
                <div className="flex items-start justify-between gap-2">
                  <div className="min-w-0">
                    <h2 className="font-heading text-base font-semibold text-foreground">
                      {project.name}
                    </h2>
                    <p className="mt-0.5 flex items-center gap-1 text-xs text-muted-foreground">
                      <MapPin className="h-3 w-3 shrink-0" />
                      <span className="truncate">{project.address}</span>
                    </p>
                  </div>
                  <div className="shrink-0 text-right">
                    <p className="font-heading text-2xl font-bold leading-none text-foreground">
                      {openCount}
                    </p>
                    <p className="text-[11px] text-muted-foreground">open</p>
                  </div>
                </div>

                <div className="mt-4 flex-1">
                  <SeverityBar
                    critical={critical}
                    major={major}
                    minor={minor}
                  />
                </div>

                <div className="mt-4 flex items-center justify-between border-t border-border pt-3">
                  <span className="text-xs text-muted-foreground">
                    Last inspection {relativeDate(project.lastInspection)}
                  </span>
                  <span className="text-xs font-medium text-muted-foreground">
                    {formatDate(project.lastInspection)}
                  </span>
                </div>
              </div>
            </Link>
          ),
        )}
      </div>
    </div>
  )
}
