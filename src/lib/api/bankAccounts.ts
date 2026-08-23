import { apiRequest } from "@/lib/apiClient"

export interface Bank {
  uuid: string
  code: string
  name: string
}

export type BankAccountStatus = "PENDING" | "VERIFIED" | "FAILED"

export interface BankAccount {
  uuid: string
  bank: { name: string | null; code: string | null }
  account_number: string
  account_name: string | null
  is_primary: boolean
  status: BankAccountStatus
  verified_at: string | null
}

function listBanks(): Promise<Bank[]> {
  return apiRequest<Bank[]>("/banks")
}

function listBankAccounts(): Promise<BankAccount[]> {
  return apiRequest<BankAccount[]>("/me/bank-accounts")
}

function resolveBankAccount(bankUuid: string, accountNumber: string): Promise<{ account_name: string }> {
  return apiRequest<{ account_name: string }>("/me/bank-accounts/resolve", {
    method: "POST",
    body: { bank_uuid: bankUuid, account_number: accountNumber },
  })
}

function addBankAccount(bankUuid: string, accountNumber: string, otpCode: string): Promise<BankAccount> {
  return apiRequest<BankAccount>("/me/bank-accounts", {
    method: "POST",
    body: { bank_uuid: bankUuid, account_number: accountNumber, otp_code: otpCode },
  })
}

function setPrimaryBankAccount(uuid: string): Promise<BankAccount> {
  return apiRequest<BankAccount>(`/me/bank-accounts/${uuid}/primary`, { method: "POST" })
}

function deleteBankAccount(uuid: string): Promise<void> {
  return apiRequest<void>(`/me/bank-accounts/${uuid}`, { method: "DELETE" })
}

export const bankAccountsApi = {
  listBanks,
  listBankAccounts,
  resolveBankAccount,
  addBankAccount,
  setPrimaryBankAccount,
  deleteBankAccount,
}
