'use client'

import Image from 'next/image'
import Link from 'next/link'
import type { Inspection } from '@/lib/data'
import { formatDate, initials, tradeColors } from '@/lib/ui'
import { cn } from '@/lib/utils'
import { CategoryBadge, SeverityBadge, StatusBadge } from './badges'
import { CalendarClock, MapPin } from 'lucide-react'

export function InspectionRow({ inspection }: { inspection: Inspection }) {
  return (
    <Link
      href={`/issues/${inspection.id}`}
      className="group flex gap-4 rounded-xl border border-border bg-card p-3 transition-shadow hover:shadow-md sm:p-4"
    >
      <div className="relative h-20 w-20 shrink-0 overflow-hidden rounded-lg bg-secondary sm:h-24 sm:w-28">
        <Image
          src={inspection.photo || '/placeholder.svg'}
          alt={inspection.title}
          fill
          className="object-cover"
          sizes="120px"
        />
      </div>

      <div className="flex min-w-0 flex-1 flex-col">
        <div className="flex items-start justify-between gap-3">
          <h3 className="font-heading text-sm font-semibold text-foreground sm:text-base">
            {inspection.title}
          </h3>
          <SeverityBadge severity={inspection.severity} className="shrink-0" />
        </div>

        <div className="mt-1.5 flex flex-wrap items-center gap-2">
          <CategoryBadge category={inspection.category} />
          <StatusBadge status={inspection.status} />
        </div>

        <div className="mt-auto flex flex-wrap items-center gap-x-4 gap-y-1 pt-3 text-xs text-muted-foreground">
          <span className="flex items-center gap-1">
            <MapPin className="h-3 w-3" />
            {inspection.location}
          </span>
          <span className="flex items-center gap-1.5">
            <span
              className={cn(
                'flex h-4 w-4 items-center justify-center rounded-full text-[8px] font-semibold',
                tradeColors[inspection.assignee],
              )}
            >
              {inspection.assignee === 'Unassigned'
                ? '?'
                : initials(inspection.assignee)}
            </span>
            {inspection.assignee}
          </span>
          {inspection.dueDate && (
            <span className="flex items-center gap-1">
              <CalendarClock className="h-3 w-3" />
              Due {formatDate(inspection.dueDate)}
            </span>
          )}
          <span className="ml-auto">{formatDate(inspection.createdAt)}</span>
        </div>
      </div>
    </Link>
  )
}
