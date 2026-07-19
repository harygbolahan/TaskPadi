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
import { TRANSACTIONS, WALLET_SUMMARY, type TransactionType } from "@/data/Wallet"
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
  const [activeTab, setActiveTab] = React.useState<"All" | TransactionType>("All")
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
    if (amount < 0) return "bg-rose-500/10 text-rose-600 dark:text-rose-400 border-rose-500/20"
    if (type === "Bonus") return "bg-purple-500/10 text-purple-600 dark:text-purple-400 border-purple-500/20"
    if (type === "Referral") return "bg-sky-500/10 text-sky-600 dark:text-sky-400 border-sky-500/20"
    return "bg-emerald-500/10 text-emerald-600 dark:text-emerald-400 border-emerald-500/20"
  }

  return (
    <div className="min-h-screen pb-16 pt-2 space-y-6 sm:space-y-8 px-4 sm:px-6 max-w-7xl mx-auto">
      {/* Page Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-primary/10 border border-primary/20 text-xs font-bold text-primary mb-2">
            <Wallet className="size-3.5" /> Financial Center
          </div>
          <h1 className="text-2xl sm:text-3xl font-extrabold font-heading text-foreground tracking-tight">
            Wallet & Earnings
          </h1>
          <p className="text-xs sm:text-sm text-muted-foreground mt-1">
            Manage your wallet balance, payout methods, bonus rewards, and withdrawal history.
          </p>
        </div>

        <div className="flex items-center gap-3">
          <Button
            onClick={() => setIsWithdrawModalOpen(true)}
            className="w-full sm:w-auto font-bold rounded-2xl shadow-lg shadow-primary/20 gap-2 cursor-pointer"
          >
            <ArrowUpRight className="size-4 stroke-[2.5]" /> Withdraw Funds
          </Button>
        </div>
      </div>

      {/* 1. Hero Balance Card */}
      <div className="relative overflow-hidden rounded-3xl bg-gradient-to-br from-slate-950 via-neutral-900 to-emerald-950 border border-emerald-500/20 shadow-xl p-6 sm:p-8 text-white">
        {/* Background Ambient Glow */}
        <div className="absolute -right-12 -bottom-12 size-64 rounded-full bg-emerald-500/10 blur-3xl pointer-events-none" />
        <div className="absolute -left-12 -top-12 size-64 rounded-full bg-primary/10 blur-3xl pointer-events-none" />

        <div className="relative z-10 flex flex-col md:flex-row md:items-center justify-between gap-6">
          <div className="space-y-3">
            <div className="flex items-center gap-2">
              <span className="text-xs font-bold uppercase tracking-wider text-emerald-400">
                Available Wallet Balance
              </span>
              <button
                onClick={() => handleCopy(WALLET_SUMMARY.accountNumber)}
                className="inline-flex items-center gap-1 px-2.5 py-0.5 rounded-full bg-white/10 hover:bg-white/20 text-[11px] font-medium text-emerald-300 transition-colors cursor-pointer"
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
              <span className="text-3xl sm:text-4xl md:text-5xl font-extrabold font-heading text-white tracking-tight">
                {formatCurrency(WALLET_SUMMARY.balance)}
              </span>
              <span className="text-xs font-semibold text-emerald-400 bg-emerald-500/20 px-2.5 py-1 rounded-xl">
                Ready for payout
              </span>
            </div>

            <p className="text-xs text-slate-300/80 max-w-md">
              Payouts are processed instantly to your verified bank account with zero platform withdrawal fees.
            </p>
          </div>

          {/* Quick Hero Actions */}
          <div className="flex flex-wrap sm:flex-nowrap items-center gap-3">
            <Button
              onClick={() => setIsWithdrawModalOpen(true)}
              className="flex-1 sm:flex-initial bg-emerald-500 hover:bg-emerald-600 text-white font-extrabold rounded-2xl px-5 py-6 shadow-lg shadow-emerald-500/25 gap-2 border-0 cursor-pointer"
            >
              <CreditCard className="size-4" /> Withdraw Now
            </Button>
            <Link to="/withdrawals" className="flex-1 sm:flex-initial">
              <Button
                variant="outline"
                className="w-full bg-white/10 hover:bg-white/20 text-white border-white/20 font-bold rounded-2xl px-5 py-6 gap-2 cursor-pointer"
              >
                <History className="size-4" /> Payout History
              </Button>
            </Link>
          </div>
        </div>
      </div>

      {/* 2. Secondary Stat Cards Grid */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3 sm:gap-4">
        {/* Pending Earnings */}
        <Card className="p-4 rounded-3xl bg-gradient-to-br from-card to-amber-500/5 border-amber-500/20 shadow-sm flex flex-col justify-between">
          <div className="flex items-center justify-between">
            <span className="text-[11px] font-bold text-muted-foreground uppercase tracking-wider">
              Pending Earnings
            </span>
            <div className="p-2 rounded-xl bg-amber-500/10 text-amber-500">
              <Clock className="size-4" />
            </div>
          </div>
          <div className="mt-3">
            <span className="text-xl sm:text-2xl font-extrabold font-heading text-amber-500">
              {formatCurrency(WALLET_SUMMARY.pendingEarnings)}
            </span>
            <span className="text-[10px] text-muted-foreground block mt-0.5">
              Under advertiser review
            </span>
          </div>
        </Card>

        {/* Total Earnings */}
        <Card className="p-4 rounded-3xl bg-gradient-to-br from-card to-emerald-500/5 border-emerald-500/20 shadow-sm flex flex-col justify-between">
          <div className="flex items-center justify-between">
            <span className="text-[11px] font-bold text-muted-foreground uppercase tracking-wider">
              Total Earnings
            </span>
            <div className="p-2 rounded-xl bg-emerald-500/10 text-emerald-500">
              <TrendingUp className="size-4" />
            </div>
          </div>
          <div className="mt-3">
            <span className="text-xl sm:text-2xl font-extrabold font-heading text-emerald-500">
              {formatCurrency(WALLET_SUMMARY.totalEarnings)}
            </span>
            <span className="text-[10px] text-muted-foreground block mt-0.5">
              All-time task payouts
            </span>
          </div>
        </Card>

        {/* Total Bonuses */}
        <Card className="p-4 rounded-3xl bg-gradient-to-br from-card to-purple-500/5 border-purple-500/20 shadow-sm flex flex-col justify-between">
          <div className="flex items-center justify-between">
            <span className="text-[11px] font-bold text-muted-foreground uppercase tracking-wider">
              Total Bonuses
            </span>
            <div className="p-2 rounded-xl bg-purple-500/10 text-purple-500">
              <Gift className="size-4" />
            </div>
          </div>
          <div className="mt-3">
            <span className="text-xl sm:text-2xl font-extrabold font-heading text-purple-500">
              {formatCurrency(WALLET_SUMMARY.totalBonuses)}
            </span>
            <span className="text-[10px] text-muted-foreground block mt-0.5">
              Streaks & referrals
            </span>
          </div>
        </Card>

        {/* Total Withdrawn */}
        <Card className="p-4 rounded-3xl bg-gradient-to-br from-card to-sky-500/5 border-sky-500/20 shadow-sm flex flex-col justify-between">
          <div className="flex items-center justify-between">
            <span className="text-[11px] font-bold text-muted-foreground uppercase tracking-wider">
              Total Withdrawn
            </span>
            <div className="p-2 rounded-xl bg-sky-500/10 text-sky-500">
              <ArrowUpRight className="size-4" />
            </div>
          </div>
          <div className="mt-3">
            <span className="text-xl sm:text-2xl font-extrabold font-heading text-sky-500">
              {formatCurrency(WALLET_SUMMARY.totalWithdrawn)}
            </span>
            <span className="text-[10px] text-muted-foreground block mt-0.5">
              Successfully paid out
            </span>
          </div>
        </Card>
      </div>

      {/* 3. Transaction Toolbar & Filter Tabs */}
      <Card className="p-4 sm:p-5 rounded-3xl border-border/50 shadow-sm space-y-4">
        <div className="flex flex-col md:flex-row items-stretch md:items-center justify-between gap-3">
          {/* Search Input */}
          <div className="relative flex-1">
            <Search className="absolute left-3.5 top-1/2 -translate-y-1/2 size-4 text-muted-foreground pointer-events-none" />
            <Input
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder="Search transactions by description or reference ID..."
              className="pl-10 pr-9 h-11 rounded-2xl text-xs sm:text-sm bg-muted/40 border-border/60 focus:border-primary"
            />
            {searchQuery && (
              <button
                onClick={() => setSearchQuery("")}
                className="absolute right-3 top-1/2 -translate-y-1/2 p-1 rounded-full hover:bg-muted text-muted-foreground cursor-pointer"
              >
                <X className="size-3.5" />
              </button>
            )}
          </div>

          {/* Desktop View Switcher */}
          <div className="hidden sm:flex items-center p-1 rounded-2xl bg-muted/50 border border-border/50 shrink-0">
            <button
              onClick={() => setViewMode("grid")}
              className={cn(
                "p-2 rounded-xl text-xs font-bold transition-all cursor-pointer flex items-center gap-1.5",
                viewMode === "grid"
                  ? "bg-background text-foreground shadow-sm"
                  : "text-muted-foreground hover:text-foreground"
              )}
              title="Cards View"
            >
              <LayoutGrid className="size-4" />
              <span className="hidden md:inline text-xs">Cards</span>
            </button>
            <button
              onClick={() => setViewMode("table")}
              className={cn(
                "p-2 rounded-xl text-xs font-bold transition-all cursor-pointer flex items-center gap-1.5",
                viewMode === "table"
                  ? "bg-background text-foreground shadow-sm"
                  : "text-muted-foreground hover:text-foreground"
              )}
              title="Table View"
            >
              <List className="size-4" />
              <span className="hidden md:inline text-xs">Table</span>
            </button>
          </div>
        </div>

        {/* Type Filter Tabs */}
        <div className="flex items-center gap-1.5 sm:gap-2 overflow-x-auto scrollbar-none pt-2 pb-1 border-t border-border/40">
          {TYPE_TABS.map((tab) => {
            const count = getTabCount(tab)
            const isActive = activeTab === tab

            return (
              <button
                key={tab}
                onClick={() => setActiveTab(tab)}
                className={cn(
                  "relative px-3.5 py-2 rounded-2xl text-xs font-bold whitespace-nowrap transition-all cursor-pointer flex items-center gap-2 border-0 overflow-hidden",
                  isActive
                    ? "bg-primary text-primary-foreground shadow-md shadow-primary/20 font-extrabold"
                    : "bg-muted/40 text-muted-foreground hover:text-foreground hover:bg-muted/70"
                )}
              >
                <span>{tab === "All" ? "All Activity" : tab}</span>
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

      {/* 4. Transactions List (Grid Cards vs Table View) */}
      <AnimatePresence mode="wait">
        {filteredTransactions.length === 0 ? (
          <motion.div
            key="empty-transactions"
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -12 }}
            className="py-16 px-4 text-center rounded-3xl border border-dashed border-border/80 bg-card/40 flex flex-col items-center justify-center space-y-4"
          >
            <div className="p-4 rounded-3xl bg-muted/50 text-muted-foreground border border-border/50">
              <FileCheck2 className="size-10 stroke-1 text-primary" />
            </div>
            <div className="max-w-md space-y-1">
              <h3 className="text-lg font-bold font-heading text-foreground">
                No transactions found
              </h3>
              <p className="text-xs sm:text-sm text-muted-foreground">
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
                className="rounded-2xl text-xs font-bold gap-1.5"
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
            className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4"
          >
            {filteredTransactions.map((txn) => {
              const IconComponent = getTransactionIcon(txn.type)
              const isPositive = txn.amount > 0

              return (
                <motion.div key={txn.id} variants={itemVariants}>
                  <Card className="p-4 sm:p-5 rounded-3xl border-border/50 hover:border-primary/40 hover:shadow-lg transition-all duration-300 flex flex-col justify-between h-full bg-card">
                    <div className="space-y-3">
                      {/* Top Row: Type Icon + Type Badge + Status */}
                      <div className="flex items-center justify-between gap-2">
                        <div className="flex items-center gap-2">
                          <div
                            className={cn(
                              "p-2 rounded-2xl border flex items-center justify-center",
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
                            "inline-flex items-center gap-1 px-2.5 py-0.5 rounded-full text-[10px] font-bold border",
                            txn.status === "Completed"
                              ? "bg-emerald-500/10 text-emerald-600 dark:text-emerald-400 border-emerald-500/20"
                              : "bg-amber-500/10 text-amber-600 dark:text-amber-400 border-amber-500/20 animate-pulse-subtle"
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
                        <h4 className="font-bold text-sm text-foreground line-clamp-2">
                          {txn.description}
                        </h4>
                        <span className="text-[10px] text-muted-foreground font-mono mt-0.5 block">
                          Ref: {txn.referenceId}
                        </span>
                      </div>
                    </div>

                    {/* Footer: Amount & Date */}
                    <div className="mt-4 pt-3 border-t border-border/40 flex items-center justify-between">
                      <span className="text-[11px] text-muted-foreground font-medium">
                        {txn.date}
                      </span>
                      <span
                        className={cn(
                          "font-heading font-extrabold text-base sm:text-lg",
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
            <Card className="rounded-3xl border-border/50 overflow-hidden shadow-sm">
              <div className="overflow-x-auto">
                <Table>
                  <TableHeader>
                    <TableRow className="bg-muted/40 border-border/50">
                      <TableHead className="font-bold">Reference ID</TableHead>
                      <TableHead className="font-bold">Description</TableHead>
                      <TableHead className="font-bold">Type</TableHead>
                      <TableHead className="font-bold">Status</TableHead>
                      <TableHead className="font-bold">Date & Time</TableHead>
                      <TableHead className="text-right font-bold">Amount</TableHead>
                    </TableRow>
                  </TableHeader>
                  <TableBody>
                    {filteredTransactions.map((txn) => {
                      const isPositive = txn.amount > 0

                      return (
                        <TableRow
                          key={txn.id}
                          className="hover:bg-muted/30 border-border/40 transition-colors"
                        >
                          <TableCell className="font-mono text-xs font-semibold text-muted-foreground">
                            <button
                              onClick={() => handleCopy(txn.referenceId)}
                              className="inline-flex items-center gap-1 hover:text-primary transition-colors cursor-pointer"
                            >
                              <span>{txn.referenceId}</span>
                              {copiedText === txn.referenceId ? (
                                <Check className="size-3 text-emerald-500" />
                              ) : (
                                <Copy className="size-3 opacity-60" />
                              )}
                            </button>
                          </TableCell>
                          <TableCell className="font-bold text-foreground max-w-[280px]">
                            {txn.description}
                          </TableCell>
                          <TableCell>
                            <span
                              className={cn(
                                "px-2.5 py-0.5 rounded-xl text-xs font-bold border",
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
                              "text-right font-heading font-extrabold text-sm sm:text-base",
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
          <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/60 backdrop-blur-sm">
            <motion.div
              initial={{ opacity: 0, scale: 0.95, y: 10 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.95, y: 10 }}
              className="bg-card border border-border/60 rounded-3xl p-6 max-w-md w-full shadow-2xl space-y-5 relative"
            >
              {/* Close Button */}
              <button
                onClick={() => setIsWithdrawModalOpen(false)}
                className="absolute right-4 top-4 p-2 rounded-full hover:bg-muted text-muted-foreground transition-colors cursor-pointer"
              >
                <X className="size-4" />
              </button>

              <div className="space-y-1">
                <div className="inline-flex items-center gap-1.5 px-2.5 py-0.5 rounded-full bg-emerald-500/10 text-emerald-500 text-xs font-bold">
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
              <div className="p-3.5 rounded-2xl bg-muted/40 border border-border/50 flex items-center justify-between">
                <div>
                  <span className="text-[10px] text-muted-foreground font-bold uppercase block">
                    Available Balance
                  </span>
                  <span className="text-lg font-extrabold font-heading text-emerald-500">
                    {formatCurrency(WALLET_SUMMARY.balance)}
                  </span>
                </div>
                <span className="text-xs text-muted-foreground font-semibold bg-background px-2.5 py-1 rounded-xl border border-border/50">
                  Fee: ₦0
                </span>
              </div>

              {/* Form Input */}
              <div className="space-y-4 text-xs">
                <div>
                  <label className="font-bold text-foreground block mb-1.5">
                    Amount to Withdraw (₦)
                  </label>
                  <Input
                    type="number"
                    value={withdrawAmount}
                    onChange={(e) => setWithdrawAmount(e.target.value)}
                    placeholder="Enter amount (e.g. 50000)"
                    className="h-11 rounded-2xl text-sm font-semibold bg-muted/30 border-border/60"
                  />
                  <div className="flex items-center gap-2 mt-2">
                    {[10000, 50000, 100000, WALLET_SUMMARY.balance].map((amt) => (
                      <button
                        key={amt}
                        onClick={() => setWithdrawAmount(amt.toString())}
                        className="px-2.5 py-1 rounded-xl bg-muted/60 hover:bg-primary/10 hover:text-primary text-[11px] font-bold text-muted-foreground transition-colors cursor-pointer"
                      >
                        {amt === WALLET_SUMMARY.balance ? "Max" : `₦${amt.toLocaleString()}`}
                      </button>
                    ))}
                  </div>
                </div>

                <div>
                  <label className="font-bold text-foreground block mb-1.5">
                    Payout Bank Account
                  </label>
                  <div className="p-3 rounded-2xl bg-muted/30 border border-border/50 flex items-center justify-between">
                    <div className="flex items-center gap-2.5">
                      <div className="p-2 rounded-xl bg-primary/10 text-primary">
                        <Building2 className="size-4" />
                      </div>
                      <div>
                        <span className="font-bold text-foreground block">GTBank ****1234</span>
                        <span className="text-[10px] text-muted-foreground">Verified • Task Farm Payout</span>
                      </div>
                    </div>
                    <Badge variant="outline" className="text-[10px] font-bold">Primary</Badge>
                  </div>
                </div>
              </div>

              {/* Actions */}
              <div className="pt-2 flex items-center justify-end gap-3 border-t border-border/40">
                <Button
                  variant="outline"
                  onClick={() => setIsWithdrawModalOpen(false)}
                  className="rounded-2xl text-xs font-bold"
                >
                  Cancel
                </Button>
                <Link to="/withdrawals">
                  <Button className="rounded-2xl text-xs font-bold gap-1.5 shadow-md shadow-emerald-500/20 bg-emerald-500 hover:bg-emerald-600 text-white border-0">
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
