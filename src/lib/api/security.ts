import { apiRequest } from "@/lib/apiClient"

function changePassword(currentPassword: string, newPassword: string): Promise<void> {
  return apiRequest<void>("/me/password/change", {
    method: "POST",
    body: {
      current_password: currentPassword,
      new_password: newPassword,
      new_password_confirmation: newPassword,
    },
  })
}

export interface TwoFactorSetup {
  secret: string
  otpauth_url: string
}

export interface TwoFactorConfirmResult {
  enabled: boolean
  recovery_codes: string[]
}

function setup2fa(): Promise<TwoFactorSetup> {
  return apiRequest<TwoFactorSetup>("/me/2fa/setup", { method: "POST" })
}

function confirm2fa(code: string): Promise<TwoFactorConfirmResult> {
  return apiRequest<TwoFactorConfirmResult>("/me/2fa/confirm", { method: "POST", body: { code } })
}

function disable2fa(currentPassword: string): Promise<void> {
  return apiRequest<void>("/me/2fa/disable", { method: "POST", body: { current_password: currentPassword } })
}

export const securityApi = { changePassword, setup2fa, confirm2fa, disable2fa }
