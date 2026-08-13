import { apiRequest } from "@/lib/apiClient"
import { getDeviceInfo } from "@/lib/device"
import type { Money } from "@/lib/api/types"

export type UserStatus = "ACTIVE" | "SUSPENDED" | "BANNED" | "PENDING_DELETION"

export interface AuthUser {
  uuid: string
  first_name: string
  last_name: string
  email: string
  phone: string | null
  status: UserStatus
  email_verified: boolean
  two_factor_enabled: boolean
  created_at: string | null
}

export interface WorkerProfile {
  uuid: string
  username: string
  avatar_url: string | null
  country_code: string | null
  state: string | null
  referral_code: string
  xp_total: number
  level: number
  tasks_completed_count: number
  approval_rate: number
  standing: string
  onboarded: boolean
  onboarding_required: boolean
}

export interface WalletSummary {
  currency: string
  pending: Money
  available: Money
  bonus: Money
  lifetime_earned: Money
  lifetime_withdrawn: Money
  status: string
}

export interface AuthSession {
  token: string
  token_type: string
  user: AuthUser
  profile: WorkerProfile | null
}

export interface MeResponse {
  user: AuthUser
  profile: WorkerProfile | null
  wallet: WalletSummary | null
}

export interface RegisterPayload {
  first_name: string
  last_name: string
  email: string
  username: string
  password: string
  password_confirmation: string
  phone: string
  referral_code?: string
}

export interface LoginPayload {
  login: string
  password: string
  totp_code?: string
}

function register(payload: RegisterPayload): Promise<AuthSession> {
  return apiRequest<AuthSession>("/auth/register", {
    method: "POST",
    auth: false,
    body: { ...payload, device: getDeviceInfo() },
  })
}

function login(payload: LoginPayload): Promise<AuthSession> {
  return apiRequest<AuthSession>("/auth/login", {
    method: "POST",
    auth: false,
    body: { ...payload, device: getDeviceInfo() },
  })
}

function logout(): Promise<void> {
  return apiRequest<void>("/auth/logout", { method: "POST" })
}

function logoutAll(): Promise<void> {
  return apiRequest<void>("/auth/logout-all", { method: "POST" })
}

function refresh(): Promise<AuthSession> {
  return apiRequest<AuthSession>("/auth/token/refresh", { method: "POST" })
}

function me(): Promise<MeResponse> {
  return apiRequest<MeResponse>("/me")
}

function forgotPassword(email: string): Promise<{ message: string }> {
  return apiRequest<{ message: string }>("/auth/password/forgot", {
    method: "POST",
    auth: false,
    body: { email },
  })
}

function resetPassword(payload: {
  email: string
  code: string
  password: string
  password_confirmation: string
}): Promise<{ message: string }> {
  return apiRequest<{ message: string }>("/auth/password/reset", {
    method: "POST",
    auth: false,
    body: payload,
  })
}

function verifyEmail(code: string): Promise<AuthUser> {
  return apiRequest<AuthUser>("/auth/email/verify", {
    method: "POST",
    body: { code },
  })
}

function resendVerification(): Promise<{ sent?: boolean; already_verified?: boolean }> {
  return apiRequest<{ sent?: boolean; already_verified?: boolean }>("/auth/email/resend", {
    method: "POST",
  })
}

export const authApi = {
  register,
  login,
  logout,
  logoutAll,
  refresh,
  me,
  forgotPassword,
  resetPassword,
  verifyEmail,
  resendVerification,
}
