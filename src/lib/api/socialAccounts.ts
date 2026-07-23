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

export interface VerificationChallenge {
  verification_code: string
  place_in_bio: boolean
  account: SocialAccount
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

function requestVerification(uuid: string): Promise<VerificationChallenge> {
  return apiRequest<VerificationChallenge>(`/me/social-accounts/${uuid}/verify`, { method: "POST" })
}

function unlink(uuid: string): Promise<void> {
  return apiRequest<void>(`/me/social-accounts/${uuid}`, { method: "DELETE" })
}

export const socialAccountsApi = {
  list,
  link,
  requestVerification,
  unlink,
}
