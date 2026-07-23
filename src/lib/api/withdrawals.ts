import { apiRequest, apiRequestPaginated, type PaginatedResult } from "@/lib/apiClient"
import type { Money } from "@/lib/api/types"

export type WithdrawalStatus = "PENDING_REVIEW" | "APPROVED" | "PROCESSING" | "PAID" | "FAILED" | "REJECTED" | "REVERSED"

export interface Withdrawal {
  uuid: string
  amount: Money
  fee: Money
  net_amount: Money
  status: WithdrawalStatus
  bank_account?: { uuid: string; bank_name: string | null; masked_number: string } | Record<string, never>
  rejection_reason_code: string | null
  rejection_note: string | null
  paid_at: string | null
  created_at: string | null
}

export interface WithdrawalQuote {
  amount_kobo: number
  fee_kobo: number
  net_amount_kobo: number
  limits: {
    min_amount_kobo: number
    max_amount_kobo: number
    daily_remaining_kobo: number
  }
}

function listWithdrawals(params?: { limit?: number; status?: WithdrawalStatus; cursor?: string }): Promise<PaginatedResult<Withdrawal[]>> {
  const query = new URLSearchParams()
  if (params?.limit) query.set("limit", String(params.limit))
  if (params?.status) query.set("status", params.status)
  if (params?.cursor) query.set("cursor", params.cursor)
  const suffix = query.toString() ? `?${query.toString()}` : ""
  return apiRequestPaginated<Withdrawal[]>(`/me/withdrawals${suffix}`)
}

function getWithdrawalQuote(amountKobo: number): Promise<WithdrawalQuote> {
  return apiRequest<WithdrawalQuote>(`/me/withdrawals/quote?amount_kobo=${amountKobo}`)
}

function requestWithdrawal(amountKobo: number, bankAccountUuid: string, otpCode: string): Promise<Withdrawal> {
  const idempotencyKey = crypto.randomUUID()
  return apiRequest<Withdrawal>("/me/withdrawals", {
    method: "POST",
    headers: { "Idempotency-Key": idempotencyKey },
    body: { amount_kobo: amountKobo, bank_account_uuid: bankAccountUuid, otp_code: otpCode },
  })
}

function cancelWithdrawal(uuid: string): Promise<Withdrawal> {
  return apiRequest<Withdrawal>(`/me/withdrawals/${uuid}/cancel`, { method: "POST" })
}

export const withdrawalsApi = {
  listWithdrawals,
  getWithdrawalQuote,
  requestWithdrawal,
  cancelWithdrawal,
}
