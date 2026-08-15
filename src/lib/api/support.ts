import { apiRequest, getStoredToken } from "@/lib/apiClient"

const API_BASE_URL = (import.meta.env.VITE_API_BASE_URL as string | undefined) ?? "https://server.taskpadi.ng/api/v1"

export type TicketStatus = "OPEN" | "RESOLVED" | "CLOSED"
export type TicketMode = "BOT" | "AWAITING_HUMAN" | "HUMAN"
export type SenderType = "WORKER" | "ADMIN" | "BOT"
export type TicketCategory = "PAYOUTS" | "TASKS" | "ACCOUNT" | "SECURITY" | "OTHER"

export interface SupportMessage {
  uuid: string
  sender_type: SenderType
  sender_name: string | null
  body: string | null
  has_attachment: boolean
  attachment_mime_type: string | null
  created_at: string
}

export interface SupportTicket {
  uuid: string
  subject: string
  category: TicketCategory
  status: TicketStatus
  mode: TicketMode
  created_at: string
  last_message_at: string | null
  unread_count: number
  messages: SupportMessage[]
}

export interface SupportUploadTicket {
  key: string
  upload_url: string
  method: string
  headers: Record<string, string>
  expires_at: string
}

function getCurrentTicket(): Promise<SupportTicket | null> {
  return apiRequest<SupportTicket | null>("/me/support/ticket")
}

function openTicket(payload: {
  subject: string
  category: TicketCategory
  body?: string
  attachment_key?: string
}): Promise<SupportTicket> {
  return apiRequest<SupportTicket>("/me/support/tickets", { method: "POST", body: payload })
}

function listMessages(ticketUuid: string): Promise<SupportMessage[]> {
  return apiRequest<SupportMessage[]>(`/me/support/tickets/${ticketUuid}/messages`)
}

function sendMessage(
  ticketUuid: string,
  payload: { body?: string; attachment_key?: string }
): Promise<SupportTicket> {
  return apiRequest<SupportTicket>(`/me/support/tickets/${ticketUuid}/messages`, {
    method: "POST",
    body: payload,
  })
}

function escalate(ticketUuid: string): Promise<SupportTicket> {
  return apiRequest<SupportTicket>(`/me/support/tickets/${ticketUuid}/escalate`, { method: "POST" })
}

function markRead(ticketUuid: string): Promise<void> {
  return apiRequest<void>(`/me/support/tickets/${ticketUuid}/read`, { method: "POST" })
}

function requestUploadUrl(): Promise<SupportUploadTicket> {
  return apiRequest<SupportUploadTicket>("/me/support/upload-url", { method: "POST" })
}

/** Mirrors tasksApi.uploadProofFile's ticket/PUT mechanics exactly. */
async function uploadAttachment(ticket: SupportUploadTicket, file: File): Promise<void> {
  const headers: Record<string, string> = { ...ticket.headers }
  const matches = ticket.upload_url.startsWith(API_BASE_URL)
  const token = getStoredToken()
  // eslint-disable-next-line no-console -- temporary diagnostic, remove after debugging the 401
  console.log("[support-upload-debug]", { upload_url: ticket.upload_url, API_BASE_URL, matches, hasToken: !!token })
  if (matches) {
    if (token) headers.Authorization = `Bearer ${token}`
  }

  const response = await fetch(ticket.upload_url, {
    method: ticket.method,
    headers,
    body: file,
  })

  if (!response.ok) {
    throw new Error("Failed to upload attachment. Please try again.")
  }
}

/** Auth-gated byte stream — fetch with a bearer token and turn into an object URL, not a raw <img src>. */
async function fetchAttachmentBlobUrl(ticketUuid: string, messageUuid: string): Promise<string> {
  const token = getStoredToken()
  const response = await fetch(
    `${API_BASE_URL}/me/support/tickets/${ticketUuid}/messages/${messageUuid}/attachment`,
    { headers: token ? { Authorization: `Bearer ${token}` } : {} }
  )

  if (!response.ok) {
    throw new Error("Failed to load attachment.")
  }

  const blob = await response.blob()
  return URL.createObjectURL(blob)
}

export const supportApi = {
  getCurrentTicket,
  openTicket,
  listMessages,
  sendMessage,
  escalate,
  markRead,
  requestUploadUrl,
  uploadAttachment,
  fetchAttachmentBlobUrl,
}
