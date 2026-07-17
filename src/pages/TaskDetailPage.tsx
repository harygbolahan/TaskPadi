import * as React from "react"
import { Link, useParams } from "react-router-dom"
import { ExternalLink, Flag, Upload } from "lucide-react"

import { Badge } from "@/components/ui/Badge"
import { Button } from "@/components/ui/Button"
import { Card } from "@/components/ui/Card"
import { Textarea } from "@/components/ui/Textarea"
import { TASKS } from "@/data/Tasks"
import { formatCurrency } from "@/lib/currency"

export function TaskDetailPage() {
  const { taskId } = useParams<{ taskId: string }>()
  const task = TASKS.find((t) => t.id === taskId)
  const [reportOpen, setReportOpen] = React.useState(false)

  if (!task) {
    return (
      <div className="p-6">
        <h1 className="text-2xl font-semibold">Task not found</h1>
        <p className="mt-2 text-sm text-muted-foreground">
          This task may have expired or been removed.
        </p>
        <Button className="mt-4" nativeButton={false} render={<Link to="/tasks" />}>
          Back to marketplace
        </Button>
      </div>
    )
  }

  return (
    <div className="mx-auto flex max-w-3xl flex-col gap-6 p-6">
      <div>
        <div className="flex flex-wrap gap-1.5">
          <Badge variant="secondary">{task.platform}</Badge>
          <Badge variant="outline">{task.category}</Badge>
        </div>
        <h1 className="mt-3 text-2xl font-semibold">{task.title}</h1>
        <p className="mt-1 text-sm text-muted-foreground">{task.description}</p>
      </div>

      <Card className="rounded-2xl p-5">
        <div className="flex items-center justify-between">
          <p className="text-sm text-muted-foreground">Reward</p>
          <p className="text-xl font-semibold text-primary">{formatCurrency(task.reward)}</p>
        </div>
      </Card>

      <Card className="rounded-2xl p-5">
        <h2 className="font-heading text-lg font-medium">Instructions</h2>
        <ol className="mt-3 flex flex-col gap-2">
          {task.instructions.map((step, index) => (
            <li key={index} className="flex gap-3 text-sm">
              <span className="flex size-5 shrink-0 items-center justify-center rounded-full bg-primary/10 text-xs font-medium text-primary">
                {index + 1}
              </span>
              {step}
            </li>
          ))}
        </ol>

        <Button
          variant="outline"
          className="mt-4"
          nativeButton={false}
          render={<a href={task.link} target="_blank" rel="noreferrer" />}
        >
          Open task link
          <ExternalLink />
        </Button>
      </Card>

      <Card className="rounded-2xl p-5">
        <h2 className="font-heading text-lg font-medium">Submit proof</h2>
        <label className="mt-3 flex cursor-pointer flex-col items-center justify-center gap-2 rounded-xl border border-dashed border-border p-8 text-center hover:bg-muted/50">
          <Upload className="size-6 text-muted-foreground" />
          <span className="text-sm font-medium">Upload screenshot</span>
          <span className="text-xs text-muted-foreground">PNG or JPG, up to 5MB</span>
          <input type="file" accept="image/*" className="hidden" />
        </label>

        <div className="mt-5 flex flex-col gap-3 sm:flex-row">
          <Button className="flex-1">Submit for review</Button>
          <Button
            variant="outline"
            className="flex-1"
            nativeButton={false}
            render={<Link to="/tasks" />}
          >
            Skip task
          </Button>
        </div>
      </Card>

      <div>
        <button
          type="button"
          onClick={() => setReportOpen((v) => !v)}
          className="flex items-center gap-1.5 text-sm text-muted-foreground hover:text-foreground"
        >
          <Flag className="size-3.5" />
          Report an issue with this task
        </button>

        {reportOpen ? (
          <Card className="mt-3 rounded-2xl p-5">
            <Textarea placeholder="Describe the issue..." rows={3} />
            <Button size="sm" className="mt-3">
              Submit report
            </Button>
          </Card>
        ) : null}
      </div>
    </div>
  )
}
