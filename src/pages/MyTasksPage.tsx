import { Card } from "@/components/ui/Card"
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/Table"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/Tabs"
import { TaskStatusBadge } from "@/components/TaskStatusBadge"
import { MY_TASKS, type MyTaskStatus } from "@/data/MyTasks"
import { formatCurrency } from "@/lib/currency"

const STATUS_TABS: MyTaskStatus[] = [
  "Pending",
  "In Progress",
  "Submitted",
  "Approved",
  "Rejected",
  "Expired",
]

function TaskTable({ status }: { status: MyTaskStatus }) {
  const tasks = MY_TASKS.filter((task) => task.status === status)

  if (tasks.length === 0) {
    return (
      <p className="py-10 text-center text-sm text-muted-foreground">
        No {status.toLowerCase()} tasks.
      </p>
    )
  }

  return (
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
          {tasks.map((task) => (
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
  )
}

export function MyTasksPage() {
  return (
    <div className="flex flex-col gap-6 p-6">
      <div>
        <h1 className="text-2xl font-semibold">My tasks</h1>
        <p className="mt-1 text-sm text-muted-foreground">
          Track the tasks you've accepted, submitted, and completed.
        </p>
      </div>

      <Card className="rounded-2xl p-5">
        <Tabs defaultValue="Pending">
          <TabsList className="flex-wrap">
            {STATUS_TABS.map((status) => (
              <TabsTrigger key={status} value={status}>
                {status}
              </TabsTrigger>
            ))}
          </TabsList>
          {STATUS_TABS.map((status) => (
            <TabsContent key={status} value={status} className="mt-4">
              <TaskTable status={status} />
            </TabsContent>
          ))}
        </Tabs>
      </Card>
    </div>
  )
}
