export type TransactionType = "Earning" | "Bonus" | "Withdrawal" | "Referral"

export type Transaction = {
  id: string
  type: TransactionType
  description: string
  amount: number
  date: string
  pending?: boolean
}

export const WALLET_SUMMARY = {
  balance: 284.5,
  pendingEarnings: 12.6,
  totalEarnings: 2840.6,
  totalBonuses: 84.2,
}

export const TRANSACTIONS: Transaction[] = [
  { id: "TXN-001", type: "Earning", description: "Follow @taskfarm on Instagram", amount: 0.4, date: "17 Jul 2026" },
  { id: "TXN-002", type: "Bonus", description: "Daily streak bonus (7 days)", amount: 2.0, date: "17 Jul 2026" },
  { id: "TXN-003", type: "Earning", description: "Vote in product roadmap poll", amount: 0.25, date: "16 Jul 2026" },
  { id: "TXN-004", type: "Referral", description: "Referral bonus — Amara O.", amount: 1.5, date: "16 Jul 2026" },
  { id: "TXN-005", type: "Withdrawal", description: "Withdrawal to GTBank ****1234", amount: -50, date: "15 Jul 2026" },
  { id: "TXN-006", type: "Earning", description: "Subscribe to Tech Weekly on YouTube", amount: 0.6, date: "14 Jul 2026", pending: true },
  { id: "TXN-007", type: "Earning", description: "Share launch post on Facebook", amount: 0.5, date: "13 Jul 2026", pending: true },
]
