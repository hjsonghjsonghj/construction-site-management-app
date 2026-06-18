'use client'

import Image from 'next/image'
import Link from 'next/link'
import { notFound } from 'next/navigation'
import { useState } from 'react'
import { useStore } from '@/lib/store'
import type { Comment, Status, Trade } from '@/lib/data'
import { trades } from '@/lib/data'
import {
  formatDate,
  formatDateTime,
  initials,
  statusDot,
  statusLabels,
  statuses,
  tradeColors,
} from '@/lib/ui'
import { cn } from '@/lib/utils'
import { CategoryBadge, SeverityBadge, StatusBadge } from './badges'
import { Button } from '@/components/ui/button'
import { Textarea } from '@/components/ui/textarea'
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from '@/components/ui/select'
import {
  ArrowLeft,
  CalendarClock,
  MapPin,
  Send,
  Sparkles,
  UserCog,
} from 'lucide-react'

export function IssueDetail({ issueId }: { issueId: string }) {
  const { getInspection, projects, updateStatus, reassign, addComment } =
    useStore()
  const inspection = getInspection(issueId)
  const [comment, setComment] = useState('')

  if (!inspection) notFound()

  const project = projects.find((p) => p.id === inspection.projectId)

  const handleComment = () => {
    if (!comment.trim()) return
    const c: Comment = {
      id: `${issueId}-c-${Date.now()}`,
      author: 'M. Vogel',
      role: 'General Contractor',
      text: comment.trim(),
      at: new Date().toISOString(),
    }
    addComment(issueId, c)
    setComment('')
  }

  return (
    <div className="mx-auto max-w-5xl px-4 py-6 md:px-8 md:py-8">
      <Link
        href={`/projects/${inspection.projectId}`}
        className="mb-4 inline-flex items-center gap-1.5 text-sm text-muted-foreground transition-colors hover:text-foreground"
      >
        <ArrowLeft className="h-4 w-4" />
        {project?.name ?? 'Project'}
      </Link>

      <div className="grid gap-6 lg:grid-cols-[1.6fr_1fr]">
        {/* Left column */}
        <div className="space-y-6">
          <div className="overflow-hidden rounded-xl border border-border bg-card">
            <div className="relative aspect-[16/10] w-full bg-secondary">
              <Image
                src={inspection.photo || '/placeholder.svg'}
                alt={inspection.title}
                fill
                className="object-cover"
                sizes="(max-width: 1024px) 100vw, 640px"
              />
            </div>
            <div className="p-4 sm:p-5">
              <div className="flex flex-wrap items-center gap-2">
                <CategoryBadge category={inspection.category} />
                <SeverityBadge severity={inspection.severity} />
                <StatusBadge status={inspection.status} />
              </div>
              <h1 className="mt-3 font-heading text-xl font-bold text-foreground md:text-2xl">
                {inspection.title}
              </h1>
              <div className="mt-2 flex flex-wrap items-center gap-x-4 gap-y-1 text-sm text-muted-foreground">
                <span className="flex items-center gap-1.5">
                  <MapPin className="h-3.5 w-3.5" />
                  {inspection.location}
                </span>
                <span>Logged {formatDate(inspection.createdAt)}</span>
                {inspection.dueDate && (
                  <span className="flex items-center gap-1.5">
                    <CalendarClock className="h-3.5 w-3.5" />
                    Due {formatDate(inspection.dueDate)}
                  </span>
                )}
              </div>
            </div>
          </div>

          {/* AI analysis */}
          <div className="rounded-xl border border-accent/30 bg-accent/5 p-4 sm:p-5">
            <div className="flex items-center justify-between">
              <h2 className="flex items-center gap-2 font-heading text-sm font-semibold text-foreground">
                <Sparkles className="h-4 w-4 text-accent" />
                AI analysis
              </h2>
              <span className="rounded-full bg-card px-2.5 py-0.5 text-xs font-semibold text-foreground">
                {inspection.severityScore}/100 risk
              </span>
            </div>
            <p className="mt-3 text-sm leading-relaxed text-foreground">
              {inspection.description}
            </p>
            <div className="mt-3 rounded-md bg-card p-3">
              <p className="text-xs font-medium text-muted-foreground">
                Suggested fix
              </p>
              <p className="mt-1 text-sm leading-relaxed text-foreground">
                {inspection.suggestedFix}
              </p>
            </div>
            {inspection.note && (
              <div className="mt-3 rounded-md border border-highlight/60 bg-highlight/15 p-3">
                <p className="text-xs font-medium text-highlight-foreground">
                  Manager note
                </p>
                <p className="mt-1 text-sm leading-relaxed text-foreground">
                  {inspection.note}
                </p>
              </div>
            )}
          </div>

          {/* Comments */}
          <div className="rounded-xl border border-border bg-card p-4 sm:p-5">
            <h2 className="font-heading text-sm font-semibold text-foreground">
              Comments
            </h2>
            <div className="mt-4 space-y-4">
              {inspection.comments.length === 0 && (
                <p className="text-sm text-muted-foreground">
                  No comments yet. Start the conversation below.
                </p>
              )}
              {inspection.comments.map((c) => (
                <div key={c.id} className="flex gap-3">
                  <span
                    className={cn(
                      'flex h-8 w-8 shrink-0 items-center justify-center rounded-full text-xs font-semibold',
                      tradeColors[c.role],
                    )}
                  >
                    {initials(c.author)}
                  </span>
                  <div className="min-w-0 flex-1">
                    <div className="flex items-center gap-2">
                      <span className="text-sm font-semibold text-foreground">
                        {c.author}
                      </span>
                      <span className="text-xs text-muted-foreground">
                        {c.role}
                      </span>
                      <span className="ml-auto text-xs text-muted-foreground">
                        {formatDateTime(c.at)}
                      </span>
                    </div>
                    <p className="mt-1 text-sm leading-relaxed text-foreground">
                      {c.text}
                    </p>
                  </div>
                </div>
              ))}
            </div>

            <div className="mt-4 flex flex-col gap-2 border-t border-border pt-4">
              <Textarea
                placeholder="Write a comment…"
                value={comment}
                onChange={(e) => setComment(e.target.value)}
                className="min-h-16"
              />
              <div className="flex justify-end">
                <Button onClick={handleComment} disabled={!comment.trim()}>
                  <Send className="h-4 w-4" />
                  Comment
                </Button>
              </div>
            </div>
          </div>
        </div>

        {/* Right column */}
        <div className="space-y-6">
          {/* Actions */}
          <div className="rounded-xl border border-border bg-card p-4 sm:p-5">
            <h2 className="flex items-center gap-2 font-heading text-sm font-semibold text-foreground">
              <UserCog className="h-4 w-4" />
              Actions
            </h2>

            <div className="mt-4 space-y-4">
              <div className="space-y-1.5">
                <p className="text-xs font-medium text-muted-foreground">
                  Status
                </p>
                <Select
                  value={inspection.status}
                  onValueChange={(v) => updateStatus(issueId, v as Status)}
                >
                  <SelectTrigger className="w-full bg-card">
                    <SelectValue />
                  </SelectTrigger>
                  <SelectContent>
                    {statuses.map((s) => (
                      <SelectItem key={s} value={s}>
                        {statusLabels[s]}
                      </SelectItem>
                    ))}
                  </SelectContent>
                </Select>
              </div>

              <div className="space-y-1.5">
                <p className="text-xs font-medium text-muted-foreground">
                  Assigned trade
                </p>
                <Select
                  value={inspection.assignee}
                  onValueChange={(v) => reassign(issueId, v as Trade)}
                >
                  <SelectTrigger className="w-full bg-card">
                    <SelectValue />
                  </SelectTrigger>
                  <SelectContent>
                    {trades.map((t) => (
                      <SelectItem key={t} value={t}>
                        {t}
                      </SelectItem>
                    ))}
                  </SelectContent>
                </Select>
              </div>
            </div>
          </div>

          {/* Timeline */}
          <div className="rounded-xl border border-border bg-card p-4 sm:p-5">
            <h2 className="font-heading text-sm font-semibold text-foreground">
              Status timeline
            </h2>
            <ol className="mt-4 space-y-0">
              {inspection.timeline.map((event, idx) => {
                const last = idx === inspection.timeline.length - 1
                return (
                  <li key={idx} className="flex gap-3">
                    <div className="flex flex-col items-center">
                      <span
                        className={cn(
                          'mt-0.5 h-3 w-3 shrink-0 rounded-full ring-4 ring-card',
                          statusDot(event.status),
                        )}
                      />
                      {!last && <span className="w-px flex-1 bg-border" />}
                    </div>
                    <div className={cn('pb-5', last && 'pb-0')}>
                      <p className="text-sm font-semibold text-foreground">
                        {statusLabels[event.status]}
                      </p>
                      <p className="text-xs text-muted-foreground">
                        {formatDateTime(event.at)} · {event.by}
                      </p>
                    </div>
                  </li>
                )
              })}
            </ol>
          </div>
        </div>
      </div>
    </div>
  )
}
