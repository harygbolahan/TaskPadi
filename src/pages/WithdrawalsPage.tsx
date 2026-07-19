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
  const [bankAccounts, setBankAccounts] = React.useState<BankAccount[]>(BANK_ACCOUNTS)
  const [selectedBankId, setSelectedBankId] = React.useState(
    BANK_ACCOUNTS.find((b) => b.isDefault)?.id ?? BANK_ACCOUNTS[0]?.id ?? ""
  )
  const [amountInput, setAmountInput] = React.useState("")
  const [isSubmitting, setIsSubmitting] = React.useState(false)
  const [activeTab, setActiveTab] = React.useState<"All" | WithdrawalStatus>("All")
  const [searchQuery, setSearchQuery] = React.useState("")
  const [viewMode, setViewMode] = React.useState<"grid" | "table">("grid")
  const [copiedText, setCopiedText] = React.useState<string | null>(null)

  // New Bank Dialog Form State
  const [newBankName, setNewBankName] = React.useState(SUPPORTED_BANKS[0].name)
  const [newAccountNumber, setNewAccountNumber] = React.useState("")
  const [newAccountName, setNewAccountName] = React.useState("")
  const [isAddBankOpen, setIsAddBankOpen] = React.useState(false)

  const numAmount = parseFloat(amountInput) || 0
  const isAmountValid = numAmount >= MINIMUM_WITHDRAWAL && numAmount <= WALLET_SUMMARY.balance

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
        toast.error(`Minimum withdrawal amount is ${formatCurrency(MINIMUM_WITHDRAWAL)}`)
      } else {
        toast.error("Withdrawal amount exceeds available balance")
      }
      return
    }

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
    <div className="min-h-screen pb-16 pt-2 space-y-6 sm:space-y-8 px-4 sm:px-6 max-w-7xl mx-auto">
      {/* Header Banner */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-emerald-500/10 border border-emerald-500/20 text-xs font-bold text-emerald-600 dark:text-emerald-400 mb-2">
            <ShieldCheck className="size-3.5" /> 256-bit Bank Encrypted Payouts
          </div>
          <h1 className="text-2xl sm:text-3xl font-extrabold font-heading text-foreground tracking-tight">
            Cash Out & Withdrawals
          </h1>
          <p className="text-xs sm:text-sm text-muted-foreground mt-1">
            Cash out your task earnings directly to your verified bank account with zero platform fees.
          </p>
        </div>

        <div className="flex items-center gap-2 bg-muted/40 border border-border/50 px-3.5 py-2 rounded-2xl shrink-0">
          <Zap className="size-4 text-emerald-500 fill-emerald-500" />
          <div className="flex flex-col">
            <span className="text-[10px] font-bold uppercase text-muted-foreground">Payout Speed</span>
            <span className="text-xs font-extrabold text-foreground">Instant (Under 5 Mins)</span>
          </div>
        </div>
      </div>

      {/* Main Grid: Form (Left) & Balance / Bank Manager (Right) */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Left Column: Cash-Out Request Form */}
        <Card className="lg:col-span-2 p-5 sm:p-7 rounded-3xl border-border/50 shadow-sm space-y-6 flex flex-col justify-between">
          <div className="space-y-5">
            <div className="flex items-center justify-between border-b border-border/40 pb-4">
              <div className="flex items-center gap-2.5">
                <div className="p-2.5 rounded-2xl bg-primary/10 text-primary">
                  <CreditCard className="size-5" />
                </div>
                <div>
                  <h2 className="font-heading text-lg font-extrabold text-foreground">
                    Request Payout Withdrawal
                  </h2>
                  <p className="text-xs text-muted-foreground">
                    Funds will be transferred to your selected payout account.
                  </p>
                </div>
              </div>
              <span className="text-xs font-bold text-emerald-500 bg-emerald-500/10 border border-emerald-500/20 px-2.5 py-1 rounded-full hidden sm:inline-block">
                Fee: ₦0 (100% Free)
              </span>
            </div>

            <form onSubmit={handleWithdrawSubmit} className="space-y-5">
              {/* Amount Input */}
              <div className="space-y-2">
                <div className="flex items-center justify-between">
                  <Label htmlFor="withdraw-amount" className="font-bold text-xs sm:text-sm text-foreground">
                    Withdrawal Amount (₦)
                  </Label>
                  <span className="text-xs text-muted-foreground">
                    Min: <span className="font-bold text-foreground">{formatCurrency(MINIMUM_WITHDRAWAL)}</span>
                  </span>
                </div>

                <div className="relative">
                  <span className="absolute left-4 top-1/2 -translate-y-1/2 font-extrabold font-heading text-lg text-muted-foreground pointer-events-none">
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
                    className="pl-9 pr-4 h-13 rounded-2xl text-base font-extrabold font-heading bg-muted/30 border-border/60 focus:border-primary"
                  />
                </div>

                {/* Quick Selection Pills */}
                <div className="flex flex-wrap items-center gap-2 pt-1">
                  <button
                    type="button"
                    onClick={() => handleQuickAmount(MINIMUM_WITHDRAWAL)}
                    className="px-3 py-1 rounded-xl bg-muted/60 hover:bg-primary/10 hover:text-primary text-xs font-bold text-muted-foreground transition-colors cursor-pointer"
                  >
                    Min (₦15k)
                  </button>
                  <button
                    type="button"
                    onClick={() => handlePercentageAmount(50)}
                    className="px-3 py-1 rounded-xl bg-muted/60 hover:bg-primary/10 hover:text-primary text-xs font-bold text-muted-foreground transition-colors cursor-pointer"
                  >
                    50%
                  </button>
                  <button
                    type="button"
                    onClick={() => handlePercentageAmount(75)}
                    className="px-3 py-1 rounded-xl bg-muted/60 hover:bg-primary/10 hover:text-primary text-xs font-bold text-muted-foreground transition-colors cursor-pointer"
                  >
                    75%
                  </button>
                  <button
                    type="button"
                    onClick={() => handlePercentageAmount(100)}
                    className="px-3 py-1 rounded-xl bg-emerald-500/10 text-emerald-600 dark:text-emerald-400 hover:bg-emerald-500/20 text-xs font-bold transition-colors cursor-pointer border border-emerald-500/20"
                  >
                    Max ({formatCurrency(WALLET_SUMMARY.balance)})
                  </button>
                </div>
              </div>

              {/* Bank Account Selection */}
              <div className="space-y-2">
                <Label className="font-bold text-xs sm:text-sm text-foreground block">
                  Select Payout Bank Account
                </Label>
                <Select value={selectedBankId} onValueChange={(val) => setSelectedBankId(val || "")}>
                  <SelectTrigger className="h-13 rounded-2xl text-xs sm:text-sm font-semibold bg-muted/30 border-border/60">
                    <SelectValue placeholder="Choose bank account" />
                  </SelectTrigger>
                  <SelectContent className="rounded-2xl">
                    {bankAccounts.map((account) => (
                      <SelectItem key={account.id} value={account.id} className="text-xs font-medium">
                        {account.bankName} {account.accountNumber} — {account.accountName} {account.isDefault ? "(Default)" : ""}
                      </SelectItem>
                    ))}
                  </SelectContent>
                </Select>
              </div>

              {/* Live Payout Breakdown Box */}
              <div className="p-4 rounded-2xl bg-muted/30 border border-border/40 space-y-2 text-xs">
                <div className="flex items-center justify-between text-muted-foreground">
                  <span>Withdrawal Amount</span>
                  <span className="font-bold text-foreground">{formatCurrency(numAmount)}</span>
                </div>
                <div className="flex items-center justify-between text-muted-foreground">
                  <span>Platform Processing Fee</span>
                  <span className="font-bold text-emerald-500">FREE (₦0.00)</span>
                </div>
                <div className="flex items-center justify-between text-muted-foreground">
                  <span>Estimated Arrival</span>
                  <span className="font-bold text-sky-500">Instant (&lt; 5 Mins)</span>
                </div>
                <div className="pt-2 border-t border-border/40 flex items-center justify-between text-sm font-extrabold text-foreground">
                  <span>Net Payout to Bank</span>
                  <span className="font-heading text-lg text-emerald-500">
                    {formatCurrency(numAmount)}
                  </span>
                </div>
              </div>

              {/* Submit Button */}
              <Button
                type="submit"
                disabled={isSubmitting || !isAmountValid}
                className="w-full h-12 font-extrabold text-sm rounded-2xl shadow-lg shadow-primary/20 gap-2 cursor-pointer disabled:opacity-50"
              >
                {isSubmitting ? (
                  <>
                    <RefreshCw className="size-4 animate-spin" /> Processing Payout...
                  </>
                ) : (
                  <>
                    <ArrowUpRight className="size-4 stroke-[2.5]" /> Request Payout Now
                  </>
                )}
              </Button>
            </form>
          </div>
        </Card>

        {/* Right Column: Available Balance & Bank Manager */}
        <div className="space-y-6">
          {/* Available Balance Hero Card */}
          <Card className="p-6 rounded-3xl bg-gradient-to-br from-primary via-primary/95 to-emerald-700 text-primary-foreground shadow-xl space-y-4 relative overflow-hidden">
            <div className="absolute -right-8 -top-8 size-36 rounded-full bg-white/10 blur-2xl pointer-events-none" />

            <div className="space-y-1">
              <span className="text-xs font-bold uppercase tracking-wider opacity-80">
                Available to Cash Out
              </span>
              <div className="text-3xl sm:text-4xl font-extrabold font-heading text-white tracking-tight">
                {formatCurrency(WALLET_SUMMARY.balance)}
              </div>
            </div>

            <div className="p-3 rounded-2xl bg-white/10 border border-white/15 text-xs space-y-1">
              <div className="flex items-center justify-between font-semibold">
                <span>Minimum Threshold</span>
                <span className="font-bold text-white">{formatCurrency(MINIMUM_WITHDRAWAL)}</span>
              </div>
              <p className="text-[11px] opacity-80 leading-relaxed">
                Requests are sent directly to Interbank Switch for instant settlement.
              </p>
            </div>
          </Card>

          {/* Linked Bank Accounts Manager */}
          <Card className="p-5 sm:p-6 rounded-3xl border-border/50 shadow-sm space-y-4">
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-2">
                <Landmark className="size-4 text-primary" />
                <h2 className="font-heading text-base font-extrabold text-foreground">
                  Linked Bank Accounts
                </h2>
              </div>

              {/* Add Bank Account Dialog */}
              <Dialog open={isAddBankOpen} onOpenChange={setIsAddBankOpen}>
                <DialogTrigger
                  render={
                    <Button size="sm" variant="outline" className="rounded-xl text-xs font-bold gap-1 cursor-pointer">
                      <Plus className="size-3.5" /> Add Bank
                    </Button>
                  }
                />
                <DialogContent className="rounded-3xl max-w-md">
                  <DialogHeader>
                    <DialogTitle className="font-heading font-extrabold text-lg">
                      Add Payout Bank Account
                    </DialogTitle>
                    <DialogDescription className="text-xs">
                      Link your Nigerian bank account to receive automated instant withdrawals.
                    </DialogDescription>
                  </DialogHeader>

                  <form onSubmit={handleAddBank} className="space-y-4 py-2">
                    <div className="space-y-1.5">
                      <Label htmlFor="bank-select" className="text-xs font-bold">
                        Select Bank
                      </Label>
                      <Select value={newBankName} onValueChange={(val) => setNewBankName(val || "")}>
                        <SelectTrigger id="bank-select" className="h-11 rounded-2xl text-xs font-medium">
                          <SelectValue placeholder="Select bank" />
                        </SelectTrigger>
                        <SelectContent className="rounded-2xl max-h-56">
                          {SUPPORTED_BANKS.map((b) => (
                            <SelectItem key={b.code} value={b.name} className="text-xs">
                              {b.name}
                            </SelectItem>
                          ))}
                        </SelectContent>
                      </Select>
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
                        className="h-11 rounded-2xl text-xs font-semibold bg-muted/30"
                      />
                    </div>

                    <div className="space-y-1.5">
                      <Label htmlFor="account-holder" className="text-xs font-bold">
                        Account Holder Full Name
                      </Label>
                      <Input
                        id="account-holder"
                        type="text"
                        value={newAccountName}
                        onChange={(e) => setNewAccountName(e.target.value)}
                        placeholder="e.g. Mabrook Alabi"
                        className="h-11 rounded-2xl text-xs font-semibold bg-muted/30"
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
                      <Button type="submit" className="rounded-2xl text-xs font-bold shadow-md shadow-primary/20">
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
                    "p-3.5 rounded-2xl border transition-all flex items-center justify-between gap-3",
                    account.id === selectedBankId
                      ? "border-primary bg-primary/5 shadow-sm"
                      : "border-border/50 bg-card hover:border-border"
                  )}
                >
                  <div className="flex items-center gap-3">
                    <div className="p-2.5 rounded-xl bg-muted/60 text-foreground shrink-0">
                      <Landmark className="size-4" />
                    </div>
                    <div>
                      <div className="flex items-center gap-2">
                        <span className="font-extrabold text-xs text-foreground">
                          {account.bankName} {account.accountNumber}
                        </span>
                        {account.isDefault && (
                          <Badge variant="secondary" className="text-[9px] px-1.5 py-0 font-bold">
                            Default
                          </Badge>
                        )}
                      </div>
                      <span className="text-[10px] text-muted-foreground block">
                        {account.accountName}
                      </span>
                    </div>
                  </div>

                  <div className="flex items-center gap-1.5">
                    {!account.isDefault && (
                      <button
                        onClick={() => handleSetDefaultBank(account.id)}
                        className="text-[10px] font-bold text-primary hover:underline cursor-pointer px-2 py-1 rounded-lg hover:bg-primary/10"
                      >
                        Set Default
                      </button>
                    )}
                    {bankAccounts.length > 1 && (
                      <button
                        onClick={() => handleDeleteBank(account.id)}
                        className="p-1.5 rounded-lg text-muted-foreground hover:text-rose-500 hover:bg-rose-500/10 transition-colors cursor-pointer"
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
      <Card className="p-4 sm:p-5 rounded-3xl border-border/50 shadow-sm space-y-4">
        <div className="flex flex-col md:flex-row items-stretch md:items-center justify-between gap-3">
          <div className="flex items-center gap-2">
            <h2 className="font-heading text-lg font-extrabold text-foreground">
              Withdrawal History
            </h2>
          </div>

          <div className="flex items-center gap-2 sm:gap-3">
            {/* Search Input */}
            <div className="relative flex-1 sm:w-64">
              <Search className="absolute left-3.5 top-1/2 -translate-y-1/2 size-4 text-muted-foreground pointer-events-none" />
              <Input
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                placeholder="Search reference ID or bank..."
                className="pl-9 pr-8 h-10 rounded-2xl text-xs bg-muted/40 border-border/60"
              />
              {searchQuery && (
                <button
                  onClick={() => setSearchQuery("")}
                  className="absolute right-2.5 top-1/2 -translate-y-1/2 p-0.5 rounded-full hover:bg-muted text-muted-foreground cursor-pointer"
                >
                  <X className="size-3" />
                </button>
              )}
            </div>

            {/* Desktop View Switcher */}
            <div className="hidden sm:flex items-center p-1 rounded-2xl bg-muted/50 border border-border/50 shrink-0">
              <button
                onClick={() => setViewMode("grid")}
                className={cn(
                  "p-1.5 rounded-xl text-xs font-bold transition-all cursor-pointer flex items-center gap-1",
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
                  "p-1.5 rounded-xl text-xs font-bold transition-all cursor-pointer flex items-center gap-1",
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
        <div className="flex items-center gap-1.5 overflow-x-auto scrollbar-none pt-2 pb-1 border-t border-border/40">
          {STATUS_TABS.map((tab) => {
            const count = getTabCount(tab)
            const isActive = activeTab === tab

            return (
              <button
                key={tab}
                onClick={() => setActiveTab(tab)}
                className={cn(
                  "relative px-3.5 py-1.5 rounded-2xl text-xs font-bold whitespace-nowrap transition-all cursor-pointer flex items-center gap-2 border-0 overflow-hidden",
                  isActive
                    ? "bg-primary text-primary-foreground shadow-md shadow-primary/20 font-extrabold"
                    : "bg-muted/40 text-muted-foreground hover:text-foreground hover:bg-muted/70"
                )}
              >
                <span>{tab}</span>
                <span
                  className={cn(
                    "px-1.5 py-0.5 rounded-full text-[10px] font-extrabold transition-colors",
                    isActive
                      ? "bg-primary-foreground/20 text-primary-foreground"
                      : "bg-background text-muted-foreground border border-border/50"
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
            className="py-16 px-4 text-center rounded-3xl border border-dashed border-border/80 bg-card/40 flex flex-col items-center justify-center space-y-3"
          >
            <div className="p-4 rounded-3xl bg-muted/50 text-muted-foreground border border-border/50">
              <FileCheck2 className="size-9 stroke-1 text-primary" />
            </div>
            <div className="max-w-md space-y-1">
              <h3 className="text-base font-bold font-heading text-foreground">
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
                className="rounded-2xl text-xs font-bold gap-1.5"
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
            className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4"
          >
            {filteredHistory.map((item) => (
              <motion.div key={item.id} variants={itemVariants}>
                <Card className="p-4 sm:p-5 rounded-3xl border-border/50 hover:border-primary/40 hover:shadow-lg transition-all duration-300 flex flex-col justify-between h-full bg-card">
                  <div className="space-y-3">
                    {/* Header Row: Bank Tag + Status Badge */}
                    <div className="flex items-center justify-between gap-2">
                      <span className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-xl text-xs font-bold bg-muted/60 text-foreground border border-border/40">
                        <Building2 className="size-3.5 text-primary" />
                        {item.bank}
                      </span>

                      <span
                        className={cn(
                          "inline-flex items-center gap-1 px-2.5 py-0.5 rounded-full text-[10px] font-bold border",
                          item.status === "Completed"
                            ? "bg-emerald-500/10 text-emerald-600 dark:text-emerald-400 border-emerald-500/20"
                            : item.status === "Processing"
                            ? "bg-amber-500/10 text-amber-600 dark:text-amber-400 border-amber-500/20 animate-pulse-subtle"
                            : "bg-rose-500/10 text-rose-600 dark:text-rose-400 border-rose-500/20"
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
                      <span className="text-[10px] text-muted-foreground block font-semibold uppercase">
                        Withdrawal Payout
                      </span>
                      <span className="text-2xl font-extrabold font-heading text-foreground">
                        {formatCurrency(item.amount)}
                      </span>
                      <button
                        onClick={() => handleCopy(item.referenceId)}
                        className="inline-flex items-center gap-1 text-[10px] text-muted-foreground font-mono mt-1 hover:text-primary transition-colors cursor-pointer"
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
                      <div className="p-2.5 rounded-xl bg-rose-500/10 border border-rose-500/20 text-[11px] text-rose-600 dark:text-rose-400 flex items-start gap-1.5">
                        <AlertCircle className="size-3.5 shrink-0 mt-0.5" />
                        <span>{item.failureReason}</span>
                      </div>
                    )}
                  </div>

                  {/* Footer Date & Arrival */}
                  <div className="mt-4 pt-3 border-t border-border/40 flex items-center justify-between text-[11px] text-muted-foreground">
                    <span>{item.date}</span>
                    <span className="font-medium text-foreground">{item.estimatedArrival}</span>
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
            <Card className="rounded-3xl border-border/50 overflow-hidden shadow-sm">
              <div className="overflow-x-auto">
                <Table>
                  <TableHeader>
                    <TableRow className="bg-muted/40 border-border/50">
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
                        className="hover:bg-muted/30 border-border/40 transition-colors"
                      >
                        <TableCell className="font-mono text-xs font-semibold text-muted-foreground">
                          <button
                            onClick={() => handleCopy(item.referenceId)}
                            className="inline-flex items-center gap-1 hover:text-primary transition-colors cursor-pointer"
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
