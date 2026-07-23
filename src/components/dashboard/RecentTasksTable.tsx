import { Link } from "react-router-dom"
import { ArrowRight } from "lucide-react"

import { Card } from "@/components/ui/Card"
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/Table"
import { TaskStatusBadge } from "@/components/TaskStatusBadge"
import type { Assignment } from "@/lib/api/assignments"
import { getTaskTypeMeta } from "@/lib/taskTypeMeta"
import { mapAssignmentStatusToDisplay } from "@/lib/taskStatus"
import { cn } from "@/lib/utils"

function formatDate(iso: string | null): string {
  if (!iso) return "—"
  return new Intl.DateTimeFormat("en-GB", {
    day: "2-digit",
    month: "short",
    hour: "numeric",
    minute: "2-digit",
    hour12: true,
  }).format(new Date(iso))
}

interface RecentTasksTableProps {
  assignments: Assignment[]
}

export function RecentTasksTable({ assignments }: RecentTasksTableProps) {
  return (
    <Card className="relative overflow-hidden rounded-3xl border-0 p-0 shadow-[0_4px_20px_-4px_rgba(0,0,0,0.05)] transition-all duration-300 before:absolute before:top-0 before:right-0 before:left-0 before:h-[2.5px] before:rounded-t-3xl before:bg-linear-to-r before:from-primary/50 before:via-emerald-400/30 before:to-transparent hover:shadow-[0_8px_30px_-6px_rgba(0,0,0,0.08)]">
      <div className="flex items-center justify-between p-4.5 pb-2 sm:p-5.5 sm:pb-3">
        <div>
          <h2 className="font-heading text-base font-bold text-foreground">
            Recent activity
          </h2>
          <p className="text-[10px] font-semibold tracking-wider text-muted-foreground uppercase">
            Activity logs
          </p>
        </div>
        <Link
          to="/my-tasks"
          className="inline-flex items-center gap-1 text-xs font-semibold text-primary transition-colors hover:text-primary/80"
        >
          View history <ArrowRight className="size-3" />
        </Link>
      </div>

      <div className="overflow-x-auto">
        <Table>
          <TableHeader>
            <TableRow className="border-b border-muted/30 bg-muted/20">
              <TableHead className="px-4 py-2.5 text-xs font-semibold sm:px-5 sm:py-3">
                Task description
              </TableHead>
              <TableHead className="hidden py-3 text-xs font-semibold sm:table-cell">
                Platform
              </TableHead>
              <TableHead className="py-3 text-xs font-semibold">
                Reward
              </TableHead>
              <TableHead className="py-3 text-xs font-semibold">
                Status
              </TableHead>
              <TableHead className="hidden px-5 py-3 text-xs font-semibold sm:table-cell">
                Date
              </TableHead>
            </TableRow>
          </TableHeader>
          <TableBody>
            {assignments.length === 0 ? (
              <TableRow>
                <TableCell colSpan={5} className="px-5 py-8 text-center text-xs text-muted-foreground">
                  No activity yet — accept a task to get started.
                </TableCell>
              </TableRow>
            ) : (
              assignments.map((assignment) => {
                const meta = getTaskTypeMeta(assignment.task?.type ?? "")
                const IconComp = meta.icon
                const date = assignment.completed_at ?? assignment.submitted_at ?? assignment.accepted_at

                return (
                  <TableRow
                    key={assignment.uuid}
                    className="group/row border-b border-border/30 transition-all last:border-0 hover:bg-muted/20"
                  >
                    <TableCell className="max-w-[180px] truncate px-4 py-3 text-xs font-medium text-foreground/90 sm:max-w-none sm:px-5 sm:py-3.5">
                      {assignment.task?.title ?? "Untitled task"}
                    </TableCell>
                    <TableCell className="hidden py-3.5 sm:table-cell">
                      <span
                        className={cn(
                          "inline-flex items-center gap-1.5 rounded-full border px-2 py-0.5 text-[10px] font-semibold",
                          meta.tagStyle
                        )}
                      >
                        <IconComp className="size-3" />
                        {meta.label}
                      </span>
                    </TableCell>
                    <TableCell className="py-3.5 text-xs font-semibold whitespace-nowrap text-foreground">
                      {assignment.task?.reward.formatted ?? "—"}
                    </TableCell>
                    <TableCell className="py-3.5">
                      <TaskStatusBadge status={mapAssignmentStatusToDisplay(assignment.status)} />
                    </TableCell>
                    <TableCell className="hidden px-5 py-3.5 text-xs font-medium text-muted-foreground sm:table-cell">
                      {formatDate(date)}
                    </TableCell>
                  </TableRow>
                )
              })
            )}
          </TableBody>
        </Table>
      </div>
    </Card>
  )
}
