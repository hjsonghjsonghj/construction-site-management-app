'use client'

import {
  createContext,
  useCallback,
  useContext,
  useMemo,
  useState,
} from 'react'
import {
  inspections as seedInspections,
  projects,
  team,
  type Comment,
  type Inspection,
  type Status,
} from '@/lib/data'

interface StoreContextValue {
  inspections: Inspection[]
  projects: typeof projects
  team: typeof team
  addInspection: (i: Inspection) => void
  updateStatus: (id: string, status: Status) => void
  reassign: (id: string, assignee: Inspection['assignee']) => void
  addComment: (id: string, comment: Comment) => void
  getInspection: (id: string) => Inspection | undefined
  getProjectInspections: (projectId: string) => Inspection[]
}

const StoreContext = createContext<StoreContextValue | null>(null)

export function StoreProvider({ children }: { children: React.ReactNode }) {
  const [items, setItems] = useState<Inspection[]>(seedInspections)

  const addInspection = (i: Inspection) => {
    setItems((prev) => [i, ...prev])
  }

  const updateStatus = (id: string, status: Status) => {
    setItems((prev) =>
      prev.map((it) => {
        if (it.id !== id || it.status === status) return it
        return {
          ...it,
          status,
          dueDate: status === 'resolved' ? undefined : it.dueDate,
          timeline: [
            ...it.timeline,
            { status, at: new Date().toISOString(), by: 'M. Vogel' },
          ],
        }
      }),
    )
  }

  const reassign = (id: string, assignee: Inspection['assignee']) => {
    setItems((prev) =>
      prev.map((it) => (it.id === id ? { ...it, assignee } : it)),
    )
  }

  const addComment = (id: string, comment: Comment) => {
    setItems((prev) =>
      prev.map((it) =>
        it.id === id ? { ...it, comments: [...it.comments, comment] } : it,
      ),
    )
  }

  const value = useMemo<StoreContextValue>(
    () => ({
      inspections: items,
      projects,
      team,
      addInspection,
      updateStatus,
      reassign,
      addComment,
      getInspection: (id: string) => items.find((i) => i.id === id),
      getProjectInspections: (projectId: string) =>
        items
          .filter((i) => i.projectId === projectId)
          .sort(
            (a, b) =>
              new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime(),
          ),
    }),
    [items],
  )

  return <StoreContext.Provider value={value}>{children}</StoreContext.Provider>
}

export function useStore() {
  const ctx = useContext(StoreContext)
  if (!ctx) throw new Error('useStore must be used within StoreProvider')
  return ctx
}
