export type TransactionType = "Earning" | "Bonus" | "Withdrawal" | "Referral"
export type TransactionStatus = "Completed" | "Pending" | "Failed"

export type Transaction = {
  id: string
  referenceId: string
  type: TransactionType
  description: string
  amount: number
  date: string
  status: TransactionStatus
  paymentMethod?: string
  category?: string
}

export const WALLET_SUMMARY = {
  accountNumber: "TF-8942-0192",
  balance: 426_750,
  pendingEarnings: 18_900,
  totalEarnings: 4_260_900,
  totalBonuses: 126_300,
  totalWithdrawn: 3_815_250,
}

export const TRANSACTIONS: Transaction[] = [
  {
    id: "TXN-001",
    referenceId: "REF-890214",
    type: "Earning",
    description: "Follow @taskfarm on Instagram",
    amount: 600,
    date: "17 Jul 2026, 04:30 PM",
    status: "Completed",
    category: "Social Follow",
  },
  {
    id: "TXN-002",
    referenceId: "REF-890213",
    type: "Bonus",
    description: "Daily streak bonus (7 consecutive days)",
    amount: 3_000,
    date: "17 Jul 2026, 08:00 AM",
    status: "Completed",
    category: "Streak Reward",
  },
  {
    id: "TXN-003",
    referenceId: "REF-890199",
    type: "Earning",
    description: "Vote in product roadmap poll",
    amount: 375,
    date: "16 Jul 2026, 06:15 PM",
    status: "Completed",
    category: "Poll Vote",
  },
  {
    id: "TXN-004",
    referenceId: "REF-890180",
    type: "Referral",
    description: "Referral commission — Amara O.",
    amount: 2_250,
    date: "16 Jul 2026, 02:40 PM",
    status: "Completed",
    category: "Referral Bonus",
  },
  {
    id: "TXN-005",
    referenceId: "REF-890155",
    type: "Withdrawal",
    description: "Direct Bank Transfer to GTBank ****1234",
    amount: -75_000,
    date: "15 Jul 2026, 11:20 AM",
    status: "Completed",
    paymentMethod: "GTBank ****1234",
  },
  {
    id: "TXN-006",
    referenceId: "REF-890142",
    type: "Earning",
    description: "Subscribe to Tech Weekly on YouTube",
    amount: 900,
    date: "14 Jul 2026, 09:10 PM",
    status: "Pending",
    category: "Subscribe",
  },
  {
    id: "TXN-007",
    referenceId: "REF-890130",
    type: "Earning",
    description: "Share launch post on Facebook",
    amount: 750,
    date: "13 Jul 2026, 03:00 PM",
    status: "Pending",
    category: "Social Share",
  },
  {
    id: "TXN-008",
    referenceId: "REF-890098",
    type: "Withdrawal",
    description: "Withdrawal to Kuda Bank ****9081",
    amount: -50_000,
    date: "10 Jul 2026, 01:45 PM",
    status: "Completed",
    paymentMethod: "Kuda Bank ****9081",
  },
  {
    id: "TXN-009",
    referenceId: "REF-890077",
    type: "Bonus",
    description: "First Task Milestone Bonus",
    amount: 5_000,
    date: "08 Jul 2026, 10:00 AM",
    status: "Completed",
    category: "Milestone",
  },
]
