import { useParams } from "react-router-dom"

export function TaskDetailPage() {
  const { taskId } = useParams<{ taskId: string }>()

  return (
    <div className="p-6">
      <h1 className="text-2xl font-semibold">Task #{taskId}</h1>
      <p className="mt-2 text-sm text-muted-foreground">This page is coming soon.</p>
    </div>
  )
}
