import { AppShell } from '@/components/app-shell'
import { SiteDetail } from '@/components/site-detail'

export default async function ProjectPage({
  params,
}: {
  params: Promise<{ id: string }>
}) {
  const { id } = await params
  return (
    <AppShell>
      <SiteDetail projectId={id} />
    </AppShell>
  )
}
