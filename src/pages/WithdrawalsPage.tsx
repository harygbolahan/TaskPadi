import * as React from "react"
import {
  Landmark,
  Plus,
  ArrowUpRight,
  ShieldCheck,
  Clock,
  AlertCircle,
  XCircle,
  Search,
  X,
  Copy,
  Check,
  Building2,
  Zap,
  CreditCard,
  Trash2,
  LayoutGrid,
  List,
  RefreshCw,
  FileCheck2,
  Loader2,
  Mail,
} from "lucide-react"
import { motion, AnimatePresence, type Variants } from "framer-motion"

import { Badge } from "@/components/ui/Badge"
import { Button } from "@/components/ui/Button"
import { Card } from "@/components/ui/Card"
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "@/components/ui/Dialog"
import { Input } from "@/components/ui/Input"
import { Label } from "@/components/ui/Label"
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/Select"
import {
  Combobox,
  ComboboxCollection,
  ComboboxEmpty,
  ComboboxItem,
  ComboboxList,
  ComboboxPopup,
  ComboboxSearchInput,
  ComboboxTrigger,
  ComboboxValue,
} from "@/components/ui/Combobox"
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/Table"
import { bankAccountsApi, type Bank, type BankAccount } from "@/lib/api/bankAccounts"
import { withdrawalsApi, type Withdrawal, type WithdrawalQuote } from "@/lib/api/withdrawals"
import { otpApi } from "@/lib/api/otp"
import { walletApi } from "@/lib/api/wallet"
import type { WalletSummary } from "@/lib/api/auth"
import { formatCurrency } from "@/lib/currency"
import { toast } from "@/lib/ToastManager"
import { ApiError } from "@/lib/apiClient"
import { cn } from "@/lib/utils"

type StatusGroup = "Completed" | "Processing" | "Rejected"

const STATUS_TABS: Array<"All" | StatusGroup> = ["All", "Completed", "Processing", "Rejected"]

const containerVariants: Variants = {
  hidden: { opacity: 0 },
  show: {
    opacity: 1,
    transition: {
      staggerChildren: 0.05,
      delayChildren: 0.04,
    },
  },
}

const itemVariants: Variants = {
  hidden: { opacity: 0, y: 16, scale: 0.98 },
  show: {
    opacity: 1,
    y: 0,
    scale: 1,
    transition: {
      type: "spring",
      stiffness: 260,
      damping: 22,
    },
  },
}

function statusGroup(status: Withdrawal["status"]): StatusGroup {
  if (status === "PAID") return "Completed"
  if (status === "REJECTED" || status === "REVERSED" || status === "FAILED") return "Rejected"
  return "Processing"
}

function shortRef(uuid: string): string {
  return `WD-${uuid.slice(0, 8).toUpperCase()}`
}

function formatDate(iso: string | null): string {
  if (!iso) return "—"
  return new Intl.DateTimeFormat("en-GB", {
    day: "2-digit",
    month: "short",
    year: "numeric",
    hour: "numeric",
    minute: "2-digit",
    hour12: true,
  }).format(new Date(iso))
}

function bankAccountLabel(w: Withdrawal): string {
  const b = w.bank_account
  if (b && "masked_number" in b) {
    return `${b.bank_name ?? "Bank"} ${b.masked_number}`
  }
  return "—"
}

function errorMessage(error: unknown): string {
  if (error instanceof ApiError) return error.message
  return "Something went wrong. Please try again."
}

