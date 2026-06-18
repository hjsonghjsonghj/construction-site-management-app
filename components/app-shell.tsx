'use client'

import { StoreProvider } from '@/lib/store'
import { MobileTopBar, Sidebar } from './sidebar'

export function AppShell({ children }: { children: React.ReactNode }) {
  return (
    <StoreProvider>
      <div className="flex min-h-svh bg-background">
        <Sidebar />
        <div className="flex min-w-0 flex-1 flex-col">
          <MobileTopBar />
          <main className="flex-1">{children}</main>
        </div>
      </div>
    </StoreProvider>
  )
}
