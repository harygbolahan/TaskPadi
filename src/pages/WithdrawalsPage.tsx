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
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/Table"
import {
  BANK_ACCOUNTS,
  MINIMUM_WITHDRAWAL,
  WITHDRAWAL_HISTORY,
  SUPPORTED_BANKS,
  type BankAccount,
  type WithdrawalStatus,
} from "@/data/Withdrawals"
import { WALLET_SUMMARY } from "@/data/Wallet"
import { formatCurrency } from "@/lib/currency"
import { toast } from "@/lib/ToastManager"
import { cn } from "@/lib/utils"

const STATUS_TABS: Array<"All" | WithdrawalStatus> = [
  "All",
  "Completed",
  "Processing",
  "Rejected",
]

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

export function WithdrawalsPage() {
  const [bankAccounts, setBankAccounts] =
    React.useState<BankAccount[]>(BANK_ACCOUNTS)
  const [selectedBankId, setSelectedBankId] = React.useState(
    BANK_ACCOUNTS.find((b) => b.isDefault)?.id ?? BANK_ACCOUNTS[0]?.id ?? ""
  )
  const [amountInput, setAmountInput] = React.useState("")
  const [isSubmitting, setIsSubmitting] = React.useState(false)
  const [activeTab, setActiveTab] = React.useState<"All" | WithdrawalStatus>(
    "All"
  )
  const [searchQuery, setSearchQuery] = React.useState("")
  const [viewMode, setViewMode] = React.useState<"grid" | "table">("grid")
  const [copiedText, setCopiedText] = React.useState<string | null>(null)

  // New Bank Dialog Form State
  const [newBankName, setNewBankName] = React.useState(SUPPORTED_BANKS[0].name)
  const [newAccountNumber, setNewAccountNumber] = React.useState("")
  const [newAccountName, setNewAccountName] = React.useState("")
  const [isAddBankOpen, setIsAddBankOpen] = React.useState(false)
  const [isConfirmWithdrawOpen, setIsConfirmWithdrawOpen] = React.useState(false)

  const numAmount = parseFloat(amountInput) || 0
  const isAmountValid =
    numAmount >= MINIMUM_WITHDRAWAL && numAmount <= WALLET_SUMMARY.balance

  // Filter History
  const filteredHistory = React.useMemo(() => {
    return WITHDRAWAL_HISTORY.filter((item) => {
      if (activeTab !== "All" && item.status !== activeTab) {
        return false
      }
      if (
        searchQuery &&
        !item.referenceId.toLowerCase().includes(searchQuery.toLowerCase()) &&
        !item.bank.toLowerCase().includes(searchQuery.toLowerCase()) &&
        !item.id.toLowerCase().includes(searchQuery.toLowerCase())
      ) {
        return false
      }
      return true
    })
  }, [activeTab, searchQuery])

  const getTabCount = (tab: "All" | WithdrawalStatus) => {
    if (tab === "All") return WITHDRAWAL_HISTORY.length
    return WITHDRAWAL_HISTORY.filter((w) => w.status === tab).length
  }

  const handleCopy = (text: string) => {
    navigator.clipboard.writeText(text)
    setCopiedText(text)
    setTimeout(() => setCopiedText(null), 2000)
  }

  const handleQuickAmount = (val: number) => {
    setAmountInput(val.toString())
  }

  const handlePercentageAmount = (pct: number) => {
    const calc = Math.floor(WALLET_SUMMARY.balance * (pct / 100))
    setAmountInput(calc.toString())
  }

  const handleWithdrawSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    if (!isAmountValid) {
      if (numAmount < MINIMUM_WITHDRAWAL) {
        toast.error(
          `Minimum withdrawal amount is ${formatCurrency(MINIMUM_WITHDRAWAL)}`
        )
      } else {
        toast.error("Withdrawal amount exceeds available balance")
      }
      return
    }
    setIsConfirmWithdrawOpen(true)
  }

  const handleConfirmWithdraw = () => {
    setIsConfirmWithdrawOpen(false)
    setIsSubmitting(true)
    setTimeout(() => {
      setIsSubmitting(false)
      toast.success(
        `Withdrawal of ${formatCurrency(numAmount)} requested successfully! Funds will arrive in under 5 mins.`
      )
      setAmountInput("")
    }, 1200)
  }

  const handleAddBank = (e: React.FormEvent) => {
    e.preventDefault()
    if (!newAccountNumber || newAccountNumber.length < 10) {
      toast.error("Please enter a valid 10-digit account number")
      return
    }
    if (!newAccountName) {
      toast.error("Please enter account holder name")
      return
    }

    const masked = "****" + newAccountNumber.slice(-4)
    const newAcc: BankAccount = {
      id: String(Date.now()),
      bankName: newBankName.split(" (")[0],
      accountNumber: masked,
      accountName: newAccountName,
      isDefault: bankAccounts.length === 0,
    }

    setBankAccounts((prev) => [...prev, newAcc])
    if (bankAccounts.length === 0) {
      setSelectedBankId(newAcc.id)
    }
    toast.success(`${newAcc.bankName} account added successfully!`)
    setIsAddBankOpen(false)
    setNewAccountNumber("")
    setNewAccountName("")
  }

  const handleSetDefaultBank = (id: string) => {
    setBankAccounts((prev) =>
      prev.map((acc) => ({
        ...acc,
        isDefault: acc.id === id,
      }))
    )
    setSelectedBankId(id)
    toast.success("Default payout bank account updated!")
  }

  const handleDeleteBank = (id: string) => {
    if (bankAccounts.length <= 1) {
      toast.error("You must keep at least one bank account for payouts")
      return
    }
    setBankAccounts((prev) => prev.filter((acc) => acc.id !== id))
    toast.success("Bank account removed")
  }

  return (
    <div className="mx-auto min-h-screen max-w-7xl space-y-4 px-4 pt-2 pb-16 sm:space-y-6 sm:px-6">
      {/* Header Banner */}
      <div className="flex flex-col justify-between gap-3 sm:flex-row sm:items-center">
        <div>
          <div className="mb-2 inline-flex items-center gap-2 rounded-full border border-emerald-500/20 bg-emerald-500/10 px-2 py-0.5 text-[10px] font-bold text-emerald-600 dark:text-emerald-400 sm:px-3 sm:py-1 sm:text-xs">
            <ShieldCheck className="size-3 sm:size-3.5" /> 256-bit Bank Encrypted Payouts
          </div>
          <h1 className="font-heading text-xl font-extrabold tracking-tight text-foreground sm:text-2xl lg:text-3xl">
            Cash Out & Withdrawals
          </h1>
          <p className="mt-1 text-xs text-muted-foreground sm:text-sm">
            Cash out your task earnings directly to your verified bank account
            with zero platform fees.
          </p>
        </div>

        <div className="flex shrink-0 items-center gap-2 rounded-xl border border-border/50 bg-muted/40 px-3 py-1.5 sm:rounded-2xl sm:px-3.5 sm:py-2">
          <Zap className="size-3 fill-emerald-500 text-emerald-500 sm:size-4" />
          <div className="flex flex-col">
            <span className="text-[9px] font-bold text-muted-foreground uppercase sm:text-[10px]">
              Payout Speed
            </span>
            <span className="text-xs font-extrabold text-foreground sm:text-xs">
              Instant (&lt;5 Mins)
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
              <span className="hidden rounded-full border border-emerald-500/20 bg-emerald-500/10 px-2.5 py-1 text-xs font-bold text-emerald-500 sm:inline-block">
                Fee: ₦0 (100% Free)
              </span>
            </div>

            <form onSubmit={handleWithdrawSubmit} className="space-y-4 sm:space-y-5">
              {/* Amount Input */}
              <div className="space-y-2">
                <div className="flex items-center justify-between">
                  <Label
                    htmlFor="withdraw-amount"
                    className="text-xs font-bold text-foreground sm:text-sm"
                  >
                    Withdrawal Amount (₦)
                  </Label>
                  <span className="text-xs text-muted-foreground">
                    Min:{" "}
                    <span className="font-bold text-foreground">
                      {formatCurrency(MINIMUM_WITHDRAWAL)}
                    </span>
                  </span>
                </div>

                <div className="relative">
                  <span className="pointer-events-none absolute top-1/2 left-4 -translate-y-1/2 font-heading text-lg font-extrabold text-muted-foreground">
                    ₦
                  </span>
                  <Input
                    id="withdraw-amount"
                    type="number"
                    min={MINIMUM_WITHDRAWAL}
                    max={WALLET_SUMMARY.balance}
                    step="any"
                    value={amountInput}
                    onChange={(e) => setAmountInput(e.target.value)}
                    placeholder={`Enter amount (e.g. 50000)`}
                    className="h-11 rounded-xl border-border/60 bg-muted/30 pr-4 pl-9 font-heading text-sm font-extrabold focus:border-primary sm:h-13 sm:rounded-2xl sm:text-base"
                  />
                </div>

                {/* Quick Selection Pills */}
                <div className="flex flex-wrap items-center gap-2 pt-1">
                  <button
                    type="button"
                    onClick={() => handleQuickAmount(MINIMUM_WITHDRAWAL)}
                    className="cursor-pointer rounded-xl bg-muted/60 px-3 py-1 text-xs font-bold text-muted-foreground transition-colors hover:bg-primary/10 hover:text-primary"
                  >
                    Min (₦15k)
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
                    onClick={() => handlePercentageAmount(75)}
                    className="cursor-pointer rounded-xl bg-muted/60 px-3 py-1 text-xs font-bold text-muted-foreground transition-colors hover:bg-primary/10 hover:text-primary"
                  >
                    75%
                  </button>
                  <button
                    type="button"
                    onClick={() => handlePercentageAmount(100)}
                    className="cursor-pointer rounded-xl border border-emerald-500/20 bg-emerald-500/10 px-3 py-1 text-xs font-bold text-emerald-600 transition-colors hover:bg-emerald-500/20 dark:text-emerald-400"
                  >
                    Max ({formatCurrency(WALLET_SUMMARY.balance)})
                  </button>
                </div>
              </div>

              {/* Bank Account Selection */}
              <div className="space-y-2">
                <Label className="block text-xs font-bold text-foreground sm:text-sm">
                  Select Payout Bank Account
                </Label>
                <Select
                  value={selectedBankId}
                  onValueChange={(val) => setSelectedBankId(val || "")}
                >
                  <SelectTrigger className="h-11 w-full rounded-xl border-border/60 bg-muted/30 text-xs font-semibold sm:h-13 sm:rounded-2xl sm:text-sm">
                    <SelectValue placeholder="Choose bank account">
                      {selectedBankId
                        ? `${bankAccounts.find((b) => b.id === selectedBankId)?.bankName} ${bankAccounts.find((b) => b.id === selectedBankId)?.accountNumber}`
                        : "Choose bank account"}
                    </SelectValue>
                  </SelectTrigger>
                  <SelectContent className="rounded-2xl max-w-75">
                    {bankAccounts.map((account) => (
                      <SelectItem
                        key={account.id}
                        value={account.id}
                        className="text-xs font-medium"
                      >
                        <div className="flex flex-col gap-0.5">
                          <span className="font-semibold">{account.bankName} {account.accountNumber}</span>
                          <span className="text-[10px] text-muted-foreground">{account.accountName}</span>
                        </div>
                      </SelectItem>
                    ))}
                  </SelectContent>
                </Select>
              </div>

              {/* Live Payout Breakdown Box */}
              <div className="space-y-2 rounded-xl border border-border/40 bg-muted/30 p-3 text-xs sm:rounded-2xl sm:p-4">
                <div className="flex items-center justify-between text-muted-foreground">
                  <span>Withdrawal Amount</span>
                  <span className="font-bold text-foreground">
                    {formatCurrency(numAmount)}
                  </span>
                </div>
                <div className="flex items-center justify-between text-muted-foreground">
                  <span>Platform Processing Fee</span>
                  <span className="font-bold text-emerald-500">
                    FREE (₦0.00)
                  </span>
                </div>
                <div className="flex items-center justify-between text-muted-foreground">
                  <span>Estimated Arrival</span>
                  <span className="font-bold text-sky-500">
                    Instant (&lt; 5 Mins)
                  </span>
                </div>
                <div className="flex items-center justify-between border-t border-border/40 pt-2 text-sm font-extrabold text-foreground">
                  <span>Net Payout to Bank</span>
                  <span className="font-heading text-lg text-emerald-500">
                    {formatCurrency(numAmount)}
                  </span>
                </div>
              </div>

              {/* Submit Button */}
              <Button
                type="button"
                onClick={handleWithdrawSubmit}
                disabled={isSubmitting || !isAmountValid}
                className="h-11 w-full cursor-pointer gap-2 rounded-xl text-xs font-extrabold shadow-lg shadow-primary/20 disabled:opacity-50 sm:h-12 sm:rounded-2xl sm:text-sm"
              >
                {isSubmitting ? (
                  <>
                    <RefreshCw className="size-4 animate-spin" /> Processing
                    Payout...
                  </>
                ) : (
                  <>
                    <ArrowUpRight className="size-4 stroke-[2.5]" /> Request
                    Payout Now
                  </>
                )}
              </Button>
            </form>

            {/* Withdrawal Confirmation Dialog */}
            <Dialog open={isConfirmWithdrawOpen} onOpenChange={setIsConfirmWithdrawOpen}>
              <DialogContent className="max-w-md rounded-3xl p-6">
                <DialogHeader>
                  <DialogTitle className="font-heading text-lg font-extrabold">
                    Confirm Withdrawal
                  </DialogTitle>
                  <DialogDescription className="text-xs">
                    Please review your withdrawal details before confirming.
                  </DialogDescription>
                </DialogHeader>

                <div className="space-y-4 py-4">
                  <div className="rounded-xl bg-muted/30 p-4 space-y-3">
                    <div className="flex items-center justify-between">
                      <span className="text-xs text-muted-foreground">Amount</span>
                      <span className="font-heading text-lg font-extrabold text-foreground">
                        {formatCurrency(numAmount)}
                      </span>
                    </div>
                    <div className="flex items-center justify-between">
                      <span className="text-xs text-muted-foreground">Bank Account</span>
                      <span className="text-xs font-semibold text-foreground">
                        {bankAccounts.find((b) => b.id === selectedBankId)?.bankName}{" "}
                        {bankAccounts.find((b) => b.id === selectedBankId)?.accountNumber}
                      </span>
                    </div>
                    <div className="flex items-center justify-between">
                      <span className="text-xs text-muted-foreground">Fee</span>
                      <span className="text-xs font-bold text-emerald-500">
                        FREE (₦0.00)
                      </span>
                    </div>
                    <div className="flex items-center justify-between border-t border-border/40 pt-3">
                      <span className="text-xs font-bold text-foreground">Net Payout</span>
                      <span className="font-heading text-base font-extrabold text-emerald-500">
                        {formatCurrency(numAmount)}
                      </span>
                    </div>
                  </div>
                </div>

                <DialogFooter className="gap-2">
                  <Button
                    type="button"
                    variant="outline"
                    onClick={() => setIsConfirmWithdrawOpen(false)}
                    className="rounded-2xl text-xs font-bold"
                  >
                    Cancel
                  </Button>
                  <Button
                    type="button"
                    onClick={handleConfirmWithdraw}
                    className="rounded-2xl text-xs font-bold shadow-md shadow-primary/20"
                  >
                    Confirm Withdrawal
                  </Button>
                </DialogFooter>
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
                {formatCurrency(WALLET_SUMMARY.balance)}
              </div>
            </div>

            <div className="space-y-1 rounded-xl border border-white/15 bg-white/10 p-2.5 text-xs sm:rounded-2xl sm:p-3">
              <div className="flex items-center justify-between font-semibold">
                <span>Minimum Threshold</span>
                <span className="font-bold text-white">
                  {formatCurrency(MINIMUM_WITHDRAWAL)}
                </span>
              </div>
              <p className="text-[11px] leading-relaxed opacity-80">
                Requests are sent directly to Interbank Switch for instant
                settlement.
              </p>
            </div>
          </Card>

          {/* Linked Bank Accounts Manager */}
          <Card className="space-y-3 rounded-2xl border-border/50 p-4 shadow-sm sm:rounded-3xl sm:space-y-4 sm:p-5 sm:p-6">
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-2">
                <Landmark className="size-4 text-primary" />
                <h2 className="font-heading text-base font-extrabold text-foreground">
                  Linked Bank Accounts
                </h2>
              </div>

              {/* Add Bank Account Dialog */}
              <Dialog open={isAddBankOpen} onOpenChange={setIsAddBankOpen}>
                <DialogTrigger>
                  <Button
                    size="sm"
                    variant="outline"
                    className="cursor-pointer gap-1 rounded-xl text-xs font-bold"
                  >
                    <Plus className="size-3.5" /> Add Bank
                  </Button>
                </DialogTrigger>
                <DialogContent className="max-w-md rounded-3xl">
                  <DialogHeader>
                    <DialogTitle className="font-heading text-lg font-extrabold">
                      Add Payout Bank Account
                    </DialogTitle>
                    <DialogDescription className="text-xs">
                      Link your Nigerian bank account to receive automated
                      instant withdrawals.
                    </DialogDescription>
                  </DialogHeader>

                  <form onSubmit={handleAddBank} className="space-y-4 py-2">
                    <div className="space-y-1.5">
                      <Label
                        htmlFor="bank-select"
                        className="text-xs font-bold"
                      >
                        Select Bank
                      </Label>
                      <Select
                        value={newBankName}
                        onValueChange={(val) => setNewBankName(val || "")}
                      >
                        <SelectTrigger
                          id="bank-select"
                          className="h-11 rounded-2xl text-xs font-medium"
                        >
                          <SelectValue placeholder="Select bank" />
                        </SelectTrigger>
                        <SelectContent className="max-h-56 rounded-2xl">
                          {SUPPORTED_BANKS.map((b) => (
                            <SelectItem
                              key={b.code}
                              value={b.name}
                              className="text-xs"
                            >
                              {b.name}
                            </SelectItem>
                          ))}
                        </SelectContent>
                      </Select>
                    </div>

                    <div className="space-y-1.5">
                      <Label
                        htmlFor="account-num"
                        className="text-xs font-bold"
                      >
                        10-Digit NUBAN Account Number
                      </Label>
                      <Input
                        id="account-num"
                        type="text"
                        maxLength={10}
                        value={newAccountNumber}
                        onChange={(e) =>
                          setNewAccountNumber(e.target.value.replace(/\D/g, ""))
                        }
                        placeholder="0123456789"
                        className="h-11 rounded-2xl bg-muted/30 text-xs font-semibold"
                      />
                    </div>

                    <div className="space-y-1.5">
                      <Label
                        htmlFor="account-holder"
                        className="text-xs font-bold"
                      >
                        Account Holder Full Name
                      </Label>
                      <Input
                        id="account-holder"
                        type="text"
                        value={newAccountName}
                        onChange={(e) => setNewAccountName(e.target.value)}
                        placeholder="e.g. Mabrook Alabi"
                        className="h-11 rounded-2xl bg-muted/30 text-xs font-semibold"
                      />
                    </div>

                    <DialogFooter className="pt-2">
                      <Button
                        type="button"
                        variant="outline"
                        onClick={() => setIsAddBankOpen(false)}
                        className="rounded-2xl text-xs font-bold"
                      >
                        Cancel
                      </Button>
                      <Button
                        type="submit"
                        className="rounded-2xl text-xs font-bold shadow-md shadow-primary/20"
                      >
                        Verify & Save Bank
                      </Button>
                    </DialogFooter>
                  </form>
                </DialogContent>
              </Dialog>
            </div>

            {/* List of Bank Accounts */}
            <div className="space-y-3">
              {bankAccounts.map((account) => (
                <div
                  key={account.id}
                  className={cn(
                    "flex items-center justify-between gap-3 rounded-2xl border p-3.5 transition-all",
                    account.id === selectedBankId
                      ? "border-primary bg-primary/5 shadow-sm"
                      : "border-border/50 bg-card hover:border-border"
                  )}
                >
                  <div className="flex items-center gap-3">
                    <div className="shrink-0 rounded-xl bg-muted/60 p-2.5 text-foreground">
                      <Landmark className="size-4" />
                    </div>
                    <div>
                      <div className="flex items-center gap-2">
                        <span className="text-xs font-extrabold text-foreground">
                          {account.bankName} {account.accountNumber}
                        </span>
                        {account.isDefault && (
                          <Badge
                            variant="secondary"
                            className="px-1.5 py-0 text-[9px] font-bold"
                          >
                            Default
                          </Badge>
                        )}
                      </div>
                      <span className="block text-[10px] text-muted-foreground">
                        {account.accountName}
                      </span>
                    </div>
                  </div>

                  <div className="flex items-center gap-1.5">
                    {!account.isDefault && (
                      <button
                        onClick={() => handleSetDefaultBank(account.id)}
                        className="cursor-pointer rounded-lg px-2 py-1 text-[10px] font-bold text-primary hover:bg-primary/10 hover:underline"
                      >
                        Set Default
                      </button>
                    )}
                    {bankAccounts.length > 1 && (
                      <button
                        onClick={() => handleDeleteBank(account.id)}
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
            <h2 className="font-heading text-lg font-extrabold text-foreground">
              Withdrawal History
            </h2>
          </div>

          <div className="flex items-center gap-2 sm:gap-3">
            {/* Search Input */}
            <div className="relative flex-1 sm:w-64">
              <Search className="pointer-events-none absolute top-1/2 left-3.5 size-4 -translate-y-1/2 text-muted-foreground" />
              <Input
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                placeholder="Search reference ID or bank..."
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
                  viewMode === "grid"
                    ? "bg-background text-foreground shadow-sm"
                    : "text-muted-foreground hover:text-foreground"
                )}
                title="Cards View"
              >
                <LayoutGrid className="size-3.5" />
              </button>
              <button
                onClick={() => setViewMode("table")}
                className={cn(
                  "flex cursor-pointer items-center gap-1 rounded-xl p-1.5 text-xs font-bold transition-all",
                  viewMode === "table"
                    ? "bg-background text-foreground shadow-sm"
                    : "text-muted-foreground hover:text-foreground"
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
                    isActive
                      ? "bg-primary-foreground/20 text-primary-foreground"
                      : "border border-border/50 bg-background text-muted-foreground"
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
              <h3 className="font-heading text-base font-bold text-foreground">
                No withdrawal records found
              </h3>
              <p className="text-xs text-muted-foreground">
                {searchQuery
                  ? "No withdrawals match your current search query."
                  : `There are no withdrawal requests marked as "${activeTab}".`}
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
            {filteredHistory.map((item) => (
              <motion.div key={item.id} variants={itemVariants}>
                <Card className="flex h-full flex-col justify-between rounded-3xl border-border/50 bg-card p-4 transition-all duration-300 hover:border-primary/40 hover:shadow-lg sm:p-5">
                  <div className="space-y-3">
                    {/* Header Row: Bank Tag + Status Badge */}
                    <div className="flex items-center justify-between gap-2">
                      <span className="inline-flex items-center gap-1.5 rounded-xl border border-border/40 bg-muted/60 px-2.5 py-1 text-xs font-bold text-foreground">
                        <Building2 className="size-3.5 text-primary" />
                        {item.bank}
                      </span>

                      <span
                        className={cn(
                          "inline-flex items-center gap-1 rounded-full border px-2.5 py-0.5 text-[10px] font-bold",
                          item.status === "Completed"
                            ? "border-emerald-500/20 bg-emerald-500/10 text-emerald-600 dark:text-emerald-400"
                            : item.status === "Processing"
                              ? "animate-pulse-subtle border-amber-500/20 bg-amber-500/10 text-amber-600 dark:text-amber-400"
                              : "border-rose-500/20 bg-rose-500/10 text-rose-600 dark:text-rose-400"
                        )}
                      >
                        {item.status === "Completed" ? (
                          <Check className="size-3" />
                        ) : item.status === "Processing" ? (
                          <Clock className="size-3" />
                        ) : (
                          <XCircle className="size-3" />
                        )}
                        <span>{item.status}</span>
                      </span>
                    </div>

                    {/* Amount & Ref */}
                    <div>
                      <span className="block text-[10px] font-semibold text-muted-foreground uppercase">
                        Withdrawal Payout
                      </span>
                      <span className="font-heading text-2xl font-extrabold text-foreground">
                        {formatCurrency(item.amount)}
                      </span>
                      <button
                        onClick={() => handleCopy(item.referenceId)}
                        className="mt-1 inline-flex cursor-pointer items-center gap-1 font-mono text-[10px] text-muted-foreground transition-colors hover:text-primary"
                      >
                        <span>Ref: {item.referenceId}</span>
                        {copiedText === item.referenceId ? (
                          <Check className="size-3 text-emerald-500" />
                        ) : (
                          <Copy className="size-3 opacity-60" />
                        )}
                      </button>
                    </div>

                    {/* Failure Reason Alert */}
                    {item.failureReason && (
                      <div className="flex items-start gap-1.5 rounded-xl border border-rose-500/20 bg-rose-500/10 p-2.5 text-[11px] text-rose-600 dark:text-rose-400">
                        <AlertCircle className="mt-0.5 size-3.5 shrink-0" />
                        <span>{item.failureReason}</span>
                      </div>
                    )}
                  </div>

                  {/* Footer Date & Arrival */}
                  <div className="mt-4 flex items-center justify-between border-t border-border/40 pt-3 text-[11px] text-muted-foreground">
                    <span>{item.date}</span>
                    <span className="font-medium text-foreground">
                      {item.estimatedArrival}
                    </span>
                  </div>
                </Card>
              </motion.div>
            ))}
          </motion.div>
        ) : (
          /* Table View for Desktop */
          <motion.div
            key="table-history"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
          >
            <Card className="overflow-hidden rounded-3xl border-border/50 shadow-sm">
              <div className="overflow-x-auto">
                <Table>
                  <TableHeader>
                    <TableRow className="border-border/50 bg-muted/40">
                      <TableHead className="font-bold">Reference ID</TableHead>
                      <TableHead className="font-bold">Payout Bank</TableHead>
                      <TableHead className="font-bold">Amount</TableHead>
                      <TableHead className="font-bold">Status</TableHead>
                      <TableHead className="font-bold">Requested On</TableHead>
                    </TableRow>
                  </TableHeader>
                  <TableBody>
                    {filteredHistory.map((item) => (
                      <TableRow
                        key={item.id}
                        className="border-border/40 transition-colors hover:bg-muted/30"
                      >
                        <TableCell className="font-mono text-xs font-semibold text-muted-foreground">
                          <button
                            onClick={() => handleCopy(item.referenceId)}
                            className="inline-flex cursor-pointer items-center gap-1 transition-colors hover:text-primary"
                          >
                            <span>{item.referenceId}</span>
                            {copiedText === item.referenceId ? (
                              <Check className="size-3 text-emerald-500" />
                            ) : (
                              <Copy className="size-3 opacity-60" />
                            )}
                          </button>
                        </TableCell>
                        <TableCell className="font-bold text-foreground">
                          {item.bank}
                        </TableCell>
                        <TableCell className="font-heading font-extrabold text-foreground">
                          {formatCurrency(item.amount)}
                        </TableCell>
                        <TableCell>
                          <span
                            className={cn(
                              "inline-flex items-center gap-1 text-xs font-semibold",
                              item.status === "Completed"
                                ? "text-emerald-500"
                                : item.status === "Processing"
                                  ? "text-amber-500"
                                  : "text-rose-500"
                            )}
                          >
                            {item.status}
                          </span>
                        </TableCell>
                        <TableCell className="text-xs text-muted-foreground">
                          {item.date}
                        </TableCell>
                      </TableRow>
                    ))}
                  </TableBody>
                </Table>
              </div>
            </Card>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  )
}
