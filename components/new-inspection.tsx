'use client'

import Image from 'next/image'
import Link from 'next/link'
import { useRouter } from 'next/navigation'
import { useState } from 'react'
import { useStore } from '@/lib/store'
import type {
  Category,
  Inspection,
  Severity,
  Trade,
} from '@/lib/data'
import { trades } from '@/lib/data'
import {
  categories,
  categoryLabels,
  severities,
  severityLabels,
  severityClasses,
} from '@/lib/ui'
import { cn } from '@/lib/utils'
import { Button, buttonVariants } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import { Label } from '@/components/ui/label'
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
  Check,
  ImagePlus,
  Loader2,
  Sparkles,
} from 'lucide-react'

const samplePhotos = [
  {
    src: '/construction-issue-cracked-concrete-wall.png',
    title: 'Diagonal crack in concrete wall',
    category: 'structural' as Category,
    severity: 'critical' as Severity,
    score: 91,
    description:
      'A diagonal crack is detected propagating through what appears to be a load-bearing concrete element, widening toward an opening. The pattern is consistent with settlement or shear stress.',
    fix: 'Restrict access to the area and commission a structural engineer assessment before any further loading. Likely remediation: epoxy injection grouting or supplementary steel bracing.',
    assignee: 'Mason' as Trade,
  },
  {
    src: '/construction-exposed-electrical-wiring.png',
    title: 'Exposed live electrical conductors',
    category: 'electrical' as Category,
    severity: 'major' as Severity,
    score: 67,
    description:
      'An open junction box with exposed conductors is visible. No cover plate is fitted, leaving live terminals accessible to passing trades.',
    fix: 'De-energize the circuit, terminate conductors correctly and fit a rated cover plate. Verify the installation against DIN VDE 0100.',
    assignee: 'Electrician' as Trade,
  },
  {
    src: '/construction-water-leak-pipe.png',
    title: 'Active water ingress / leak',
    category: 'plumbing' as Category,
    severity: 'major' as Severity,
    score: 62,
    description:
      'Water staining and active moisture are detected on a surface adjacent to plumbing rough-in, indicating a failed joint or connection upstream.',
    fix: 'Pressure-test the supply lines, locate and re-seal the leaking joint, then replace any water-damaged substrate after drying.',
    assignee: 'Plumber' as Trade,
  },
  {
    src: '/construction-missing-guardrail-safety.png',
    title: 'Unprotected edge / fall hazard',
    category: 'safety' as Category,
    severity: 'critical' as Severity,
    score: 86,
    description:
      'An open building edge is detected with no guardrail or edge protection present. Fall height appears to exceed safe limits, posing an immediate fall hazard.',
    fix: 'Install a compliant guardrail system (top rail, mid rail, toe board) before any further work proceeds on this elevation. Barricade in the interim.',
    assignee: 'Scaffolder' as Trade,
  },
  {
    src: '/construction-unfinished-drywall-paint.png',
    title: 'Unfinished drywall seams',
    category: 'finishing' as Category,
    severity: 'minor' as Severity,
    score: 23,
    description:
      'Drywall seams are detected as untaped and unsanded, which will block subsequent priming and painting activities.',
    fix: 'Tape, mud and sand all open seams, then prime before applying the finish coat.',
    assignee: 'Painter' as Trade,
  },
]

type Analysis = (typeof samplePhotos)[number]

