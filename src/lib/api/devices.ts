import { apiRequest } from "@/lib/apiClient"

export interface Device {
  uuid: string
  name: string | null
  platform: string | null
  app_version: string | null
  trusted: boolean
  last_used_at: string | null
  is_current: boolean
}

function list(): Promise<Device[]> {
  return apiRequest<Device[]>("/me/devices")
}

function revoke(uuid: string): Promise<void> {
  return apiRequest<void>(`/me/devices/${uuid}`, { method: "DELETE" })
}

export const devicesApi = { list, revoke }
