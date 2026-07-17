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
import { RECENT_TASKS } from "@/data/DashboardMock"
import { formatCurrency } from "@/lib/currency"

export function RecentTasksTable() {
  return (
    <Card className="rounded-2xl p-0">
      <div className="flex items-center justify-between p-5 pb-0">
        <h2 className="font-heading text-lg font-medium">Recent activity</h2>
      </div>
      <div className="overflow-x-auto">
        <Table>
          <TableHeader>
            <TableRow>
              <TableHead>Task</TableHead>
              <TableHead className="hidden sm:table-cell">Platform</TableHead>
              <TableHead>Reward</TableHead>
              <TableHead>Status</TableHead>
              <TableHead className="hidden sm:table-cell">Date</TableHead>
            </TableRow>
          </TableHeader>
          <TableBody>
            {RECENT_TASKS.map((task) => (
              <TableRow key={task.id}>
                <TableCell className="max-w-[160px] truncate font-medium sm:max-w-none">
                  {task.title}
                </TableCell>
                <TableCell className="hidden text-muted-foreground sm:table-cell">
                  {task.platform}
                </TableCell>
                <TableCell className="whitespace-nowrap">{formatCurrency(task.reward)}</TableCell>
                <TableCell>
                  <TaskStatusBadge status={task.status} />
                </TableCell>
                <TableCell className="hidden text-muted-foreground sm:table-cell">
                  {task.date}
                </TableCell>
              </TableRow>
            ))}
          </TableBody>
        </Table>
      </div>
    </Card>
  )
}
