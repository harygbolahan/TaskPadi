import { Link } from "react-router-dom"
import { Clock } from "lucide-react"

import { Badge } from "@/components/ui/Badge"
import { Button } from "@/components/ui/Button"
import { Card } from "@/components/ui/Card"
import type { TaskListing } from "@/data/Tasks"
import { formatCurrency } from "@/lib/currency"

export function TaskCard({ task }: { task: TaskListing }) {
  return (
    <Card className="rounded-2xl p-5">
      <div className="flex items-start justify-between gap-3">
        <div className="flex flex-wrap gap-1.5">
          <Badge variant="secondary">{task.platform}</Badge>
          <Badge variant="outline">{task.category}</Badge>
        </div>
        <span className="shrink-0 text-lg font-semibold text-primary">
          {formatCurrency(task.reward)}
        </span>
      </div>

      <h3 className="mt-3 font-heading text-base font-medium">{task.title}</h3>
      <p className="mt-1 text-sm text-muted-foreground">{task.description}</p>

      <div className="mt-4 flex items-center justify-between">
        <span className="flex items-center gap-1 text-xs text-muted-foreground">
          <Clock className="size-3.5" />
          {task.estimatedMinutes} min &middot; {task.country}
        </span>
        <Button size="sm" nativeButton={false} render={<Link to={`/tasks/${task.id}`} />}>
          View task
        </Button>
      </div>
    </Card>
  )
}
