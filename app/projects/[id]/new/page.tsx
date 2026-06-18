import { AppShell } from '@/components/app-shell'
import { NewInspection } from '@/components/new-inspection'

export default async function NewInspectionPage({
  params,
}: {
  params: Promise<{ id: string }>
}) {
  const { id } = await params
  return (
    <AppShell>
      <NewInspection projectId={id} />
    </AppShell>
  )
}
