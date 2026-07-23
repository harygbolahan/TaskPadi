import { apiRequest, apiRequestPaginated, type PaginatedResult } from "@/lib/apiClient"
import type { Money } from "@/lib/api/types"

export type AssignmentStatus = "ACTIVE" | "SUBMITTED" | "COMPLETED" | "EXPIRED" | "ABANDONED" | "REJECTED_FINAL"

export type ProofKind = "SCREENSHOT" | "TEXT" | "URL"

export interface ProofRequirement {
  kind: ProofKind
  required: boolean
  label: string | null
  hint: string | null
}

export interface AssignmentTask {
  uuid: string
  type: string
  category: { uuid: string; name: string; slug: string } | null
  title: string
  instructions: string
  target_url: string | null
  reward: Money
  total_slots: number
  slots_remaining: number
  proof_requirements: ProofRequirement[]
  status: string
  expires_at: string | null
}

export interface SubmissionProof {
  kind: ProofKind
  text_value: string | null
  url_value: string | null
}

export type SubmissionStatus = "PENDING_REVIEW" | "APPROVED" | "REJECTED" | "AUTO_REJECTED" | "CANCELLED"

export interface Submission {
  uuid: string
  attempt_number: number
  status: SubmissionStatus
  submitted_at: string | null
  reviewed_at: string | null
  review_sla_at: string | null
  rejection_reason_code: string | null
  rejection_note: string | null
  proofs?: SubmissionProof[]
}

export interface Assignment {
  uuid: string
  status: AssignmentStatus
  accepted_at: string | null
  expires_at: string | null
  submitted_at: string | null
  completed_at: string | null
  attempts_used: number
  task: AssignmentTask | null
  latest_submission?: Submission | null
}

export interface AssignmentsSummary {
  total_earned: Money
  in_progress_count: number
  pending_review_count: number
  approval_rate: number
}

export interface ProofItemInput {
  kind: ProofKind
  s3_key?: string
  text_value?: string
  url_value?: string
}

function listAssignments(params?: { limit?: number; status?: AssignmentStatus; cursor?: string }): Promise<PaginatedResult<Assignment[]>> {
  const query = new URLSearchParams()
  if (params?.limit) query.set("limit", String(params.limit))
  if (params?.status) query.set("status", params.status)
  if (params?.cursor) query.set("cursor", params.cursor)
  const suffix = query.toString() ? `?${query.toString()}` : ""
  return apiRequestPaginated<Assignment[]>(`/me/assignments${suffix}`)
}

function getAssignmentsSummary(): Promise<AssignmentsSummary> {
  return apiRequest<AssignmentsSummary>("/me/assignments/summary")
}

function getAssignment(uuid: string): Promise<Assignment> {
  return apiRequest<Assignment>(`/me/assignments/${uuid}`)
}

function abandonAssignment(uuid: string): Promise<Assignment> {
  return apiRequest<Assignment>(`/me/assignments/${uuid}/abandon`, { method: "POST" })
}

function submitProof(uuid: string, items: ProofItemInput[]): Promise<Submission> {
  return apiRequest<Submission>(`/me/assignments/${uuid}/submit`, { method: "POST", body: { items } })
}

export const assignmentsApi = {
  listAssignments,
  getAssignmentsSummary,
  getAssignment,
  abandonAssignment,
  submitProof,
}
