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
  balance: 426_750,
  pendingEarnings: 18_900,
  totalEarnings: 4_260_900,
  totalBonuses: 126_300,
}

export const TRANSACTIONS: Transaction[] = [
  { id: "TXN-001", type: "Earning", description: "Follow @taskfarm on Instagram", amount: 600, date: "17 Jul 2026" },
  { id: "TXN-002", type: "Bonus", description: "Daily streak bonus (7 days)", amount: 3_000, date: "17 Jul 2026" },
  { id: "TXN-003", type: "Earning", description: "Vote in product roadmap poll", amount: 375, date: "16 Jul 2026" },
  { id: "TXN-004", type: "Referral", description: "Referral bonus — Amara O.", amount: 2_250, date: "16 Jul 2026" },
  { id: "TXN-005", type: "Withdrawal", description: "Withdrawal to GTBank ****1234", amount: -75_000, date: "15 Jul 2026" },
  { id: "TXN-006", type: "Earning", description: "Subscribe to Tech Weekly on YouTube", amount: 900, date: "14 Jul 2026", pending: true },
  { id: "TXN-007", type: "Earning", description: "Share launch post on Facebook", amount: 750, date: "13 Jul 2026", pending: true },
]
