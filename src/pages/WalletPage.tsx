import * as React from "react"
import { Link } from "react-router-dom"
import {
  Wallet,
  Gift,
  Clock,
  TrendingUp,
  ArrowUpRight,
  ArrowDownLeft,
  Search,
  X,
  Copy,
  Check,
  Building2,
  CreditCard,
  History,
  LayoutGrid,
  List,
  RefreshCw,
  FileCheck2,
  Users,
} from "lucide-react"
import { motion, AnimatePresence, type Variants } from "framer-motion"

import { Button } from "@/components/ui/Button"
import { Input } from "@/components/ui/Input"
import { Card } from "@/components/ui/Card"
import { Badge } from "@/components/ui/Badge"
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/Table"
import {
  TRANSACTIONS,
  WALLET_SUMMARY,
  type TransactionType,
} from "@/data/Wallet"
import { formatCurrency } from "@/lib/currency"
import { cn } from "@/lib/utils"

const TYPE_TABS: Array<"All" | TransactionType> = [
  "All",
  "Earning",
  "Bonus",
  "Withdrawal",
  "Referral",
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

export function WalletPage() {
  const [activeTab, setActiveTab] = React.useState<"All" | TransactionType>(
    "All"
  )
  const [searchQuery, setSearchQuery] = React.useState("")
  const [viewMode, setViewMode] = React.useState<"grid" | "table">("grid")
  const [copiedText, setCopiedText] = React.useState<string | null>(null)
  const [isWithdrawModalOpen, setIsWithdrawModalOpen] = React.useState(false)
  const [withdrawAmount, setWithdrawAmount] = React.useState("")

  // Filter Transactions
  const filteredTransactions = React.useMemo(() => {
    return TRANSACTIONS.filter((txn) => {
      if (activeTab !== "All" && txn.type !== activeTab) {
        return false
      }
      if (
        searchQuery &&
        !txn.description.toLowerCase().includes(searchQuery.toLowerCase()) &&
        !txn.referenceId.toLowerCase().includes(searchQuery.toLowerCase()) &&
        !txn.id.toLowerCase().includes(searchQuery.toLowerCase())
      ) {
        return false
      }
      return true
    })
  }, [activeTab, searchQuery])

  // Count per transaction type tab
  const getTabCount = (tab: "All" | TransactionType) => {
    if (tab === "All") return TRANSACTIONS.length
    return TRANSACTIONS.filter((t) => t.type === tab).length
  }

  const handleCopy = (text: string) => {
    navigator.clipboard.writeText(text)
    setCopiedText(text)
    setTimeout(() => setCopiedText(null), 2000)
  }

  const getTransactionIcon = (type: TransactionType) => {
    if (type === "Withdrawal") return ArrowUpRight
    if (type === "Bonus") return Gift
    if (type === "Referral") return Users
    return ArrowDownLeft
  }

  const getTransactionTypeColor = (type: TransactionType, amount: number) => {
    if (amount < 0)
      return "bg-rose-500/10 text-rose-600 dark:text-rose-400 border-rose-500/20"
    if (type === "Bonus")
      return "bg-purple-500/10 text-purple-600 dark:text-purple-400 border-purple-500/20"
    if (type === "Referral")
      return "bg-sky-500/10 text-sky-600 dark:text-sky-400 border-sky-500/20"
    return "bg-emerald-500/10 text-emerald-600 dark:text-emerald-400 border-emerald-500/20"
  }

  return (
    <div className="mx-auto min-h-screen max-w-7xl space-y-6 px-4 pt-2 pb-16 sm:space-y-8 sm:px-6">
      {/* Page Header */}
      <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-center">
        <div>
          <div className="mb-2 inline-flex items-center gap-2 rounded-full border border-primary/20 bg-primary/10 px-3 py-1 text-xs font-bold text-primary">
            <Wallet className="size-3.5" /> Financial Center
          </div>
          <h1 className="font-heading text-2xl font-extrabold tracking-tight text-foreground sm:text-3xl">
            Wallet & Earnings
          </h1>
          <p className="mt-1 text-xs text-muted-foreground sm:text-sm">
            Manage your wallet balance, payout methods, bonus rewards, and
            withdrawal history.
          </p>
        </div>

        <div className="flex items-center gap-3">
          <Button
            onClick={() => setIsWithdrawModalOpen(true)}
            className="w-full cursor-pointer gap-2 rounded-2xl font-bold shadow-lg shadow-primary/20 sm:w-auto"
          >
            <ArrowUpRight className="size-4 stroke-[2.5]" /> Withdraw Funds
          </Button>
        </div>
      </div>

      {/* 1. Hero Balance Card */}
      <div className="relative overflow-hidden rounded-3xl border border-emerald-500/20 bg-linear-to-br from-slate-950 via-neutral-900 to-emerald-950 p-6 text-white shadow-xl sm:p-8">
        {/* Background Ambient Glow */}
        <div className="pointer-events-none absolute -right-12 -bottom-12 size-64 rounded-full bg-emerald-500/10 blur-3xl" />
        <div className="pointer-events-none absolute -top-12 -left-12 size-64 rounded-full bg-primary/10 blur-3xl" />

        <div className="relative z-10 flex flex-col justify-between gap-6 md:flex-row md:items-center">
          <div className="space-y-3">
            <div className="flex items-center gap-2">
              <span className="text-xs font-bold tracking-wider text-emerald-400 uppercase">
                Available Wallet Balance
              </span>
              <button
                onClick={() => handleCopy(WALLET_SUMMARY.accountNumber)}
                className="inline-flex cursor-pointer items-center gap-1 rounded-full bg-white/10 px-2.5 py-0.5 text-[11px] font-medium text-emerald-300 transition-colors hover:bg-white/20"
              >
                <span>ID: {WALLET_SUMMARY.accountNumber}</span>
                {copiedText === WALLET_SUMMARY.accountNumber ? (
                  <Check className="size-3 text-emerald-400" />
                ) : (
                  <Copy className="size-3" />
                )}
              </button>
            </div>

            <div className="flex items-baseline gap-2">
              <span className="font-heading text-3xl font-extrabold tracking-tight text-white sm:text-4xl md:text-5xl">
                {formatCurrency(WALLET_SUMMARY.balance)}
              </span>
              <span className="rounded-xl bg-emerald-500/20 px-2.5 py-1 text-xs font-semibold text-emerald-400">
                Ready for payout
              </span>
            </div>

            <p className="max-w-md text-xs text-slate-300/80">
              Payouts are processed instantly to your verified bank account with
              zero platform withdrawal fees.
            </p>
          </div>

          {/* Quick Hero Actions */}
          <div className="flex flex-wrap items-center gap-3 sm:flex-nowrap">
            <Button
              onClick={() => setIsWithdrawModalOpen(true)}
              className="flex-1 cursor-pointer gap-2 rounded-2xl border-0 bg-emerald-500 px-5 py-6 font-extrabold text-white shadow-lg shadow-emerald-500/25 hover:bg-emerald-600 sm:flex-initial"
            >
              <CreditCard className="size-4" /> Withdraw Now
            </Button>
            <Link to="/withdrawals" className="flex-1 sm:flex-initial">
              <Button
                variant="outline"
                className="w-full cursor-pointer gap-2 rounded-2xl border-white/20 bg-white/10 px-5 py-6 font-bold text-white hover:bg-white/20"
              >
                <History className="size-4" /> Payout History
              </Button>
            </Link>
          </div>
        </div>
      </div>

      {/* 2. Secondary Stat Cards Grid */}
      <div className="grid grid-cols-1 gap-3 sm:grid-cols-2 sm:gap-4 lg:grid-cols-4">
        {/* Pending Earnings */}
        <Card className="flex flex-col justify-between rounded-3xl border-amber-500/20 bg-linear-to-br from-card to-amber-500/5 p-4 shadow-sm">
          <div className="flex items-center justify-between">
            <span className="text-[11px] font-bold tracking-wider text-muted-foreground uppercase">
              Pending Earnings
            </span>
            <div className="rounded-xl bg-amber-500/10 p-2 text-amber-500">
              <Clock className="size-4" />
            </div>
          </div>
          <div className="mt-3">
            <span className="font-heading text-xl font-extrabold text-amber-500 sm:text-2xl">
              {formatCurrency(WALLET_SUMMARY.pendingEarnings)}
            </span>
            <span className="mt-0.5 block text-[10px] text-muted-foreground">
              Under advertiser review
            </span>
          </div>
        </Card>

        {/* Total Earnings */}
        <Card className="flex flex-col justify-between rounded-3xl border-emerald-500/20 bg-linear-to-br from-card to-emerald-500/5 p-4 shadow-sm">
          <div className="flex items-center justify-between">
            <span className="text-[11px] font-bold tracking-wider text-muted-foreground uppercase">
              Total Earnings
            </span>
            <div className="rounded-xl bg-emerald-500/10 p-2 text-emerald-500">
              <TrendingUp className="size-4" />
            </div>
          </div>
          <div className="mt-3">
            <span className="font-heading text-xl font-extrabold text-emerald-500 sm:text-2xl">
              {formatCurrency(WALLET_SUMMARY.totalEarnings)}
            </span>
            <span className="mt-0.5 block text-[10px] text-muted-foreground">
              All-time task payouts
            </span>
          </div>
        </Card>

        {/* Total Bonuses */}
        <Card className="flex flex-col justify-between rounded-3xl border-purple-500/20 bg-linear-to-br from-card to-purple-500/5 p-4 shadow-sm">
          <div className="flex items-center justify-between">
            <span className="text-[11px] font-bold tracking-wider text-muted-foreground uppercase">
              Total Bonuses
            </span>
            <div className="rounded-xl bg-purple-500/10 p-2 text-purple-500">
              <Gift className="size-4" />
            </div>
          </div>
          <div className="mt-3">
            <span className="font-heading text-xl font-extrabold text-purple-500 sm:text-2xl">
              {formatCurrency(WALLET_SUMMARY.totalBonuses)}
            </span>
            <span className="mt-0.5 block text-[10px] text-muted-foreground">
              Streaks & referrals
            </span>
          </div>
        </Card>

        {/* Total Withdrawn */}
        <Card className="flex flex-col justify-between rounded-3xl border-sky-500/20 bg-linear-to-br from-card to-sky-500/5 p-4 shadow-sm">
          <div className="flex items-center justify-between">
            <span className="text-[11px] font-bold tracking-wider text-muted-foreground uppercase">
              Total Withdrawn
            </span>
            <div className="rounded-xl bg-sky-500/10 p-2 text-sky-500">
              <ArrowUpRight className="size-4" />
            </div>
          </div>
          <div className="mt-3">
            <span className="font-heading text-xl font-extrabold text-sky-500 sm:text-2xl">
              {formatCurrency(WALLET_SUMMARY.totalWithdrawn)}
            </span>
            <span className="mt-0.5 block text-[10px] text-muted-foreground">
              Successfully paid out
            </span>
          </div>
        </Card>
      </div>

      {/* 3. Transaction Toolbar & Filter Tabs */}
      <Card className="space-y-4 rounded-3xl border-border/50 p-4 shadow-sm sm:p-5">
        <div className="flex flex-col items-stretch justify-between gap-3 md:flex-row md:items-center">
          {/* Search Input */}
          <div className="relative flex-1">
            <Search className="pointer-events-none absolute top-1/2 left-3.5 size-4 -translate-y-1/2 text-muted-foreground" />
            <Input
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder="Search transactions by description or reference ID..."
              className="h-11 rounded-2xl border-border/60 bg-muted/40 pr-9 pl-10 text-xs focus:border-primary sm:text-sm"
            />
            {searchQuery && (
              <button
                onClick={() => setSearchQuery("")}
                className="absolute top-1/2 right-3 -translate-y-1/2 cursor-pointer rounded-full p-1 text-muted-foreground hover:bg-muted"
              >
                <X className="size-3.5" />
              </button>
            )}
          </div>

          {/* Desktop View Switcher */}
          <div className="hidden shrink-0 items-center rounded-2xl border border-border/50 bg-muted/50 p-1 sm:flex">
            <button
              onClick={() => setViewMode("grid")}
              className={cn(
                "flex cursor-pointer items-center gap-1.5 rounded-xl p-2 text-xs font-bold transition-all",
                viewMode === "grid"
                  ? "bg-background text-foreground shadow-sm"
                  : "text-muted-foreground hover:text-foreground"
              )}
              title="Cards View"
            >
              <LayoutGrid className="size-4" />
              <span className="hidden text-xs md:inline">Cards</span>
            </button>
            <button
              onClick={() => setViewMode("table")}
              className={cn(
                "flex cursor-pointer items-center gap-1.5 rounded-xl p-2 text-xs font-bold transition-all",
                viewMode === "table"
                  ? "bg-background text-foreground shadow-sm"
                  : "text-muted-foreground hover:text-foreground"
              )}
              title="Table View"
            >
              <List className="size-4" />
              <span className="hidden text-xs md:inline">Table</span>
            </button>
          </div>
        </div>

        {/* Type Filter Tabs */}
        <div className="flex scrollbar-none items-center gap-1.5 overflow-x-auto border-t border-border/40 pt-2 pb-1 sm:gap-2">
          {TYPE_TABS.map((tab) => {
            const count = getTabCount(tab)
            const isActive = activeTab === tab

            return (
              <button
                key={tab}
                onClick={() => setActiveTab(tab)}
                className={cn(
                  "relative flex cursor-pointer items-center gap-2 overflow-hidden rounded-2xl border-0 px-3.5 py-2 text-xs font-bold whitespace-nowrap transition-all",
                  isActive
                    ? "bg-primary font-extrabold text-primary-foreground shadow-md shadow-primary/20"
                    : "bg-muted/40 text-muted-foreground hover:bg-muted/70 hover:text-foreground"
                )}
              >
                <span>{tab === "All" ? "All Activity" : tab}</span>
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

      {/* 4. Transactions List (Grid Cards vs Table View) */}
      <AnimatePresence mode="wait">
        {filteredTransactions.length === 0 ? (
          <motion.div
            key="empty-transactions"
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -12 }}
            className="flex flex-col items-center justify-center space-y-4 rounded-3xl border border-dashed border-border/80 bg-card/40 px-4 py-16 text-center"
          >
            <div className="rounded-3xl border border-border/50 bg-muted/50 p-4 text-muted-foreground">
              <FileCheck2 className="size-10 stroke-1 text-primary" />
            </div>
            <div className="max-w-md space-y-1">
              <h3 className="font-heading text-lg font-bold text-foreground">
                No transactions found
              </h3>
              <p className="text-xs text-muted-foreground sm:text-sm">
                {searchQuery
                  ? "No transactions match your current search query."
                  : `There are no "${activeTab}" transactions logged in your wallet.`}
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
          /* Mobile & Desktop Cards View */
          <motion.div
            key="grid-transactions"
            variants={containerVariants}
            initial="hidden"
            animate="show"
            className="grid grid-cols-1 gap-4 md:grid-cols-2 lg:grid-cols-3"
          >
            {filteredTransactions.map((txn) => {
              const IconComponent = getTransactionIcon(txn.type)
              const isPositive = txn.amount > 0

              return (
                <motion.div key={txn.id} variants={itemVariants}>
                  <Card className="flex h-full flex-col justify-between rounded-3xl border-border/50 bg-card p-4 transition-all duration-300 hover:border-primary/40 hover:shadow-lg sm:p-5">
                    <div className="space-y-3">
                      {/* Top Row: Type Icon + Type Badge + Status */}
                      <div className="flex items-center justify-between gap-2">
                        <div className="flex items-center gap-2">
                          <div
                            className={cn(
                              "flex items-center justify-center rounded-2xl border p-2",
                              getTransactionTypeColor(txn.type, txn.amount)
                            )}
                          >
                            <IconComponent className="size-4" />
                          </div>
                          <span className="text-xs font-bold text-foreground">
                            {txn.type}
                          </span>
                        </div>

                        <span
                          className={cn(
                            "inline-flex items-center gap-1 rounded-full border px-2.5 py-0.5 text-[10px] font-bold",
                            txn.status === "Completed"
                              ? "border-emerald-500/20 bg-emerald-500/10 text-emerald-600 dark:text-emerald-400"
                              : "animate-pulse-subtle border-amber-500/20 bg-amber-500/10 text-amber-600 dark:text-amber-400"
                          )}
                        >
                          {txn.status === "Completed" ? (
                            <Check className="size-3" />
                          ) : (
                            <Clock className="size-3" />
                          )}
                          <span>{txn.status}</span>
                        </span>
                      </div>

                      {/* Description */}
                      <div>
                        <h4 className="line-clamp-2 text-sm font-bold text-foreground">
                          {txn.description}
                        </h4>
                        <span className="mt-0.5 block font-mono text-[10px] text-muted-foreground">
                          Ref: {txn.referenceId}
                        </span>
                      </div>
                    </div>

                    {/* Footer: Amount & Date */}
                    <div className="mt-4 flex items-center justify-between border-t border-border/40 pt-3">
                      <span className="text-[11px] font-medium text-muted-foreground">
                        {txn.date}
                      </span>
                      <span
                        className={cn(
                          "font-heading text-base font-extrabold sm:text-lg",
                          isPositive
                            ? "text-emerald-600 dark:text-emerald-400"
                            : "text-rose-500 dark:text-rose-400"
                        )}
                      >
                        {isPositive ? "+" : ""}
                        {formatCurrency(txn.amount)}
                      </span>
                    </div>
                  </Card>
                </motion.div>
              )
            })}
          </motion.div>
        ) : (
          /* Sleek Desktop Table View */
          <motion.div
            key="table-transactions"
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
                      <TableHead className="font-bold">Description</TableHead>
                      <TableHead className="font-bold">Type</TableHead>
                      <TableHead className="font-bold">Status</TableHead>
                      <TableHead className="font-bold">Date & Time</TableHead>
                      <TableHead className="text-right font-bold">
                        Amount
                      </TableHead>
                    </TableRow>
                  </TableHeader>
                  <TableBody>
                    {filteredTransactions.map((txn) => {
                      const isPositive = txn.amount > 0

                      return (
                        <TableRow
                          key={txn.id}
                          className="border-border/40 transition-colors hover:bg-muted/30"
                        >
                          <TableCell className="font-mono text-xs font-semibold text-muted-foreground">
                            <button
                              onClick={() => handleCopy(txn.referenceId)}
                              className="inline-flex cursor-pointer items-center gap-1 transition-colors hover:text-primary"
                            >
                              <span>{txn.referenceId}</span>
                              {copiedText === txn.referenceId ? (
                                <Check className="size-3 text-emerald-500" />
                              ) : (
                                <Copy className="size-3 opacity-60" />
                              )}
                            </button>
                          </TableCell>
                          <TableCell className="max-w-[280px] font-bold text-foreground">
                            {txn.description}
                          </TableCell>
                          <TableCell>
                            <span
                              className={cn(
                                "rounded-xl border px-2.5 py-0.5 text-xs font-bold",
                                getTransactionTypeColor(txn.type, txn.amount)
                              )}
                            >
                              {txn.type}
                            </span>
                          </TableCell>
                          <TableCell>
                            <span
                              className={cn(
                                "inline-flex items-center gap-1 text-xs font-semibold",
                                txn.status === "Completed"
                                  ? "text-emerald-500"
                                  : "text-amber-500"
                              )}
                            >
                              {txn.status}
                            </span>
                          </TableCell>
                          <TableCell className="text-xs text-muted-foreground">
                            {txn.date}
                          </TableCell>
                          <TableCell
                            className={cn(
                              "text-right font-heading text-sm font-extrabold sm:text-base",
                              isPositive
                                ? "text-emerald-600 dark:text-emerald-400"
                                : "text-rose-500 dark:text-rose-400"
                            )}
                          >
                            {isPositive ? "+" : ""}
                            {formatCurrency(txn.amount)}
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

      {/* 5. Quick Withdrawal Modal Preview */}
      <AnimatePresence>
        {isWithdrawModalOpen && (
          <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/60 p-4 backdrop-blur-sm">
            <motion.div
              initial={{ opacity: 0, scale: 0.95, y: 10 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.95, y: 10 }}
              className="relative w-full max-w-md space-y-5 rounded-3xl border border-border/60 bg-card p-6 shadow-2xl"
            >
              {/* Close Button */}
              <button
                onClick={() => setIsWithdrawModalOpen(false)}
                className="absolute top-4 right-4 cursor-pointer rounded-full p-2 text-muted-foreground transition-colors hover:bg-muted"
              >
                <X className="size-4" />
              </button>

              <div className="space-y-1">
                <div className="inline-flex items-center gap-1.5 rounded-full bg-emerald-500/10 px-2.5 py-0.5 text-xs font-bold text-emerald-500">
                  <Building2 className="size-3.5" /> Instant Withdrawal
                </div>
                <h3 className="font-heading text-xl font-extrabold text-foreground">
                  Withdraw Funds
                </h3>
                <p className="text-xs text-muted-foreground">
                  Transfer your earnings directly to your saved bank account.
                </p>
              </div>

              {/* Balance Card in Modal */}
              <div className="flex items-center justify-between rounded-2xl border border-border/50 bg-muted/40 p-3.5">
                <div>
                  <span className="block text-[10px] font-bold text-muted-foreground uppercase">
                    Available Balance
                  </span>
                  <span className="font-heading text-lg font-extrabold text-emerald-500">
                    {formatCurrency(WALLET_SUMMARY.balance)}
                  </span>
                </div>
                <span className="rounded-xl border border-border/50 bg-background px-2.5 py-1 text-xs font-semibold text-muted-foreground">
                  Fee: ₦0
                </span>
              </div>

              {/* Form Input */}
              <div className="space-y-4 text-xs">
                <div>
                  <label className="mb-1.5 block font-bold text-foreground">
                    Amount to Withdraw (₦)
                  </label>
                  <Input
                    type="number"
                    value={withdrawAmount}
                    onChange={(e) => setWithdrawAmount(e.target.value)}
                    placeholder="Enter amount (e.g. 50000)"
                    className="h-11 rounded-2xl border-border/60 bg-muted/30 text-sm font-semibold"
                  />
                  <div className="mt-2 flex items-center gap-2">
                    {[10000, 50000, 100000, WALLET_SUMMARY.balance].map(
                      (amt) => (
                        <button
                          key={amt}
                          onClick={() => setWithdrawAmount(amt.toString())}
                          className="cursor-pointer rounded-xl bg-muted/60 px-2.5 py-1 text-[11px] font-bold text-muted-foreground transition-colors hover:bg-primary/10 hover:text-primary"
                        >
                          {amt === WALLET_SUMMARY.balance
                            ? "Max"
                            : `₦${amt.toLocaleString()}`}
                        </button>
                      )
                    )}
                  </div>
                </div>

                <div>
                  <label className="mb-1.5 block font-bold text-foreground">
                    Payout Bank Account
                  </label>
                  <div className="flex items-center justify-between rounded-2xl border border-border/50 bg-muted/30 p-3">
                    <div className="flex items-center gap-2.5">
                      <div className="rounded-xl bg-primary/10 p-2 text-primary">
                        <Building2 className="size-4" />
                      </div>
                      <div>
                        <span className="block font-bold text-foreground">
                          GTBank ****1234
                        </span>
                        <span className="text-[10px] text-muted-foreground">
                          Verified • Task Farm Payout
                        </span>
                      </div>
                    </div>
                    <Badge variant="outline" className="text-[10px] font-bold">
                      Primary
                    </Badge>
                  </div>
                </div>
              </div>

              {/* Actions */}
              <div className="flex items-center justify-end gap-3 border-t border-border/40 pt-2">
                <Button
                  variant="outline"
                  onClick={() => setIsWithdrawModalOpen(false)}
                  className="rounded-2xl text-xs font-bold"
                >
                  Cancel
                </Button>
                <Link to="/withdrawals">
                  <Button className="gap-1.5 rounded-2xl border-0 bg-emerald-500 text-xs font-bold text-white shadow-md shadow-emerald-500/20 hover:bg-emerald-600">
                    <Check className="size-4" /> Confirm & Payout
                  </Button>
                </Link>
              </div>
            </motion.div>
          </div>
        )}
      </AnimatePresence>
    </div>
  )
}
