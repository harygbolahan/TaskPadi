import { apiRequest } from "@/lib/apiClient"
import type { WorkerProfile } from "@/lib/api/auth"

export interface UpdateProfilePayload {
  username?: string
  state?: string
  avatar_key?: string
}

function updateProfile(payload: UpdateProfilePayload): Promise<WorkerProfile> {
  return apiRequest<WorkerProfile>("/me/profile", { method: "PATCH", body: payload })
}

export interface AvatarUploadTicket {
  key: string
  upload_url: string
  method: string
  headers: Record<string, string>
  expires_at: string
}

function getAvatarUploadUrl(): Promise<AvatarUploadTicket> {
  return apiRequest<AvatarUploadTicket>("/me/avatar/upload-url", { method: "POST" })
}

export const profileApi = { updateProfile, getAvatarUploadUrl }