export function NewInspection({ projectId }: { projectId: string }) {
  const router = useRouter()
  const { projects, addInspection } = useStore()
  const project = projects.find((p) => p.id === projectId)

  const [selectedPhoto, setSelectedPhoto] = useState<Analysis | null>(null)
  const [analyzing, setAnalyzing] = useState(false)
  const [analysis, setAnalysis] = useState<Analysis | null>(null)

  // editable fields
  const [category, setCategory] = useState<Category>('structural')
  const [severity, setSeverity] = useState<Severity>('major')
  const [assignee, setAssignee] = useState<Trade>('Unassigned')
  const [location, setLocation] = useState('')
  const [note, setNote] = useState('')
  const [dueDate, setDueDate] = useState('')

  const selectPhoto = (p: Analysis) => {
    setSelectedPhoto(p)
    setAnalysis(null)
    setAnalyzing(true)
    setTimeout(() => {
      setAnalysis(p)
      setCategory(p.category)
      setSeverity(p.severity)
      setAssignee(p.assignee)
      setAnalyzing(false)
    }, 1600)
  }

  const handleSave = () => {
    if (!analysis || !selectedPhoto) return
    const now = new Date().toISOString()
    const inspection: Inspection = {
      id: `${projectId}-new-${Date.now()}`,
      projectId,
      photo: selectedPhoto.src,
      title: analysis.title,
      category,
      severity,
      severityScore: analysis.score,
      status: 'open',
      assignee,
      description: analysis.description,
      suggestedFix: analysis.fix,
      note: note || undefined,
      createdAt: now,
      dueDate: dueDate ? new Date(dueDate).toISOString() : undefined,
      location: location || 'Unspecified location',
      timeline: [{ status: 'open', at: now, by: 'AI Inspection' }],
      comments: [],
    }
    addInspection(inspection)
    router.push(`/projects/${projectId}`)
  }

  if (!project) return null

  return (
    <div className="mx-auto max-w-3xl px-4 py-6 md:px-8 md:py-8">
      <Link
        href={`/projects/${projectId}`}
        className="mb-4 inline-flex items-center gap-1.5 text-sm text-muted-foreground transition-colors hover:text-foreground"
      >
        <ArrowLeft className="h-4 w-4" />
        {project.name}
      </Link>

      <h1 className="font-heading text-2xl font-bold text-foreground">
        New inspection entry
      </h1>
      <p className="mt-1 text-sm text-muted-foreground">
        Upload a site photo and let the AI assistant classify the issue.
      </p>

      {/* Step 1: photo */}
      <section className="mt-6 rounded-xl border border-border bg-card p-4 sm:p-5">
        <h2 className="font-heading text-sm font-semibold text-foreground">
          1. Site photo
        </h2>
        <p className="mt-0.5 text-xs text-muted-foreground">
          Choose a photo to simulate an upload from the field.
        </p>

        <div className="mt-4 grid grid-cols-2 gap-3 sm:grid-cols-5">
          {samplePhotos.map((p) => (
            <button
              key={p.src}
              type="button"
              onClick={() => selectPhoto(p)}
              className={cn(
                'relative aspect-square overflow-hidden rounded-lg border-2 transition-all',
                selectedPhoto?.src === p.src
                  ? 'border-accent ring-2 ring-accent/30'
                  : 'border-transparent hover:border-border',
              )}
            >
              <Image
                src={p.src || '/placeholder.svg'}
                alt={p.title}
                fill
                className="object-cover"
                sizes="120px"
              />
              {selectedPhoto?.src === p.src && (
                <span className="absolute right-1 top-1 flex h-5 w-5 items-center justify-center rounded-full bg-accent text-accent-foreground">
                  <Check className="h-3 w-3" />
                </span>
              )}
            </button>
          ))}
        </div>
        {!selectedPhoto && (
          <div className="mt-3 flex items-center gap-2 text-xs text-muted-foreground">
            <ImagePlus className="h-4 w-4" />
            Select a photo above to run AI analysis.
          </div>
        )}
      </section>

      {/* Step 2: AI analysis */}
      {selectedPhoto && (
        <section className="mt-4 rounded-xl border border-border bg-card p-4 sm:p-5">
          <h2 className="flex items-center gap-2 font-heading text-sm font-semibold text-foreground">
            <Sparkles className="h-4 w-4 text-accent" />
            2. AI analysis
          </h2>

          {analyzing && (
            <div className="mt-4 flex items-center gap-3 rounded-lg bg-secondary px-4 py-6 text-sm text-muted-foreground">
              <Loader2 className="h-4 w-4 animate-spin text-accent" />
              Analyzing photo and classifying the detected issue…
            </div>
          )}

          {analysis && !analyzing && (
            <div className="mt-4 space-y-4">
              <div className="rounded-lg border border-accent/30 bg-accent/5 p-4">
                <div className="flex items-start justify-between gap-3">
                  <div>
                    <p className="text-xs font-medium uppercase tracking-wide text-accent">
                      Detected issue
                    </p>
                    <p className="mt-0.5 font-heading text-base font-semibold text-foreground">
                      {analysis.title}
                    </p>
                  </div>
                  <span
                    className={cn(
                      'shrink-0 rounded-full px-2.5 py-0.5 text-xs font-semibold',
                      severityClasses(analysis.severity),
                    )}
                  >
                    {analysis.score}/100 risk
                  </span>
                </div>
                <p className="mt-3 text-sm leading-relaxed text-foreground">
                  {analysis.description}
                </p>
                <div className="mt-3 rounded-md bg-card p-3">
                  <p className="text-xs font-medium text-muted-foreground">
                    Suggested fix
                  </p>
                  <p className="mt-1 text-sm leading-relaxed text-foreground">
                    {analysis.fix}
                  </p>
                </div>
              </div>

              {/* Step 3: editable details */}
              <div className="grid gap-4 sm:grid-cols-2">
                <div className="space-y-1.5">
                  <Label>Category</Label>
                  <Select
                    value={category}
                    onValueChange={(v) => setCategory(v as Category)}
                  >
                    <SelectTrigger className="w-full bg-card">
                      <SelectValue />
                    </SelectTrigger>
                    <SelectContent>
                      {categories.map((c) => (
                        <SelectItem key={c} value={c}>
                          {categoryLabels[c]}
                        </SelectItem>
                      ))}
                    </SelectContent>
                  </Select>
                </div>

                <div className="space-y-1.5">
                  <Label>Severity</Label>
                  <Select
                    value={severity}
                    onValueChange={(v) => setSeverity(v as Severity)}
                  >
                    <SelectTrigger className="w-full bg-card">
                      <SelectValue />
                    </SelectTrigger>
                    <SelectContent>
                      {severities.map((s) => (
                        <SelectItem key={s} value={s}>
                          {severityLabels[s]}
                        </SelectItem>
                      ))}
                    </SelectContent>
                  </Select>
                </div>

                <div className="space-y-1.5">
                  <Label>Assign to trade</Label>
                  <Select
                    value={assignee}
                    onValueChange={(v) => setAssignee(v as Trade)}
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

                <div className="space-y-1.5">
                  <Label htmlFor="due">Due date</Label>
                  <Input
                    id="due"
                    type="date"
                    value={dueDate}
                    onChange={(e) => setDueDate(e.target.value)}
                    className="bg-card"
                  />
                </div>

                <div className="space-y-1.5 sm:col-span-2">
                  <Label htmlFor="location">Location on site</Label>
                  <Input
                    id="location"
                    placeholder="e.g. Level 3 — Unit 3B"
                    value={location}
                    onChange={(e) => setLocation(e.target.value)}
                    className="bg-card"
                  />
                </div>

                <div className="space-y-1.5 sm:col-span-2">
                  <Label htmlFor="note">Manager note</Label>
                  <Textarea
                    id="note"
                    placeholder="Add context, instructions or constraints for the assigned trade…"
                    value={note}
                    onChange={(e) => setNote(e.target.value)}
                    className="min-h-20 bg-card"
                  />
                </div>
              </div>

              <div className="flex items-center justify-end gap-3 border-t border-border pt-4">
                <Link
                  href={`/projects/${projectId}`}
                  className={buttonVariants({ variant: 'ghost' })}
                >
                  Cancel
                </Link>
                <Button onClick={handleSave}>
                  <Check className="h-4 w-4" />
                  Add to inspection log
                </Button>
              </div>
            </div>
          )}
        </section>
      )}
    </div>
  )
}
