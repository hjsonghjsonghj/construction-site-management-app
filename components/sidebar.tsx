'use client'

import Link from 'next/link'
import { usePathname } from 'next/navigation'
import { cn } from '@/lib/utils'
import { LayoutGrid, HardHat, Users, ClipboardCheck } from 'lucide-react'

const nav = [
  { href: '/', label: 'Projects', icon: LayoutGrid, exact: true },
  { href: '/team', label: 'Team & Trades', icon: Users, exact: false },
]

export function Sidebar() {
  const pathname = usePathname()

  return (
    <aside className="sticky top-0 hidden h-svh w-60 shrink-0 flex-col border-r border-sidebar-border bg-sidebar md:flex">
      <div className="flex items-center gap-2.5 px-5 py-5">
        <div className="flex h-9 w-9 items-center justify-center rounded-lg bg-primary text-primary-foreground">
          <HardHat className="h-5 w-5" />
        </div>
        <div className="leading-tight">
          <p className="font-heading text-sm font-bold text-sidebar-foreground">
            SiteWatch
          </p>
          <p className="text-xs text-muted-foreground">Inspections</p>
        </div>
      </div>

      <nav className="flex flex-1 flex-col gap-1 px-3 py-2">
        {nav.map((item) => {
          const active = item.exact
            ? pathname === item.href
            : pathname.startsWith(item.href)
          const Icon = item.icon
          return (
            <Link
              key={item.href}
              href={item.href}
              className={cn(
                'flex items-center gap-3 rounded-lg px-3 py-2 text-sm font-medium transition-colors',
                active
                  ? 'bg-sidebar-accent text-sidebar-foreground'
                  : 'text-muted-foreground hover:bg-sidebar-accent/60 hover:text-sidebar-foreground',
              )}
            >
              <Icon className="h-4 w-4" />
              {item.label}
            </Link>
          )
        })}
      </nav>

      <div className="border-t border-sidebar-border p-3">
        <div className="flex items-center gap-3 rounded-lg px-2 py-2">
          <div className="flex h-8 w-8 items-center justify-center rounded-full bg-accent text-xs font-semibold text-accent-foreground">
            MV
          </div>
          <div className="min-w-0 leading-tight">
            <p className="truncate text-sm font-medium text-sidebar-foreground">
              Markus Vogel
            </p>
            <p className="truncate text-xs text-muted-foreground">
              Site Manager
            </p>
          </div>
        </div>
      </div>
    </aside>
  )
}

export function MobileTopBar() {
  const pathname = usePathname()
  return (
    <div className="flex items-center justify-between border-b border-border bg-card px-4 py-3 md:hidden">
      <div className="flex items-center gap-2">
        <div className="flex h-8 w-8 items-center justify-center rounded-lg bg-primary text-primary-foreground">
          <HardHat className="h-4 w-4" />
        </div>
        <span className="font-heading text-sm font-bold">SiteWatch</span>
      </div>
      <nav className="flex items-center gap-1">
        <Link
          href="/"
          className={cn(
            'rounded-md p-2',
            pathname === '/'
              ? 'bg-secondary text-foreground'
              : 'text-muted-foreground',
          )}
          aria-label="Projects"
        >
          <ClipboardCheck className="h-4 w-4" />
        </Link>
        <Link
          href="/team"
          className={cn(
            'rounded-md p-2',
            pathname.startsWith('/team')
              ? 'bg-secondary text-foreground'
              : 'text-muted-foreground',
          )}
          aria-label="Team"
        >
          <Users className="h-4 w-4" />
        </Link>
      </nav>
    </div>
  )
}
