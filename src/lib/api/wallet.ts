import { apiRequest, apiRequestPaginated, type PaginatedResult } from "@/lib/apiClient"
import type { Money } from "@/lib/api/types"
import type { WalletSummary } from "@/lib/api/auth"

export type EarningsRange = "today" | "week" | "month" | "all"

export interface EarningsChartPoint {
  label: string
  value: number
}

export interface EarningsAnalytics {
  chart: EarningsChartPoint[]
  earned: Money
  earned_trend_percent: number
  tasks_completed: number
  tasks_trend_percent: number
  pending_earnings: Money
  pending_trend_percent: number
  withdrawn: Money
  withdrawn_trend_percent: number
}

/** Raw ledger posting recipe values from `transactions.type` (SAD Vol 5 §3). */
export type LedgerTransactionType =
  | "TASK_REWARD_PENDING"
  | "TASK_REWARD_RELEASE"
  | "TASK_REWARD_REVOKE"
  | "TASK_ESCROW_FUND"
  | "TASK_ESCROW_RELEASE"
  | "REFERRAL_BONUS"
  | "ACHIEVEMENT_BONUS"
  | "WITHDRAWAL_HOLD"
  | "WITHDRAWAL_SETTLE"
  | "WITHDRAWAL_REVERSAL"
  | "MANUAL_ADJUSTMENT"

export type WalletBucket = "WORKER_PENDING" | "WORKER_AVAILABLE" | "WORKER_BONUS" | "SYSTEM"

export interface LedgerEntry {
  transaction_uuid: string
  type: LedgerTransactionType
  description: string
  bucket: WalletBucket
  amount_kobo: number
  balance_after_kobo: number | null
  created_at: string | null
}

function getWallet(): Promise<WalletSummary> {
  return apiRequest<WalletSummary>("/me/wallet")
}

function getEarningsAnalytics(range: EarningsRange): Promise<EarningsAnalytics> {
  return apiRequest<EarningsAnalytics>(`/me/wallet/earnings-analytics?range=${range}`)
}

function getTransactions(params?: { limit?: number; cursor?: string }): Promise<PaginatedResult<LedgerEntry[]>> {
  const query = new URLSearchParams()
  if (params?.limit) query.set("limit", String(params.limit))
  if (params?.cursor) query.set("cursor", params.cursor)
  const suffix = query.toString() ? `?${query.toString()}` : ""
  return apiRequestPaginated<LedgerEntry[]>(`/me/wallet/transactions${suffix}`)
}

export const walletApi = { getWallet, getEarningsAnalytics, getTransactions }
