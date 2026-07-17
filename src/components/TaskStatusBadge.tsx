import { Badge } from "@/components/ui/Badge"

const STATUS_VARIANT = {
  Completed: "default",
  Approved: "default",
  Pending: "secondary",
  "In Progress": "secondary",
  Submitted: "secondary",
  Rejected: "destructive",
  Expired: "outline",
} as const

export function TaskStatusBadge({ status }: { status: keyof typeof STATUS_VARIANT }) {
  return <Badge variant={STATUS_VARIANT[status]}>{status}</Badge>
}
