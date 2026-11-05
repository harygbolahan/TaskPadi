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
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/Table"
import { walletApi, type LedgerEntry, type LedgerTransactionType } from "@/lib/api/wallet"
import type { WalletSummary } from "@/lib/api/auth"
import { formatCurrency } from "@/lib/currency"
import { toast } from "@/lib/ToastManager"
import { cn } from "@/lib/utils"

type TxnGroup = "Earning" | "Bonus" | "Withdrawal" | "Referral"

const TYPE_TABS: Array<"All" | TxnGroup> = ["All", "Earning", "Bonus", "Withdrawal", "Referral"]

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

function groupForType(type: LedgerTransactionType): TxnGroup {
  switch (type) {
    case "REFERRAL_BONUS":
      return "Referral"
    case "ACHIEVEMENT_BONUS":
      return "Bonus"
    case "WITHDRAWAL_HOLD":
    case "WITHDRAWAL_SETTLE":
    case "WITHDRAWAL_REVERSAL":
      return "Withdrawal"
    default:
      return "Earning"
  }
}

function shortRef(uuid: string): string {
  return `TXN-${uuid.slice(0, 8).toUpperCase()}`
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

export function WalletPage() {
  const [wallet, setWallet] = React.useState<WalletSummary | null>(null)
  const [transactions, setTransactions] = React.useState<LedgerEntry[]>([])
  const [nextCursor, setNextCursor] = React.useState<string | null>(null)
  const [isLoading, setIsLoading] = React.useState(true)
  const [isLoadingMore, setIsLoadingMore] = React.useState(false)

  const [activeTab, setActiveTab] = React.useState<"All" | TxnGroup>("All")
  const [searchQuery, setSearchQuery] = React.useState("")
  const [viewMode, setViewMode] = React.useState<"grid" | "table">("grid")
  const [copiedText, setCopiedText] = React.useState<string | null>(null)

  React.useEffect(() => {
    walletApi.getWallet().then(setWallet).catch(() => toast.error("Couldn't load your wallet balance."))
  }, [])

  React.useEffect(() => {
    walletApi
      .getTransactions({ limit: 20 })
      .then((page) => {
        setTransactions(page.data)
        setNextCursor(page.nextCursor)
      })
      .catch(() => toast.error("Couldn't load your transactions. Please refresh."))
      .finally(() => setIsLoading(false))
  }, [])

  const loadMore = () => {
    if (!nextCursor || isLoadingMore) return
    setIsLoadingMore(true)
    walletApi
      .getTransactions({ limit: 20, cursor: nextCursor })
      .then((page) => {
        setTransactions((prev) => [...prev, ...page.data])
        setNextCursor(page.nextCursor)
      })
      .catch(() => toast.error("Couldn't load more transactions."))
      .finally(() => setIsLoadingMore(false))
  }

  // Filter Transactions
  const filteredTransactions = React.useMemo(() => {
    return transactions.filter((txn) => {
      const group = groupForType(txn.type)
      if (activeTab !== "All" && group !== activeTab) {
        return false
      }
      if (
        searchQuery &&
        !txn.description.toLowerCase().includes(searchQuery.toLowerCase()) &&
        !txn.transaction_uuid.toLowerCase().includes(searchQuery.toLowerCase())
      ) {
        return false
      }
      return true
    })
  }, [transactions, activeTab, searchQuery])

  // Count per transaction type tab
  const getTabCount = (tab: "All" | TxnGroup) => {
    if (tab === "All") return transactions.length
    return transactions.filter((t) => groupForType(t.type) === tab).length
  }

  const handleCopy = (text: string) => {
    navigator.clipboard.writeText(text)
    setCopiedText(text)
    setTimeout(() => setCopiedText(null), 2000)
  }

  const getTransactionIcon = (group: TxnGroup) => {
    if (group === "Withdrawal") return ArrowUpRight
    if (group === "Bonus") return Gift
    if (group === "Referral") return Users
    return ArrowDownLeft
  }

  const getTransactionTypeColor = (group: TxnGroup, amountKobo: number) => {
    if (amountKobo < 0)
      return "bg-rose-500/10 text-rose-600 dark:text-rose-400 border-rose-500/20"
    if (group === "Bonus")
      return "bg-purple-500/10 text-purple-600 dark:text-purple-400 border-purple-500/20"
    if (group === "Referral")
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
          <Link to="/withdrawals" className="w-full sm:w-auto">
            <Button className="w-full cursor-pointer gap-2 rounded-2xl font-bold shadow-lg shadow-primary/20 sm:w-auto">
              <ArrowUpRight className="size-4 stroke-[2.5]" /> Withdraw Funds
            </Button>
          </Link>
        </div>
      </div>

      {/* 1. Hero Balance Card */}
      <div className="relative overflow-hidden rounded-3xl border border-emerald-500/20 bg-linear-to-br from-slate-950 via-neutral-900 to-emerald-950 p-6 text-white shadow-xl sm:p-8">
        {/* Background Ambient Glow */}
        <div className="pointer-events-none absolute -right-12 -bottom-12 size-64 rounded-full bg-emerald-500/10 blur-3xl" />
        <div className="pointer-events-none absolute -top-12 -left-12 size-64 rounded-full bg-primary/10 blur-3xl" />

        <div className="relative z-10 flex flex-col justify-between gap-6 md:flex-row md:items-center">
          <div className="space-y-3">
            <span className="text-xs font-bold tracking-wider text-emerald-400 uppercase">
              Available Wallet Balance
            </span>

            <div className="flex items-baseline gap-2">
              <span className="font-heading text-3xl font-extrabold tracking-tight text-white sm:text-4xl md:text-5xl">
                {wallet?.available.formatted ?? "—"}
              </span>
              <span className="rounded-xl bg-emerald-500/20 px-2.5 py-1 text-xs font-semibold text-emerald-400">
                Ready for payout
              </span>
            </div>

            <p className="max-w-md text-xs text-slate-300/80">
              Payouts are sent to your verified bank account — real fees and
              minimums are shown live on the withdrawal page.
            </p>
          </div>

          {/* Quick Hero Actions */}
          <div className="flex flex-wrap items-center gap-3 sm:flex-nowrap">
            <Link to="/withdrawals" className="flex-1 sm:flex-initial">
              <Button className="w-full cursor-pointer gap-2 rounded-2xl border-0 bg-emerald-500 px-5 py-6 font-extrabold text-primary-foreground shadow-lg shadow-emerald-500/25 hover:bg-emerald-600">
                <ArrowUpRight className="size-4" /> Withdraw Now
              </Button>
            </Link>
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
              {wallet?.pending.formatted ?? "—"}
            </span>
            <span className="mt-0.5 block text-[10px] text-muted-foreground">
              Approved — being added to Available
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
              {wallet?.lifetime_earned.formatted ?? "—"}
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
              {wallet?.bonus.formatted ?? "—"}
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
              {wallet?.lifetime_withdrawn.formatted ?? "—"}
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
              placeholder="Search transactions by description or reference..."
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
        <div className="flex flex-wrap items-center gap-2 border-t border-border/40 pt-3 pb-1 sm:gap-3">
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
      {isLoading ? (
        <div className="flex items-center justify-center rounded-3xl border border-dashed border-border/80 bg-card/40 px-4 py-16 text-center">
          <span className="text-xs font-semibold text-muted-foreground">Loading your transactions…</span>
        </div>
      ) : (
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
                const group = groupForType(txn.type)
                const IconComponent = getTransactionIcon(group)
                const isPositive = txn.amount_kobo > 0
                const isPending = txn.bucket === "WORKER_PENDING"

                return (
                  <motion.div key={txn.transaction_uuid} variants={itemVariants}>
                    <Card className="flex h-full flex-col justify-between rounded-3xl border-border/50 bg-card p-4 transition-all duration-300 hover:border-primary/40 hover:shadow-lg sm:p-5">
                      <div className="space-y-3">
                        {/* Top Row: Type Icon + Type Badge + Status */}
                        <div className="flex items-center justify-between gap-2">
                          <div className="flex items-center gap-2">
                            <div
                              className={cn(
                                "flex items-center justify-center rounded-2xl border p-2",
                                getTransactionTypeColor(group, txn.amount_kobo)
                              )}
                            >
                              <IconComponent className="size-4" />
                            </div>
                            <span className="text-xs font-bold text-foreground">{group}</span>
                          </div>

                          <span
                            className={cn(
                              "inline-flex items-center gap-1 rounded-full border px-2.5 py-0.5 text-[10px] font-bold",
                              !isPending
                                ? "border-emerald-500/20 bg-emerald-500/10 text-emerald-600 dark:text-emerald-400"
                                : "animate-pulse-subtle border-amber-500/20 bg-amber-500/10 text-amber-600 dark:text-amber-400"
                            )}
                          >
                            {!isPending ? <Check className="size-3" /> : <Clock className="size-3" />}
                            <span>{isPending ? "Pending" : "Completed"}</span>
                          </span>
                        </div>

                        {/* Description */}
                        <div>
                          <h4 className="line-clamp-2 text-sm font-bold text-foreground">
                            {txn.description}
                          </h4>
                          <span className="mt-0.5 block font-mono text-[10px] text-muted-foreground">
                            Ref: {shortRef(txn.transaction_uuid)}
                          </span>
                        </div>
                      </div>

                      {/* Footer: Amount & Date */}
                      <div className="mt-4 flex items-center justify-between border-t border-border/40 pt-3">
                        <span className="text-[11px] font-medium text-muted-foreground">
                          {formatDate(txn.created_at)}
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
                          {formatCurrency(txn.amount_kobo / 100)}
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
                        <TableHead className="font-bold">Reference</TableHead>
                        <TableHead className="font-bold">Description</TableHead>
                        <TableHead className="font-bold">Type</TableHead>
                        <TableHead className="font-bold">Status</TableHead>
                        <TableHead className="font-bold">Date & Time</TableHead>
                        <TableHead className="text-right font-bold">Amount</TableHead>
                      </TableRow>
                    </TableHeader>
                    <TableBody>
                      {filteredTransactions.map((txn) => {
                        const group = groupForType(txn.type)
                        const isPositive = txn.amount_kobo > 0
                        const isPending = txn.bucket === "WORKER_PENDING"

                        return (
                          <TableRow
                            key={txn.transaction_uuid}
                            className="border-border/40 transition-colors hover:bg-muted/30"
                          >
                            <TableCell className="font-mono text-xs font-semibold text-muted-foreground">
                              <button
                                onClick={() => handleCopy(shortRef(txn.transaction_uuid))}
                                className="inline-flex cursor-pointer items-center gap-1 transition-colors hover:text-primary"
                              >
                                <span>{shortRef(txn.transaction_uuid)}</span>
                                {copiedText === shortRef(txn.transaction_uuid) ? (
                                  <Check className="size-3 text-emerald-500" />
                                ) : (
                                  <Copy className="size-3 opacity-60" />
                                )}
                              </button>
                            </TableCell>
                            <TableCell className="max-w-70 font-bold text-foreground">
                              {txn.description}
                            </TableCell>
                            <TableCell>
                              <span
                                className={cn(
                                  "rounded-xl border px-2.5 py-0.5 text-xs font-bold",
                                  getTransactionTypeColor(group, txn.amount_kobo)
                                )}
                              >
                                {group}
                              </span>
                            </TableCell>
                            <TableCell>
                              <span
                                className={cn(
                                  "inline-flex items-center gap-1 text-xs font-semibold",
                                  !isPending ? "text-emerald-500" : "text-amber-500"
                                )}
                              >
                                {isPending ? "Pending" : "Completed"}
                              </span>
                            </TableCell>
                            <TableCell className="text-xs text-muted-foreground">
                              {formatDate(txn.created_at)}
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
                              {formatCurrency(txn.amount_kobo / 100)}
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

      {nextCursor && !isLoading && filteredTransactions.length > 0 && (
        <div className="flex justify-center">
          <Button
            onClick={loadMore}
            disabled={isLoadingMore}
            variant="outline"
            className="gap-1.5 rounded-2xl text-xs font-bold"
          >
            {isLoadingMore ? "Loading…" : "Load more"}
          </Button>
        </div>
      )}
    </div>
  )
}
