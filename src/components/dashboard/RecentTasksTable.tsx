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

export function RecentTasksTable() {
  return (
    <Card className="rounded-2xl p-0">
      <div className="flex items-center justify-between p-5 pb-0">
        <h2 className="font-heading text-lg font-medium">Recent activity</h2>
      </div>
      <Table>
        <TableHeader>
          <TableRow>
            <TableHead>Task</TableHead>
            <TableHead>Platform</TableHead>
            <TableHead>Reward</TableHead>
            <TableHead>Status</TableHead>
            <TableHead>Date</TableHead>
          </TableRow>
        </TableHeader>
        <TableBody>
          {RECENT_TASKS.map((task) => (
            <TableRow key={task.id}>
              <TableCell className="font-medium">{task.title}</TableCell>
              <TableCell className="text-muted-foreground">{task.platform}</TableCell>
              <TableCell>${task.reward.toFixed(2)}</TableCell>
              <TableCell>
                <TaskStatusBadge status={task.status} />
              </TableCell>
              <TableCell className="text-muted-foreground">{task.date}</TableCell>
            </TableRow>
          ))}
        </TableBody>
      </Table>
    </Card>
  )
}
