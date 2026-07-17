export type BankAccount = {
  id: string
  bankName: string
  accountNumber: string
  accountName: string
  isDefault?: boolean
}

export type WithdrawalStatus = "Completed" | "Processing" | "Rejected"

export type WithdrawalRequest = {
  id: string
  amount: number
  bank: string
  status: WithdrawalStatus
  date: string
}

export const BANK_ACCOUNTS: BankAccount[] = [
  { id: "1", bankName: "GTBank", accountNumber: "****1234", accountName: "Jamie Doe", isDefault: true },
  { id: "2", bankName: "Access Bank", accountNumber: "****5678", accountName: "Jamie Doe" },
]

export const WITHDRAWAL_HISTORY: WithdrawalRequest[] = [
  { id: "WD-104", amount: 75_000, bank: "GTBank ****1234", status: "Completed", date: "15 Jul 2026" },
  { id: "WD-103", amount: 45_000, bank: "GTBank ****1234", status: "Completed", date: "01 Jul 2026" },
  { id: "WD-102", amount: 30_000, bank: "Access Bank ****5678", status: "Processing", date: "17 Jul 2026" },
  { id: "WD-101", amount: 22_500, bank: "GTBank ****1234", status: "Rejected", date: "20 Jun 2026" },
]

export const MINIMUM_WITHDRAWAL = 15_000
