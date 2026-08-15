import { apiRequest, apiRequestPaginated, getStoredToken, type PaginatedResult } from "@/lib/apiClient"
import type { Money } from "@/lib/api/types"
import type { Assignment, ProofRequirement } from "@/lib/api/assignments"

const API_BASE_URL = (import.meta.env.VITE_API_BASE_URL as string | undefined) ?? "https://server.taskpadi.ng/api/v1"

export interface TaskListing {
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

export interface TaskFeedStats {
  available_tasks: number
  reward_pool: Money
}

export interface UploadTicket {
  s3_key: string
  upload_url: string
  method: string
  headers: Record<string, string>
  expires_at: string
}

function listTasks(params?: {
  category?: string
  search?: string
  sort?: "reward_desc" | "reward_asc"
  cursor?: string
  limit?: number
}): Promise<PaginatedResult<TaskListing[]>> {
  const query = new URLSearchParams()
  if (params?.category) query.set("category", params.category)
  if (params?.search) query.set("search", params.search)
  if (params?.sort) query.set("sort", params.sort)
  if (params?.cursor) query.set("cursor", params.cursor)
  if (params?.limit) query.set("limit", String(params.limit))
  const suffix = query.toString() ? `?${query.toString()}` : ""
  return apiRequestPaginated<TaskListing[]>(`/tasks${suffix}`)
}

function getTaskStats(): Promise<TaskFeedStats> {
  return apiRequest<TaskFeedStats>("/tasks/stats")
}

function getTask(uuid: string): Promise<TaskListing> {
  return apiRequest<TaskListing>(`/tasks/${uuid}`)
}

function acceptTask(uuid: string): Promise<Assignment> {
  return apiRequest<Assignment>(`/tasks/${uuid}/accept`, { method: "POST" })
}

function requestProofUploadUrl(uuid: string): Promise<UploadTicket> {
  return apiRequest<UploadTicket>(`/tasks/${uuid}/proof-upload-url`, { method: "POST" })
}

/**
 * Uploads proof bytes directly to the ticket's target — outside the JSON
 * envelope (the response is a raw 204/redirect, not `{success, data}`). The
 * bearer token is only attached when the ticket points back at our own API
 * (true for local-dev's on-disk proof storage); a real S3 presigned URL must
 * not receive an extra header or its signature breaks.
 */
async function uploadProofFile(ticket: UploadTicket, file: File): Promise<void> {
  const headers: Record<string, string> = { ...ticket.headers }
  if (ticket.upload_url.startsWith(API_BASE_URL)) {
    const token = getStoredToken()
    if (token) headers.Authorization = `Bearer ${token}`
  }

  const response = await fetch(ticket.upload_url, {
    method: ticket.method,
    headers,
    body: file,
  })

  if (!response.ok) {
    throw new Error("Failed to upload proof file. Please try again.")
  }
}

export const tasksApi = {
  listTasks,
  getTaskStats,
  getTask,
  acceptTask,
  requestProofUploadUrl,
  uploadProofFile,
}