export function WithdrawalsPage() {
  const [wallet, setWallet] = React.useState<WalletSummary | null>(null)
  const [banks, setBanks] = React.useState<Bank[]>([])
  const bankItems = React.useMemo(() => banks.map((b) => ({ value: b.uuid, label: b.name })), [banks])
  const [bankAccounts, setBankAccounts] = React.useState<BankAccount[]>([])
  const [selectedBankId, setSelectedBankId] = React.useState("")

  const [amountInput, setAmountInput] = React.useState("")
  const [quote, setQuote] = React.useState<WithdrawalQuote | null>(null)
  const [quoteLoading, setQuoteLoading] = React.useState(false)
  const [isSubmitting, setIsSubmitting] = React.useState(false)

  const [withdrawals, setWithdrawals] = React.useState<Withdrawal[]>([])
  const [nextCursor, setNextCursor] = React.useState<string | null>(null)
  const [isLoading, setIsLoading] = React.useState(true)
  const [isLoadingMore, setIsLoadingMore] = React.useState(false)

  const [activeTab, setActiveTab] = React.useState<"All" | StatusGroup>("All")
  const [searchQuery, setSearchQuery] = React.useState("")
  const [viewMode, setViewMode] = React.useState<"grid" | "table">("grid")
  const [copiedText, setCopiedText] = React.useState<string | null>(null)

  // Withdraw confirm dialog (review -> request code -> enter code -> submit)
  const [isConfirmOpen, setIsConfirmOpen] = React.useState(false)
  const [withdrawStep, setWithdrawStep] = React.useState<"review" | "otp">("review")
  const [withdrawOtpSentTo, setWithdrawOtpSentTo] = React.useState<string | null>(null)
  const [withdrawOtpCode, setWithdrawOtpCode] = React.useState("")
  const [withdrawOtpRequesting, setWithdrawOtpRequesting] = React.useState(false)
  // Fixed per attempt (set when the confirm dialog opens) so retrying the
  // same attempt reuses one idempotency key, while each new "Request Payout
  // Now" click starts a fresh one.
  const [withdrawIdempotencyKey, setWithdrawIdempotencyKey] = React.useState("")

  // Add Bank dialog (form -> resolve name -> confirm -> request code -> enter code -> submit)
  const [isAddBankOpen, setIsAddBankOpen] = React.useState(false)
  const [addBankStep, setAddBankStep] = React.useState<"form" | "confirm" | "otp">("form")
  const [newBankUuid, setNewBankUuid] = React.useState("")
  const [newAccountNumber, setNewAccountNumber] = React.useState("")
  const [resolvedAccountName, setResolvedAccountName] = React.useState<string | null>(null)
  const [addBankResolving, setAddBankResolving] = React.useState(false)
  const [addBankOtpSentTo, setAddBankOtpSentTo] = React.useState<string | null>(null)
  const [addBankOtpCode, setAddBankOtpCode] = React.useState("")
  const [addBankOtpRequesting, setAddBankOtpRequesting] = React.useState(false)
  const [addBankSubmitting, setAddBankSubmitting] = React.useState(false)

  const numAmount = parseFloat(amountInput) || 0
  const amountKobo = Math.round(numAmount * 100)

  React.useEffect(() => {
    walletApi.getWallet().then(setWallet).catch(() => toast.error("Couldn't load your wallet balance."))
    bankAccountsApi.listBanks().then(setBanks).catch(() => toast.error("Couldn't load the bank list."))
    bankAccountsApi
      .listBankAccounts()
      .then((accounts) => {
        setBankAccounts(accounts)
        const primary = accounts.find((a) => a.is_primary) ?? accounts[0]
        if (primary) setSelectedBankId(primary.uuid)
      })
      .catch(() => toast.error("Couldn't load your bank accounts."))
  }, [])

  const refreshWithdrawals = React.useCallback(() => {
    withdrawalsApi
      .listWithdrawals({ limit: 20 })
      .then((page) => {
        setWithdrawals(page.data)
        setNextCursor(page.nextCursor)
      })
      .catch(() => toast.error("Couldn't load your withdrawal history. Please refresh."))
      .finally(() => setIsLoading(false))
  }, [])

  React.useEffect(() => {
    refreshWithdrawals()
  }, [refreshWithdrawals])

  const loadMore = () => {
    if (!nextCursor || isLoadingMore) return
    setIsLoadingMore(true)
    withdrawalsApi
      .listWithdrawals({ limit: 20, cursor: nextCursor })
      .then((page) => {
        setWithdrawals((prev) => [...prev, ...page.data])
        setNextCursor(page.nextCursor)
      })
      .catch(() => toast.error("Couldn't load more withdrawals."))
      .finally(() => setIsLoadingMore(false))
  }

  const updateAmount = (value: string) => {
    setAmountInput(value)
    if (Math.round((parseFloat(value) || 0) * 100) < 1) {
      setQuote(null)
      setQuoteLoading(false)
    } else {
      setQuoteLoading(true)
    }
  }

  // Live fee/limits quote — debounced on amount change. Loading state is set
  // synchronously in updateAmount() (the handler that triggers this effect),
  // not here, so the effect body only ever touches state from async callbacks.
  React.useEffect(() => {
    if (amountKobo < 1) {
      return
    }
    const handle = window.setTimeout(() => {
      withdrawalsApi
        .getWithdrawalQuote(amountKobo)
        .then(setQuote)
        .catch(() => setQuote(null))
        .finally(() => setQuoteLoading(false))
    }, 400)
    return () => window.clearTimeout(handle)
  }, [amountKobo])

  const isAmountValid =
    quote !== null &&
    amountKobo >= quote.limits.min_amount_kobo &&
    amountKobo <= quote.limits.max_amount_kobo &&
    amountKobo <= quote.limits.daily_remaining_kobo

  // Filter History
  const filteredHistory = React.useMemo(() => {
    return withdrawals.filter((item) => {
      if (activeTab !== "All" && statusGroup(item.status) !== activeTab) {
        return false
      }
      if (searchQuery) {
        const haystack = `${shortRef(item.uuid)} ${bankAccountLabel(item)}`.toLowerCase()
        if (!haystack.includes(searchQuery.toLowerCase())) return false
      }
      return true
    })
  }, [withdrawals, activeTab, searchQuery])

  const getTabCount = (tab: "All" | StatusGroup) => {
    if (tab === "All") return withdrawals.length
    return withdrawals.filter((w) => statusGroup(w.status) === tab).length
  }

  const handleCopy = (text: string) => {
    navigator.clipboard.writeText(text)
    setCopiedText(text)
    setTimeout(() => setCopiedText(null), 2000)
  }

  const handleQuickAmount = (val: number) => {
    updateAmount(val.toString())
  }

  const handlePercentageAmount = (pct: number) => {
    if (!wallet) return
    const calc = Math.floor((wallet.available.kobo / 100) * (pct / 100))
    updateAmount(calc.toString())
  }

  const handleWithdrawSubmit = () => {
    if (!isAmountValid) {
      if (quote && amountKobo < quote.limits.min_amount_kobo) {
        toast.error(`Minimum withdrawal amount is ${formatCurrency(quote.limits.min_amount_kobo / 100)}`)
      } else if (quote && amountKobo > quote.limits.daily_remaining_kobo) {
        toast.error(`You can only withdraw ${formatCurrency(quote.limits.daily_remaining_kobo / 100)} more today`)
      } else {
        toast.error("Enter a valid withdrawal amount")
      }
      return
    }
    if (!selectedBankId) {
      toast.error("Choose a payout bank account first")
      return
    }
    setWithdrawStep("review")
    setWithdrawOtpCode("")
    setWithdrawIdempotencyKey(crypto.randomUUID())
    setIsConfirmOpen(true)
  }

  const handleRequestWithdrawOtp = async () => {
    setWithdrawOtpRequesting(true)
    try {
      const challenge = await otpApi.requestOtp("WITHDRAWAL_CONFIRM")
      setWithdrawOtpSentTo(challenge.sent_to_masked)
      setWithdrawStep("otp")
    } catch (error) {
      toast.error(errorMessage(error))
    } finally {
      setWithdrawOtpRequesting(false)
    }
  }

  const handleConfirmWithdraw = async () => {
    if (!withdrawOtpCode.trim()) {
      toast.error("Enter the verification code sent to you")
      return
    }
    setIsSubmitting(true)
    try {
      await withdrawalsApi.requestWithdrawal(amountKobo, selectedBankId, withdrawOtpCode.trim(), withdrawIdempotencyKey)
      toast.success(`Withdrawal of ${formatCurrency(numAmount)} requested successfully!`)
      setAmountInput("")
      setQuote(null)
      setIsConfirmOpen(false)
      setWithdrawOtpCode("")
      refreshWithdrawals()
      walletApi.getWallet().then(setWallet).catch(() => {})
    } catch (error) {
      toast.error(errorMessage(error))
    } finally {
      setIsSubmitting(false)
    }
  }

  const handleResolveAddBank = async () => {
    if (!newBankUuid) {
      toast.error("Select a bank first")
      return
    }
    if (!newAccountNumber || newAccountNumber.length !== 10) {
      toast.error("Enter a valid 10-digit account number")
      return
    }
    setAddBankResolving(true)
    try {
      const { account_name } = await bankAccountsApi.resolveBankAccount(newBankUuid, newAccountNumber)
      setResolvedAccountName(account_name)
      setAddBankStep("confirm")
    } catch (error) {
      toast.error(errorMessage(error))
    } finally {
      setAddBankResolving(false)
    }
  }

  const handleRequestAddBankOtp = async () => {
    setAddBankOtpRequesting(true)
    try {
      const challenge = await otpApi.requestOtp("BANK_ACCOUNT_ADD")
      setAddBankOtpSentTo(challenge.sent_to_masked)
      setAddBankStep("otp")
    } catch (error) {
      toast.error(errorMessage(error))
    } finally {
      setAddBankOtpRequesting(false)
    }
  }

  const handleAddBank = async () => {
    if (!addBankOtpCode.trim()) {
      toast.error("Enter the verification code sent to you")
      return
    }
    setAddBankSubmitting(true)
    try {
      const account = await bankAccountsApi.addBankAccount(newBankUuid, newAccountNumber, addBankOtpCode.trim())
      setBankAccounts((prev) => [...prev, account])
      if (!selectedBankId) setSelectedBankId(account.uuid)
      toast.success(`${account.bank.name ?? "Bank"} account added successfully!`)
      setIsAddBankOpen(false)
      setAddBankStep("form")
      setNewBankUuid("")
      setNewAccountNumber("")
      setResolvedAccountName(null)
      setAddBankOtpCode("")
    } catch (error) {
      toast.error(errorMessage(error))
    } finally {
      setAddBankSubmitting(false)
    }
  }

  const handleSetDefaultBank = (uuid: string) => {
    bankAccountsApi
      .setPrimaryBankAccount(uuid)
      .then((updated) => {
        setBankAccounts((prev) => prev.map((acc) => (acc.uuid === updated.uuid ? updated : { ...acc, is_primary: false })))
        setSelectedBankId(uuid)
        toast.success("Default payout bank account updated!")
      })
      .catch((error) => toast.error(errorMessage(error)))
  }

  const handleDeleteBank = (uuid: string) => {
    if (bankAccounts.length <= 1) {
      toast.error("You must keep at least one bank account for payouts")
      return
    }
    bankAccountsApi
      .deleteBankAccount(uuid)
      .then(() => {
        setBankAccounts((prev) => prev.filter((acc) => acc.uuid !== uuid))
        toast.success("Bank account removed")
      })
      .catch((error) => toast.error(errorMessage(error)))
  }

  const selectedBank = bankAccounts.find((b) => b.uuid === selectedBankId)

  return (
    <div className="mx-auto min-h-screen max-w-7xl space-y-4 px-4 pt-2 pb-16 sm:space-y-6 sm:px-6">
      {/* Header Banner */}
      <div className="flex flex-col justify-between gap-3 sm:flex-row sm:items-center">
        <div>
          <div className="mb-2 inline-flex items-center gap-2 rounded-full border border-emerald-500/20 bg-emerald-500/10 px-2 py-0.5 text-[10px] font-bold text-emerald-600 dark:text-emerald-400 sm:px-3 sm:py-1 sm:text-xs">
            <ShieldCheck className="size-3 sm:size-3.5" /> OTP-Verified Bank Payouts
          </div>
          <h1 className="font-heading text-xl font-extrabold tracking-tight text-foreground sm:text-2xl lg:text-3xl">
            Cash Out & Withdrawals
          </h1>
          <p className="mt-1 text-xs text-muted-foreground sm:text-sm">
            Cash out your task earnings directly to your verified bank account.
          </p>
        </div>

        <div className="flex shrink-0 items-center gap-2 rounded-xl border border-border/50 bg-muted/40 px-3 py-1.5 sm:rounded-2xl sm:px-3.5 sm:py-2">
          <Zap className="size-3 fill-emerald-500 text-emerald-500 sm:size-4" />
          <div className="flex flex-col">
            <span className="text-[9px] font-bold text-muted-foreground uppercase sm:text-[10px]">
              Available Balance
            </span>
            <span className="text-xs font-extrabold text-foreground sm:text-xs">
              {wallet?.available.formatted ?? "—"}
            </span>
          </div>
        </div>
      </div>

      {/* Main Grid: Form (Left) & Balance / Bank Manager (Right) */}
      <div className="grid grid-cols-1 gap-4 lg:grid-cols-3">
        {/* Left Column: Cash-Out Request Form */}
        <Card className="flex flex-col justify-between space-y-4 rounded-2xl border-border/50 p-4 shadow-sm sm:rounded-3xl sm:p-5 sm:space-y-5 lg:col-span-2 lg:p-7 lg:space-y-6">
          <div className="space-y-4 sm:space-y-5">
            <div className="flex items-center justify-between border-b border-border/40 pb-3 sm:pb-4">
              <div className="flex items-center gap-2">
                <div className="rounded-xl bg-primary/10 p-2 text-primary sm:rounded-2xl sm:p-2.5">
                  <CreditCard className="size-4 sm:size-5" />
                </div>
                <div>
                  <h2 className="font-heading text-base font-extrabold text-foreground sm:text-lg">
                    Request Payout Withdrawal
                  </h2>
                  <p className="text-xs text-muted-foreground">
                    Funds will be transferred to your selected payout account.
                  </p>
                </div>
              </div>
            </div>

            <div className="space-y-4 sm:space-y-5">
              {/* Amount Input */}
              <div className="space-y-2">
                <div className="flex items-center justify-between">
                  <Label htmlFor="withdraw-amount" className="text-xs font-bold text-foreground sm:text-sm">
                    Withdrawal Amount (₦)
                  </Label>
                  {quote && (
                    <span className="text-xs text-muted-foreground">
                      Min: <span className="font-bold text-foreground">{formatCurrency(quote.limits.min_amount_kobo / 100)}</span>
                    </span>
                  )}
                </div>

                <div className="relative">
                  <span className="pointer-events-none absolute top-1/2 left-4 -translate-y-1/2 font-heading text-lg font-extrabold text-muted-foreground">
                    ₦
                  </span>
                  <Input
                    id="withdraw-amount"
                    type="number"
                    step="any"
                    value={amountInput}
                    onChange={(e) => updateAmount(e.target.value)}
                    placeholder="Enter amount (e.g. 5000)"
                    className="h-11 rounded-xl border-border/60 bg-muted/30 pr-4 pl-9 font-heading text-sm font-extrabold focus:border-primary sm:h-13 sm:rounded-2xl sm:text-base"
                  />
                </div>

                {/* Quick Selection Pills */}
                {quote && (
                  <div className="flex flex-wrap items-center gap-2 pt-1">
                    <button
                      type="button"
                      onClick={() => handleQuickAmount(quote.limits.min_amount_kobo / 100)}
                      className="cursor-pointer rounded-xl bg-muted/60 px-3 py-1 text-xs font-bold text-muted-foreground transition-colors hover:bg-primary/10 hover:text-primary"
                    >
                      Min ({formatCurrency(quote.limits.min_amount_kobo / 100)})
                    </button>
                    <button
                      type="button"
                      onClick={() => handlePercentageAmount(50)}
                      className="cursor-pointer rounded-xl bg-muted/60 px-3 py-1 text-xs font-bold text-muted-foreground transition-colors hover:bg-primary/10 hover:text-primary"
                    >
                      50%
                    </button>
                    <button
                      type="button"
                      onClick={() => handlePercentageAmount(100)}
                      className="cursor-pointer rounded-xl border border-emerald-500/20 bg-emerald-500/10 px-3 py-1 text-xs font-bold text-emerald-600 transition-colors hover:bg-emerald-500/20 dark:text-emerald-400"
                    >
                      Max ({wallet?.available.formatted ?? "—"})
                    </button>
                  </div>
                )}
              </div>

              {/* Bank Account Selection */}
              <div className="space-y-2">
                <Label className="block text-xs font-bold text-foreground sm:text-sm">
                  Select Payout Bank Account
                </Label>
                {bankAccounts.length === 0 ? (
                  <p className="text-xs text-muted-foreground">Add a bank account below to enable withdrawals.</p>
                ) : (
                  <Select value={selectedBankId} onValueChange={(val) => setSelectedBankId(val || "")}>
                    <SelectTrigger className="h-11 w-full rounded-xl border-border/60 bg-muted/30 text-xs font-semibold sm:h-13 sm:rounded-2xl sm:text-sm">
                      <SelectValue placeholder="Choose bank account">
                        {selectedBank ? `${selectedBank.bank.name ?? "Bank"} ${selectedBank.account_number}` : "Choose bank account"}
                      </SelectValue>
                    </SelectTrigger>
                    <SelectContent className="rounded-2xl max-w-75">
                      {bankAccounts.map((account) => (
                        <SelectItem key={account.uuid} value={account.uuid} className="text-xs font-medium">
                          <div className="flex flex-col gap-0.5">
                            <span className="font-semibold">
                              {account.bank.name ?? "Bank"} {account.account_number}
                            </span>
                            <span className="text-[10px] text-muted-foreground">{account.account_name ?? "—"}</span>
                          </div>
                        </SelectItem>
                      ))}
                    </SelectContent>
                  </Select>
                )}
              </div>

              {/* Live Payout Breakdown Box */}
              <div className="space-y-2 rounded-xl border border-border/40 bg-muted/30 p-3 text-xs sm:rounded-2xl sm:p-4">
                {quoteLoading ? (
                  <div className="flex items-center gap-2 text-muted-foreground">
                    <Loader2 className="size-3.5 animate-spin" /> Calculating fee…
                  </div>
                ) : quote ? (
                  <>
                    <div className="flex items-center justify-between text-muted-foreground">
                      <span>Withdrawal Amount</span>
                      <span className="font-bold text-foreground">{formatCurrency(quote.amount_kobo / 100)}</span>
                    </div>
                    <div className="flex items-center justify-between text-muted-foreground">
                      <span>Platform Processing Fee</span>
                      <span className="font-bold text-foreground">
                        {quote.fee_kobo > 0 ? formatCurrency(quote.fee_kobo / 100) : "FREE (₦0.00)"}
                      </span>
                    </div>
                    <div className="flex items-center justify-between text-muted-foreground">
                      <span>Remaining Daily Limit</span>
                      <span className="font-bold text-sky-500">{formatCurrency(quote.limits.daily_remaining_kobo / 100)}</span>
                    </div>
                    <div className="flex items-center justify-between border-t border-border/40 pt-2 text-sm font-extrabold text-foreground">
                      <span>Net Payout to Bank</span>
                      <span className="font-heading text-lg text-emerald-500">{formatCurrency(quote.net_amount_kobo / 100)}</span>
                    </div>
                  </>
                ) : (
                  <span className="text-muted-foreground">Enter an amount to see the real fee and net payout.</span>
                )}
              </div>

              {/* Submit Button */}
              <Button
                type="button"
                onClick={handleWithdrawSubmit}
                disabled={isSubmitting || !isAmountValid || bankAccounts.length === 0}
                className="h-11 w-full cursor-pointer gap-2 rounded-xl text-xs font-extrabold shadow-lg shadow-primary/20 disabled:opacity-50 sm:h-12 sm:rounded-2xl sm:text-sm"
              >
                <ArrowUpRight className="size-4 stroke-[2.5]" /> Request Payout Now
              </Button>
            </div>

            {/* Withdrawal Confirmation Dialog */}
            <Dialog
              open={isConfirmOpen}
              onOpenChange={(open) => {
                setIsConfirmOpen(open)
                if (!open) {
                  setWithdrawStep("review")
                  setWithdrawOtpCode("")
                }
              }}
            >
              <DialogContent className="max-w-md rounded-3xl p-6">
                <DialogHeader>
                  <DialogTitle className="font-heading text-lg font-extrabold">
                    {withdrawStep === "review" ? "Confirm Withdrawal" : "Enter Verification Code"}
                  </DialogTitle>
                  <DialogDescription className="text-xs">
                    {withdrawStep === "review"
                      ? "Please review your withdrawal details, then request a verification code."
                      : `We sent a code to ${withdrawOtpSentTo ?? "your registered contact"}.`}
                  </DialogDescription>
                </DialogHeader>

                {withdrawStep === "review" ? (
                  <>
                    <div className="space-y-4 py-4">
                      <div className="rounded-xl bg-muted/30 p-4 space-y-3">
                        <div className="flex items-center justify-between">
                          <span className="text-xs text-muted-foreground">Amount</span>
                          <span className="font-heading text-lg font-extrabold text-foreground">{formatCurrency(numAmount)}</span>
                        </div>
                        <div className="flex items-center justify-between">
                          <span className="text-xs text-muted-foreground">Bank Account</span>
                          <span className="text-xs font-semibold text-foreground">
                            {selectedBank ? `${selectedBank.bank.name ?? "Bank"} ${selectedBank.account_number}` : "—"}
                          </span>
                        </div>
                        {quote && (
                          <>
                            <div className="flex items-center justify-between">
                              <span className="text-xs text-muted-foreground">Fee</span>
                              <span className="text-xs font-bold text-foreground">
                                {quote.fee_kobo > 0 ? formatCurrency(quote.fee_kobo / 100) : "FREE (₦0.00)"}
                              </span>
                            </div>
                            <div className="flex items-center justify-between border-t border-border/40 pt-3">
                              <span className="text-xs font-bold text-foreground">Net Payout</span>
                              <span className="font-heading text-base font-extrabold text-emerald-500">
                                {formatCurrency(quote.net_amount_kobo / 100)}
                              </span>
                            </div>
                          </>
                        )}
                      </div>
                    </div>

                    <DialogFooter className="gap-2">
                      <Button type="button" variant="outline" onClick={() => setIsConfirmOpen(false)} className="rounded-2xl text-xs font-bold">
                        Cancel
                      </Button>
                      <Button
                        type="button"
                        disabled={withdrawOtpRequesting}
                        onClick={() => void handleRequestWithdrawOtp()}
                        className="gap-1.5 rounded-2xl text-xs font-bold shadow-md shadow-primary/20"
                      >
                        {withdrawOtpRequesting ? <Loader2 className="size-3.5 animate-spin" /> : <Mail className="size-3.5" />}
                        Send Verification Code
                      </Button>
                    </DialogFooter>
                  </>
                ) : (
                  <>
                    <div className="space-y-3 py-4">
                      <Label htmlFor="withdraw-otp" className="text-xs font-bold">
                        Verification Code
                      </Label>
                      <Input
                        id="withdraw-otp"
                        value={withdrawOtpCode}
                        onChange={(e) => setWithdrawOtpCode(e.target.value)}
                        placeholder="6-digit code"
                        className="h-11 rounded-2xl text-center font-mono text-lg tracking-widest"
                      />
                    </div>
                    <DialogFooter className="gap-2">
                      <Button type="button" variant="outline" onClick={() => setWithdrawStep("review")} className="rounded-2xl text-xs font-bold">
                        Back
                      </Button>
                      <Button
                        type="button"
                        disabled={isSubmitting}
                        onClick={() => void handleConfirmWithdraw()}
                        className="gap-1.5 rounded-2xl text-xs font-bold shadow-md shadow-primary/20"
                      >
                        {isSubmitting ? <Loader2 className="size-3.5 animate-spin" /> : <Check className="size-4" />}
                        Confirm Withdrawal
                      </Button>
                    </DialogFooter>
                  </>
                )}
              </DialogContent>
            </Dialog>
          </div>
        </Card>

        {/* Right Column: Available Balance & Bank Manager */}
        <div className="space-y-4">
          {/* Available Balance Hero Card */}
          <Card className="relative space-y-3 overflow-hidden rounded-2xl bg-linear-to-br from-primary via-primary/95 to-emerald-700 p-4 text-primary-foreground shadow-xl sm:rounded-3xl sm:space-y-4 sm:p-6">
            <div className="pointer-events-none absolute -top-8 -right-8 size-36 rounded-full bg-white/10 blur-2xl" />

            <div className="space-y-1">
              <span className="text-xs font-bold tracking-wider uppercase opacity-80">
                Available to Cash Out
              </span>
              <div className="font-heading text-2xl font-extrabold tracking-tight text-white sm:text-3xl lg:text-4xl">
                {wallet?.available.formatted ?? "—"}
              </div>
            </div>

            {quote && (
              <div className="space-y-1 rounded-xl border border-white/15 bg-white/10 p-2.5 text-xs sm:rounded-2xl sm:p-3">
                <div className="flex items-center justify-between font-semibold">
                  <span>Minimum Threshold</span>
                  <span className="font-bold text-white">{formatCurrency(quote.limits.min_amount_kobo / 100)}</span>
                </div>
                <p className="text-[11px] leading-relaxed opacity-80">
                  Requests are reviewed and sent to the bank payout provider.
                </p>
              </div>
            )}
          </Card>

          {/* Linked Bank Accounts Manager */}
          <Card className="space-y-3 rounded-2xl border-border/50 p-4 shadow-sm sm:rounded-3xl sm:space-y-4 sm:p-6">
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-2">
                <Landmark className="size-4 text-primary" />
                <h2 className="font-heading text-base font-extrabold text-foreground">Linked Bank Accounts</h2>
              </div>

              {/* Add Bank Account Dialog */}
              <Dialog
                open={isAddBankOpen}
                onOpenChange={(open) => {
                  setIsAddBankOpen(open)
                  if (!open) {
                    setAddBankStep("form")
                    setNewBankUuid("")
                    setNewAccountNumber("")
                    setResolvedAccountName(null)
                    setAddBankOtpCode("")
                  }
                }}
              >
                <DialogTrigger
                  render={
                    <Button size="sm" variant="outline" className="cursor-pointer gap-1 rounded-xl text-xs font-bold">
                      <Plus className="size-3.5" /> Add Bank
                    </Button>
                  }
                />
                <DialogContent className="max-w-md rounded-3xl">
                  <DialogHeader>
                    <DialogTitle className="font-heading text-lg font-extrabold">
                      {addBankStep === "form"
                        ? "Add Payout Bank Account"
                        : addBankStep === "confirm"
                          ? "Confirm Account Details"
                          : "Enter Verification Code"}
                    </DialogTitle>
                    <DialogDescription className="text-xs">
                      {addBankStep === "form"
                        ? "Link your Nigerian bank account to receive withdrawals."
                        : addBankStep === "confirm"
                          ? "Make sure this is your account before continuing."
                          : `We sent a code to ${addBankOtpSentTo ?? "your registered contact"}.`}
                    </DialogDescription>
                  </DialogHeader>

                  {addBankStep === "form" ? (
                    <div className="space-y-4 py-2">
                      <div className="space-y-1.5">
                        <Label htmlFor="bank-select" className="text-xs font-bold">
                          Select Bank
                        </Label>
                        <Combobox
                          items={bankItems}
                          value={bankItems.find((item) => item.value === newBankUuid) ?? null}
                          onValueChange={(val) => setNewBankUuid((val as { value: string; label: string } | null)?.value ?? "")}
                        >
                          <ComboboxTrigger id="bank-select">
                            <ComboboxValue placeholder="Select bank" />
                          </ComboboxTrigger>
                          <ComboboxPopup className="max-h-72">
                            <ComboboxSearchInput placeholder="Search banks…" />
                            <ComboboxList className="max-h-56">
                              <ComboboxEmpty>No banks match your search.</ComboboxEmpty>
                              <ComboboxCollection>
                                {(item: { value: string; label: string }) => (
                                  <ComboboxItem key={item.value} value={item}>
                                    {item.label}
                                  </ComboboxItem>
                                )}
                              </ComboboxCollection>
                            </ComboboxList>
                          </ComboboxPopup>
                        </Combobox>
                      </div>

                      <div className="space-y-1.5">
                        <Label htmlFor="account-num" className="text-xs font-bold">
                          10-Digit NUBAN Account Number
                        </Label>
                        <Input
                          id="account-num"
                          type="text"
                          maxLength={10}
                          value={newAccountNumber}
                          onChange={(e) => setNewAccountNumber(e.target.value.replace(/\D/g, ""))}
                          placeholder="0123456789"
                          className="h-11 rounded-2xl bg-muted/30 text-xs font-semibold"
                        />
                      </div>

                      <DialogFooter className="pt-2">
                        <Button type="button" variant="outline" onClick={() => setIsAddBankOpen(false)} className="rounded-2xl text-xs font-bold">
                          Cancel
                        </Button>
                        <Button
                          type="button"
                          disabled={addBankResolving}
                          onClick={() => void handleResolveAddBank()}
                          className="gap-1.5 rounded-2xl text-xs font-bold shadow-md shadow-primary/20"
                        >
                          {addBankResolving ? <Loader2 className="size-3.5 animate-spin" /> : <ShieldCheck className="size-3.5" />}
                          Verify Account
                        </Button>
                      </DialogFooter>
                    </div>
                  ) : addBankStep === "confirm" ? (
                    <div className="space-y-4 py-2">
                      <div className="rounded-2xl border border-primary/20 bg-primary/5 p-4 text-center">
                        <p className="text-[11px] font-semibold uppercase tracking-wide text-muted-foreground">Account Holder Name</p>
                        <p className="mt-1 font-heading text-lg font-extrabold text-foreground">{resolvedAccountName}</p>
                        <p className="mt-2 text-xs text-muted-foreground">
                          {bankItems.find((item) => item.value === newBankUuid)?.label} · {newAccountNumber}
                        </p>
                      </div>
                      <DialogFooter>
                        <Button type="button" variant="outline" onClick={() => setAddBankStep("form")} className="rounded-2xl text-xs font-bold">
                          Back
                        </Button>
                        <Button
                          type="button"
                          disabled={addBankOtpRequesting}
                          onClick={() => void handleRequestAddBankOtp()}
                          className="gap-1.5 rounded-2xl text-xs font-bold shadow-md shadow-primary/20"
                        >
                          {addBankOtpRequesting ? <Loader2 className="size-3.5 animate-spin" /> : <Mail className="size-3.5" />}
                          Confirm & Send Code
                        </Button>
                      </DialogFooter>
                    </div>
                  ) : (
                    <div className="space-y-4 py-2">
                      <div className="space-y-1.5">
                        <Label htmlFor="add-bank-otp" className="text-xs font-bold">
                          Verification Code
                        </Label>
                        <Input
                          id="add-bank-otp"
                          value={addBankOtpCode}
                          onChange={(e) => setAddBankOtpCode(e.target.value)}
                          placeholder="6-digit code"
                          className="h-11 rounded-2xl text-center font-mono text-lg tracking-widest"
                        />
                      </div>
                      <DialogFooter>
                        <Button type="button" variant="outline" onClick={() => setAddBankStep("confirm")} className="rounded-2xl text-xs font-bold">
                          Back
                        </Button>
                        <Button
                          type="button"
                          disabled={addBankSubmitting}
                          onClick={() => void handleAddBank()}
                          className="gap-1.5 rounded-2xl text-xs font-bold shadow-md shadow-primary/20"
                        >
                          {addBankSubmitting ? <Loader2 className="size-3.5 animate-spin" /> : <Check className="size-4" />}
                          Verify & Save Bank
                        </Button>
                      </DialogFooter>
                    </div>
                  )}
                </DialogContent>
              </Dialog>
            </div>

            {/* List of Bank Accounts */}
            <div className="space-y-3">
              {bankAccounts.length === 0 && (
                <p className="text-xs text-muted-foreground">No bank accounts linked yet.</p>
              )}
              {bankAccounts.map((account) => (
                <div
                  key={account.uuid}
                  className={cn(
                    "flex items-center justify-between gap-3 rounded-2xl border p-3.5 transition-all",
                    account.uuid === selectedBankId ? "border-primary bg-primary/5 shadow-sm" : "border-border/50 bg-card hover:border-border"
                  )}
                >
                  <div className="flex items-center gap-3">
                    <div className="shrink-0 rounded-xl bg-muted/60 p-2.5 text-foreground">
                      <Landmark className="size-4" />
                    </div>
                    <div>
                      <div className="flex items-center gap-2">
                        <span className="text-xs font-extrabold text-foreground">
                          {account.bank.name ?? "Bank"} {account.account_number}
                        </span>
                        {account.is_primary && (
                          <Badge variant="secondary" className="px-1.5 py-0 text-[9px] font-bold">
                            Default
                          </Badge>
                        )}
                        {account.status !== "VERIFIED" && (
                          <Badge variant="outline" className="px-1.5 py-0 text-[9px] font-bold text-amber-600">
                            {account.status === "FAILED" ? "Failed" : "Pending"}
                          </Badge>
                        )}
                      </div>
                      <span className="block text-[10px] text-muted-foreground">{account.account_name ?? "—"}</span>
                    </div>
                  </div>

                  <div className="flex items-center gap-1.5">
                    {!account.is_primary && (
                      <button
                        onClick={() => handleSetDefaultBank(account.uuid)}
                        className="cursor-pointer rounded-lg px-2 py-1 text-[10px] font-bold text-primary hover:bg-primary/10 hover:underline"
                      >
                        Set Default
                      </button>
                    )}
                    {bankAccounts.length > 1 && (
                      <button
                        onClick={() => handleDeleteBank(account.uuid)}
                        className="cursor-pointer rounded-lg p-1.5 text-muted-foreground transition-colors hover:bg-rose-500/10 hover:text-rose-500"
                        title="Remove Bank Account"
                      >
                        <Trash2 className="size-3.5" />
                      </button>
                    )}
                  </div>
                </div>
              ))}
            </div>
          </Card>
        </div>
      </div>

      {/* 3. Withdrawal History Toolbar & Content */}
      <Card className="space-y-4 rounded-3xl border-border/50 p-4 shadow-sm sm:p-5">
        <div className="flex flex-col items-stretch justify-between gap-3 md:flex-row md:items-center">
          <div className="flex items-center gap-2">
            <h2 className="font-heading text-lg font-extrabold text-foreground">Withdrawal History</h2>
          </div>

          <div className="flex items-center gap-2 sm:gap-3">
            {/* Search Input */}
            <div className="relative flex-1 sm:w-64">
              <Search className="pointer-events-none absolute top-1/2 left-3.5 size-4 -translate-y-1/2 text-muted-foreground" />
              <Input
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                placeholder="Search reference or bank..."
                className="h-10 rounded-2xl border-border/60 bg-muted/40 pr-8 pl-9 text-xs"
              />
              {searchQuery && (
                <button
                  onClick={() => setSearchQuery("")}
                  className="absolute top-1/2 right-2.5 -translate-y-1/2 cursor-pointer rounded-full p-0.5 text-muted-foreground hover:bg-muted"
                >
                  <X className="size-3" />
                </button>
              )}
            </div>

            {/* Desktop View Switcher */}
            <div className="hidden shrink-0 items-center rounded-2xl border border-border/50 bg-muted/50 p-1 sm:flex">
              <button
                onClick={() => setViewMode("grid")}
                className={cn(
                  "flex cursor-pointer items-center gap-1 rounded-xl p-1.5 text-xs font-bold transition-all",
                  viewMode === "grid" ? "bg-background text-foreground shadow-sm" : "text-muted-foreground hover:text-foreground"
                )}
                title="Cards View"
              >
                <LayoutGrid className="size-3.5" />
              </button>
              <button
                onClick={() => setViewMode("table")}
                className={cn(
                  "flex cursor-pointer items-center gap-1 rounded-xl p-1.5 text-xs font-bold transition-all",
                  viewMode === "table" ? "bg-background text-foreground shadow-sm" : "text-muted-foreground hover:text-foreground"
                )}
                title="Table View"
              >
                <List className="size-3.5" />
              </button>
            </div>
          </div>
        </div>

        {/* Status Filter Tabs */}
        <div className="flex flex-wrap items-center gap-2 border-t border-border/40 pt-3 sm:gap-3">
          {STATUS_TABS.map((tab) => {
            const count = getTabCount(tab)
            const isActive = activeTab === tab

            return (
              <button
                key={tab}
                onClick={() => setActiveTab(tab)}
                className={cn(
                  "relative flex cursor-pointer items-center gap-2 overflow-hidden rounded-2xl border-0 px-3.5 py-1.5 text-xs font-bold whitespace-nowrap transition-all",
                  isActive
                    ? "bg-primary font-extrabold text-primary-foreground shadow-md shadow-primary/20"
                    : "bg-muted/40 text-muted-foreground hover:bg-muted/70 hover:text-foreground"
                )}
              >
                <span>{tab}</span>
                <span
                  className={cn(
                    "rounded-full px-1.5 py-0.5 text-[10px] font-extrabold transition-colors",
                    isActive ? "bg-primary-foreground/20 text-primary-foreground" : "border border-border/50 bg-background text-muted-foreground"
                  )}
                >
                  {count}
                </span>
              </button>
            )
          })}
        </div>
      </Card>

      {/* History Grid vs Table View */}
      {isLoading ? (
        <div className="flex items-center justify-center rounded-3xl border border-dashed border-border/80 bg-card/40 px-4 py-16 text-center">
          <span className="text-xs font-semibold text-muted-foreground">Loading your withdrawal history…</span>
        </div>
      ) : (
        <AnimatePresence mode="wait">
          {filteredHistory.length === 0 ? (
            <motion.div
              key="empty-withdrawals"
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -12 }}
              className="flex flex-col items-center justify-center space-y-3 rounded-3xl border border-dashed border-border/80 bg-card/40 px-4 py-16 text-center"
            >
              <div className="rounded-3xl border border-border/50 bg-muted/50 p-4 text-muted-foreground">
                <FileCheck2 className="size-9 stroke-1 text-primary" />
              </div>
              <div className="max-w-md space-y-1">
                <h3 className="font-heading text-base font-bold text-foreground">No withdrawal records found</h3>
                <p className="text-xs text-muted-foreground">
                  {searchQuery ? "No withdrawals match your current search query." : `There are no withdrawal requests marked as "${activeTab}".`}
                </p>
              </div>
              {(searchQuery || activeTab !== "All") && (
                <Button
                  variant="outline"
                  onClick={() => {
                    setSearchQuery("")
                    setActiveTab("All")
                  }}
                  className="gap-1.5 rounded-2xl text-xs font-bold"
                >
                  <RefreshCw className="size-3.5" /> Clear Filters
                </Button>
              )}
            </motion.div>
          ) : viewMode === "grid" ? (
            /* Responsive Cards View */
            <motion.div
              key="grid-history"
              variants={containerVariants}
              initial="hidden"
              animate="show"
              className="grid grid-cols-1 gap-4 md:grid-cols-2 lg:grid-cols-3"
            >
              {filteredHistory.map((item) => {
                const group = statusGroup(item.status)
                return (
                  <motion.div key={item.uuid} variants={itemVariants}>
                    <Card className="flex h-full flex-col justify-between rounded-3xl border-border/50 bg-card p-4 transition-all duration-300 hover:border-primary/40 hover:shadow-lg sm:p-5">
                      <div className="space-y-3">
                        {/* Header Row: Bank Tag + Status Badge */}
                        <div className="flex items-center justify-between gap-2">
                          <span className="inline-flex items-center gap-1.5 rounded-xl border border-border/40 bg-muted/60 px-2.5 py-1 text-xs font-bold text-foreground">
                            <Building2 className="size-3.5 text-primary" />
                            {bankAccountLabel(item)}
                          </span>

                          <span
                            className={cn(
                              "inline-flex items-center gap-1 rounded-full border px-2.5 py-0.5 text-[10px] font-bold",
                              group === "Completed"
                                ? "border-emerald-500/20 bg-emerald-500/10 text-emerald-600 dark:text-emerald-400"
                                : group === "Processing"
                                  ? "animate-pulse-subtle border-amber-500/20 bg-amber-500/10 text-amber-600 dark:text-amber-400"
                                  : "border-rose-500/20 bg-rose-500/10 text-rose-600 dark:text-rose-400"
                            )}
                          >
                            {group === "Completed" ? <Check className="size-3" /> : group === "Processing" ? <Clock className="size-3" /> : <XCircle className="size-3" />}
                            <span>{group}</span>
                          </span>
                        </div>

                        {/* Amount & Ref */}
                        <div>
                          <span className="block text-[10px] font-semibold text-muted-foreground uppercase">Withdrawal Payout</span>
                          <span className="font-heading text-2xl font-extrabold text-foreground">{item.amount.formatted}</span>
                          <button
                            onClick={() => handleCopy(shortRef(item.uuid))}
                            className="mt-1 inline-flex cursor-pointer items-center gap-1 font-mono text-[10px] text-muted-foreground transition-colors hover:text-primary"
                          >
                            <span>Ref: {shortRef(item.uuid)}</span>
                            {copiedText === shortRef(item.uuid) ? <Check className="size-3 text-emerald-500" /> : <Copy className="size-3 opacity-60" />}
                          </button>
                        </div>

                        {/* Rejection reason */}
                        {item.rejection_note && (
                          <div className="flex items-start gap-1.5 rounded-xl border border-rose-500/20 bg-rose-500/10 p-2.5 text-[11px] text-rose-600 dark:text-rose-400">
                            <AlertCircle className="mt-0.5 size-3.5 shrink-0" />
                            <span>{item.rejection_note}</span>
                          </div>
                        )}

                      </div>

                      {/* Footer Date & Fee */}
                      <div className="mt-4 flex items-center justify-between border-t border-border/40 pt-3 text-[11px] text-muted-foreground">
                        <span>{formatDate(item.created_at)}</span>
                        <span className="font-medium text-foreground">Net {item.net_amount.formatted}</span>
                      </div>
                    </Card>
                  </motion.div>
                )
              })}
            </motion.div>
          ) : (
            /* Table View for Desktop */
            <motion.div key="table-history" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}>
              <Card className="overflow-hidden rounded-3xl border-border/50 shadow-sm">
                <div className="overflow-x-auto">
                  <Table>
                    <TableHeader>
                      <TableRow className="border-border/50 bg-muted/40">
                        <TableHead className="font-bold">Reference</TableHead>
                        <TableHead className="font-bold">Payout Bank</TableHead>
                        <TableHead className="font-bold">Amount</TableHead>
                        <TableHead className="font-bold">Status</TableHead>
                        <TableHead className="font-bold">Requested On</TableHead>
                        <TableHead className="font-bold text-right">Actions</TableHead>
                      </TableRow>
                    </TableHeader>
                    <TableBody>
                      {filteredHistory.map((item) => {
                        const group = statusGroup(item.status)
                        return (
                          <TableRow key={item.uuid} className="border-border/40 transition-colors hover:bg-muted/30">
                            <TableCell className="font-mono text-xs font-semibold text-muted-foreground">
                              <button
                                onClick={() => handleCopy(shortRef(item.uuid))}
                                className="inline-flex cursor-pointer items-center gap-1 transition-colors hover:text-primary"
                              >
                                <span>{shortRef(item.uuid)}</span>
                                {copiedText === shortRef(item.uuid) ? <Check className="size-3 text-emerald-500" /> : <Copy className="size-3 opacity-60" />}
                              </button>
                            </TableCell>
                            <TableCell className="font-bold text-foreground">{bankAccountLabel(item)}</TableCell>
                            <TableCell className="font-heading font-extrabold text-foreground">{item.amount.formatted}</TableCell>
                            <TableCell>
                              <span
                                className={cn(
                                  "inline-flex items-center gap-1 text-xs font-semibold",
                                  group === "Completed" ? "text-emerald-500" : group === "Processing" ? "text-amber-500" : "text-rose-500"
                                )}
                              >
                                {group}
                              </span>
                            </TableCell>
                            <TableCell className="text-xs text-muted-foreground">{formatDate(item.created_at)}</TableCell>
                            <TableCell className="text-right">
                              <span className="text-xs text-muted-foreground">—</span>
                            </TableCell>
                          </TableRow>
                        )
                      })}
                    </TableBody>
                  </Table>
                </div>
              </Card>
            </motion.div>
          )}
        </AnimatePresence>
      )}

      {nextCursor && !isLoading && filteredHistory.length > 0 && (
        <div className="flex justify-center">
          <Button onClick={loadMore} disabled={isLoadingMore} variant="outline" className="gap-1.5 rounded-2xl text-xs font-bold">
            {isLoadingMore ? "Loading…" : "Load more"}
          </Button>
        </div>
      )}
    </div>
  )
}
