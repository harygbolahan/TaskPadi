import * as React from "react"
import { CheckCircle2, Clock, RotateCw, Hourglass, XCircle, AlertTriangle } from "lucide-react"
import { cn } from "@/lib/utils"
import type { MyTaskStatus } from "@/data/MyTasks"

interface TaskStatusBadgeProps {
  status: MyTaskStatus | string
  className?: string
  showIcon?: boolean
}

const STATUS_CONFIG: Record<
  string,
  {
    label: string
    icon: React.ElementType
    className: string
  }
> = {
  Approved: {
    label: "Approved",
    icon: CheckCircle2,
    className: "bg-emerald-500/10 text-emerald-600 dark:text-emerald-400 border-emerald-500/20 shadow-sm shadow-emerald-500/5",
  },
  Submitted: {
    label: "Submitted",
    icon: Clock,
    className: "bg-sky-500/10 text-sky-600 dark:text-sky-400 border-sky-500/20",
  },
  "In Progress": {
    label: "In Progress",
    icon: RotateCw,
    className: "bg-amber-500/10 text-amber-600 dark:text-amber-400 border-amber-500/20 animate-pulse-subtle",
  },
  Pending: {
    label: "Pending",
    icon: Hourglass,
    className: "bg-purple-500/10 text-purple-600 dark:text-purple-400 border-purple-500/20",
  },
  Rejected: {
    label: "Rejected",
    icon: XCircle,
    className: "bg-rose-500/10 text-rose-600 dark:text-rose-400 border-rose-500/20",
  },
  Expired: {
    label: "Expired",
    icon: AlertTriangle,
    className: "bg-muted text-muted-foreground border-border",
  },
}

export function TaskStatusBadge({ status, className, showIcon = true }: TaskStatusBadgeProps) {
  const config = STATUS_CONFIG[status] || {
    label: status,
    icon: Clock,
    className: "bg-muted text-muted-foreground border-border",
  }

  const Icon = config.icon

  return (
    <span
      className={cn(
        "inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full text-xs font-semibold border transition-colors",
        config.className,
        className
      )}
    >
      {showIcon && <Icon className="size-3.5 shrink-0" />}
      <span>{config.label}</span>
    </span>
  )
}
