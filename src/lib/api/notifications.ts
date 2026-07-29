import { apiRequest, apiRequestPaginated, type PaginatedResult } from "@/lib/apiClient"

export type NotificationType = "task" | "withdrawal" | "reward" | "promotion" | "announcement" | "security" | "support"

export interface AppNotification {
  uuid: string
  type: NotificationType
  title: string
  description: string
  read_at: string | null
  created_at: string
}

export type NotificationCategory = "TASKS" | "EARNINGS" | "WITHDRAWALS" | "ACHIEVEMENTS" | "MARKETING" | "SECURITY"
export type NotificationChannel = "PUSH" | "EMAIL" | "IN_APP"

export interface NotificationPreferenceCategory {
  category: NotificationCategory
  locked: boolean
  channels: { channel: NotificationChannel; enabled: boolean }[]
}

function getNotifications(params?: { limit?: number; unreadOnly?: boolean; cursor?: string }): Promise<PaginatedResult<AppNotification[]>> {
  const query = new URLSearchParams()
  if (params?.limit) query.set("limit", String(params.limit))
  if (params?.unreadOnly) query.set("unread_only", "1")
  if (params?.cursor) query.set("cursor", params.cursor)
  const suffix = query.toString() ? `?${query.toString()}` : ""
  return apiRequestPaginated<AppNotification[]>(`/me/notifications${suffix}`)
}

function markAsRead(uuid: string): Promise<void> {
  return apiRequest<void>(`/me/notifications/${uuid}/read`, { method: "POST" })
}

function markAllAsRead(): Promise<void> {
  return apiRequest<void>("/me/notifications/read-all", { method: "POST" })
}

function deleteNotification(uuid: string): Promise<void> {
  return apiRequest<void>(`/me/notifications/${uuid}`, { method: "DELETE" })
}

function clearAll(): Promise<void> {
  return apiRequest<void>("/me/notifications", { method: "DELETE" })
}

function getPreferences(): Promise<NotificationPreferenceCategory[]> {
  return apiRequest<NotificationPreferenceCategory[]>("/me/notifications/preferences")
}

function updatePreference(category: NotificationCategory, channel: NotificationChannel, enabled: boolean): Promise<void> {
  return apiRequest<void>("/me/settings", {
    method: "PATCH",
    body: { notifications: [{ category, channel, enabled }] },
  })
}

export const notificationsApi = {
  getNotifications,
  markAsRead,
  markAllAsRead,
  deleteNotification,
  clearAll,
  getPreferences,
  updatePreference,
}
