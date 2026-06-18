'use client'

import { useMemo } from 'react'
import Link from 'next/link'
import { useStore } from '@/lib/store'
import { Card } from '@/components/ui/card'
import { Avatar, AvatarFallback } from '@/components/ui/avatar'
import { CategoryBadge, SeverityBadge, StatusBadge } from '@/components/badges'
import { initials, relativeDate } from '@/lib/ui'
import { Phone, Building2, Wrench } from 'lucide-react'

export function TeamView() {
  const { team, inspections } = useStore()

  const rows = useMemo(() => {
    return team.map((member) => {
      const assigned = inspections.filter(
        (i) => i.assignee === member.trade && i.status !== 'resolved',
      )
      return { member, assigned }
    })
  }, [team, inspections])

  return (
    <div className="mx-auto max-w-6xl px-4 py-8 md:px-8">
      <header className="mb-8">
        <h1 className="text-2xl font-bold tracking-tight text-foreground md:text-3xl">
          Team & Trades
        </h1>
        <p className="mt-1 text-sm text-muted-foreground">
          Contractors and crews working across all active sites.
        </p>
      </header>

      <div className="grid gap-5 md:grid-cols-2">
        {rows.map(({ member, assigned }) => (
          <Card key={member.id} className="overflow-hidden p-0">
            <div className="flex items-start gap-4 border-b border-border p-5">
              <Avatar className="size-12 shrink-0">
                <AvatarFallback className="bg-secondary text-sm font-semibold text-secondary-foreground">
                  {initials(member.name)}
                </AvatarFallback>
              </Avatar>
              <div className="min-w-0 flex-1">
                <div className="flex items-center justify-between gap-2">
                  <h2 className="truncate text-base font-semibold text-foreground">
                    {member.name}
                  </h2>
                  <span className="shrink-0 rounded-full bg-secondary px-2.5 py-0.5 text-xs font-medium text-secondary-foreground">
                    {member.trade}
                  </span>
                </div>
                <div className="mt-2 flex flex-col gap-1 text-xs text-muted-foreground">
                  <span className="flex items-center gap-1.5">
                    <Building2 className="size-3.5" aria-hidden="true" />
                    {member.company}
                  </span>
                  <span className="flex items-center gap-1.5">
                    <Phone className="size-3.5" aria-hidden="true" />
                    {member.phone}
                  </span>
                </div>
              </div>
            </div>

            <div className="p-5">
              <div className="mb-3 flex items-center gap-2 text-xs font-semibold uppercase tracking-wide text-muted-foreground">
                <Wrench className="size-3.5" aria-hidden="true" />
                Open assignments
                <span className="ml-auto rounded-full bg-muted px-2 py-0.5 text-foreground">
                  {assigned.length}
                </span>
              </div>

              {assigned.length === 0 ? (
                <p className="py-4 text-center text-sm text-muted-foreground">
                  No open issues assigned.
                </p>
              ) : (
                <ul className="flex flex-col gap-2">
                  {assigned.slice(0, 4).map((i) => (
                    <li key={i.id}>
                      <Link
                        href={`/issues/${i.id}`}
                        className="flex items-center gap-3 rounded-lg border border-border bg-card px-3 py-2 transition-colors hover:border-foreground/20 hover:bg-accent"
                      >
                        <span className="min-w-0 flex-1">
                          <span className="block truncate text-sm font-medium text-foreground">
                            {i.title}
                          </span>
                          <span className="mt-1 flex items-center gap-1.5">
                            <CategoryBadge category={i.category} />
                            <span className="text-xs text-muted-foreground">
                              {relativeDate(i.createdAt)}
                            </span>
                          </span>
                        </span>
                        <span className="flex shrink-0 items-center gap-1.5">
                          <SeverityBadge severity={i.severity} />
                          <StatusBadge status={i.status} />
                        </span>
                      </Link>
                    </li>
                  ))}
                  {assigned.length > 4 && (
                    <li className="pt-1 text-center text-xs text-muted-foreground">
                      +{assigned.length - 4} more
                    </li>
                  )}
                </ul>
              )}
            </div>
          </Card>
        ))}
      </div>
    </div>
  )
}
