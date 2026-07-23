import { apiRequest } from "@/lib/apiClient"

export type OtpPurpose = "BANK_ACCOUNT_ADD" | "WITHDRAWAL_CONFIRM" | "PHONE_VERIFY" | "ACCOUNT_DELETE"

export interface OtpChallenge {
  sent_to_masked: string
  expires_at: string
}

function requestOtp(purpose: OtpPurpose): Promise<OtpChallenge> {
  return apiRequest<OtpChallenge>("/me/otp/request", {
    method: "POST",
    body: { purpose, channel: "EMAIL" },
  })
}

export const otpApi = { requestOtp }
