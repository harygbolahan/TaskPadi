export type BankAccount = {
  id: string
  bankName: string
  accountNumber: string
  accountName: string
  isDefault?: boolean
  bankCode?: string
}

export type WithdrawalStatus = "Completed" | "Processing" | "Rejected"

export type WithdrawalRequest = {
  id: string
  referenceId: string
  amount: number
  bank: string
  status: WithdrawalStatus
  date: string
  estimatedArrival?: string
  failureReason?: string
  fee?: number
}

export const BANK_ACCOUNTS: BankAccount[] = [
  {
    id: "1",
    bankName: "GTBank",
    accountNumber: "****1234",
    accountName: "Mabrook Alabi",
    isDefault: true,
    bankCode: "058",
  },
  {
    id: "2",
    bankName: "Kuda Bank",
    accountNumber: "****9081",
    accountName: "Mabrook Alabi",
    isDefault: false,
    bankCode: "50211",
  },
  {
    id: "3",
    bankName: "Access Bank",
    accountNumber: "****5678",
    accountName: "Mabrook Alabi",
    isDefault: false,
    bankCode: "044",
  },
]

export const WITHDRAWAL_HISTORY: WithdrawalRequest[] = [
  {
    id: "WD-104",
    referenceId: "WD-REF-908124",
    amount: 75_000,
    bank: "GTBank ****1234",
    status: "Completed",
    date: "15 Jul 2026, 11:20 AM",
    estimatedArrival: "Instant (Completed in 2 mins)",
    fee: 0,
  },
  {
    id: "WD-103",
    referenceId: "WD-REF-908012",
    amount: 50_000,
    bank: "Kuda Bank ****9081",
    status: "Completed",
    date: "10 Jul 2026, 01:45 PM",
    estimatedArrival: "Instant (Completed in 1 min)",
    fee: 0,
  },
  {
    id: "WD-102",
    referenceId: "WD-REF-907890",
    amount: 30_000,
    bank: "Access Bank ****5678",
    status: "Processing",
    date: "17 Jul 2026, 10:30 PM",
    estimatedArrival: "~15 Minutes",
    fee: 0,
  },
  {
    id: "WD-101",
    referenceId: "WD-REF-907455",
    amount: 22_500,
    bank: "GTBank ****1234",
    status: "Rejected",
    date: "20 Jun 2026, 04:15 PM",
    failureReason: "Bank network timeout — funds returned to wallet balance",
    fee: 0,
  },
]

export const MINIMUM_WITHDRAWAL = 15_000

export const SUPPORTED_BANKS = [
  { name: "GTBank (Guaranty Trust)", code: "058" },
  { name: "Kuda Microfinance Bank", code: "50211" },
  { name: "Moniepoint MFB", code: "50515" },
  { name: "OPay Digital Services", code: "999992" },
  { name: "Zenith Bank", code: "057" },
  { name: "Access Bank", code: "044" },
  { name: "First Bank of Nigeria", code: "011" },
  { name: "United Bank for Africa (UBA)", code: "033" },
  { name: "PalmPay", code: "999991" },
]
