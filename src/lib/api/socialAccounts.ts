import { apiRequest } from "@/lib/apiClient"

export type SocialPlatform = "INSTAGRAM" | "TIKTOK" | "TELEGRAM" | "YOUTUBE" | "X" | "FACEBOOK"

export interface SocialAccount {
  uuid: string
  platform: SocialPlatform
  handle: string
  profile_url: string
  status: string
  verified_at: string | null
}

function list(): Promise<SocialAccount[]> {
  return apiRequest<SocialAccount[]>("/me/social-accounts")
}

function link(platform: SocialPlatform, handle: string): Promise<SocialAccount> {
  return apiRequest<SocialAccount>("/me/social-accounts", {
    method: "POST",
    body: { platform, handle },
  })
}

function unlink(uuid: string): Promise<void> {
  return apiRequest<void>(`/me/social-accounts/${uuid}`, { method: "DELETE" })
}

export const socialAccountsApi = {
  list,
  link,
  unlink,
}
