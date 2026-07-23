import type { AssignmentStatus } from "@/lib/api/assignments"

export type DisplayTaskStatus = "In Progress" | "Submitted" | "Approved" | "Rejected" | "Expired" | "Abandoned"

const ASSIGNMENT_STATUS_MAP: Record<AssignmentStatus, DisplayTaskStatus> = {
  ACTIVE: "In Progress",
  SUBMITTED: "Submitted",
  COMPLETED: "Approved",
  EXPIRED: "Expired",
  ABANDONED: "Abandoned",
  REJECTED_FINAL: "Rejected",
}

export function mapAssignmentStatusToDisplay(status: AssignmentStatus): DisplayTaskStatus {
  return ASSIGNMENT_STATUS_MAP[status]
}
