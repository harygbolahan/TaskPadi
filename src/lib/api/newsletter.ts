import { apiRequest } from "@/lib/apiClient"

function subscribe(email: string): Promise<{ subscribed: boolean }> {
  return apiRequest<{ subscribed: boolean }>("/newsletter/subscribe", {
    method: "POST",
    auth: false,
    body: { email },
  })
}

export const newsletterApi = { subscribe }
