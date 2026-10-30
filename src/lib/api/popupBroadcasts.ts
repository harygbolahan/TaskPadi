import { apiRequest } from "@/lib/apiClient"

export interface PopupBroadcast {
  uuid: string
  title: string
  body: string
  action_url: string | null
  action_label: string | null
  dismissible: boolean
  expires_at: string | null
  sent_at: string | null
}

function getActive(): Promise<PopupBroadcast[]> {
  return apiRequest<PopupBroadcast[]>("/me/popup-broadcasts")
}

function dismiss(uuid: string): Promise<void> {
  return apiRequest<void>(`/me/popup-broadcasts/${uuid}/dismiss`, { method: "POST" })
}

export const popupBroadcastsApi = { getActive, dismiss }
