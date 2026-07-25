import * as React from "react"
import {
  Copy,
  Users,
  UserCheck,
  Coins,
  Percent,
  Sparkles,
  Check,
  MessageSquare,
  Send,
  Mail,
  Search,
  X,
  LayoutGrid,
  List,
  RefreshCw,
  FileCheck2,
} from "lucide-react"
import { motion, AnimatePresence, type Variants } from "framer-motion"

import { Badge } from "@/components/ui/Badge"
import { Button } from "@/components/ui/Button"
import { Card } from "@/components/ui/Card"
import { Input } from "@/components/ui/Input"
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/Table"
import { rewardsApi, type ReferralCommissionConfig, type ReferralEntry, type ReferralEntryStatus, type ReferralStats } from "@/lib/api/rewards"
import { formatCurrency } from "@/lib/currency"
import { toast } from "@/lib/ToastManager"
import { ApiError } from "@/lib/apiClient"
import { cn } from "@/lib/utils"

function TwitterIcon({ className }: { className?: string }) {
  return (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className={className}>
      <path d="M4 4l11.733 16h4.267l-11.733 -16z" />
      <path d="M4 20l6.768 -6.768m2.46 -2.46l6.772 -6.772" />
    </svg>
  )
}

const STATUS_TABS: Array<"All" | ReferralEntryStatus> = ["All", "PENDING", "QUALIFIED", "REWARDED"]

const STATUS_LABEL: Record<ReferralEntryStatus, string> = {
  PENDING: "Pending",
  QUALIFIED: "Qualified",
  REWARDED: "Rewarded",
  VOID: "Void",
}

const AVATAR_COLORS = ["bg-emerald-500", "bg-amber-500", "bg-purple-500", "bg-sky-500", "bg-rose-500", "bg-slate-500"]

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

function avatarColorFor(uuid: string): string {
  let hash = 0
  for (let i = 0; i < uuid.length; i++) hash = (hash * 31 + uuid.charCodeAt(i)) >>> 0
  return AVATAR_COLORS[hash % AVATAR_COLORS.length]
}

function initialsFor(username: string | null): string {
  if (!username) return "?"
  return username.slice(0, 2).toUpperCase()
}

function formatDate(iso: string | null): string {
  if (!iso) return "—"
  return new Intl.DateTimeFormat("en-GB", { day: "2-digit", month: "short", year: "numeric" }).format(new Date(iso))
}

function describeCommission(config: ReferralCommissionConfig): { headline: string; sub: string; pill: string } {
  const isPercent = config.rate_type === "percent"
  const headline = isPercent ? `${(config.value / 100).toFixed(2)}%` : formatCurrency(config.value / 100)
  const sub = config.schedule === "recurring"
    ? isPercent
      ? "of every task reward earned"
      : "every time they complete a task"
    : "paid once when qualified"
  const pill = config.schedule === "recurring" ? "Recurring Commission" : "One-Time Bonus"
  return { headline, sub, pill }
}

function errorMessage(error: unknown): string {
  if (error instanceof ApiError) return error.message
  return "Something went wrong. Please try again."
}

export function ReferralsPage() {
  const [data, setData] = React.useState<ReferralStats | null>(null)
  const [isLoading, setIsLoading] = React.useState(true)
  const [activeTab, setActiveTab] = React.useState<"All" | ReferralEntryStatus>("All")
  const [searchQuery, setSearchQuery] = React.useState("")
  const [viewMode, setViewMode] = React.useState<"grid" | "table">("grid")
  const [copiedLink, setCopiedLink] = React.useState(false)
  const [copiedCode, setCopiedCode] = React.useState(false)

  React.useEffect(() => {
    rewardsApi
      .getReferrals()
      .then(setData)
      .catch((error) => toast.error(errorMessage(error)))
      .finally(() => setIsLoading(false))
  }, [])

  const referrals = React.useMemo(() => data?.referrals ?? [], [data])

  const filteredUsers = React.useMemo(() => {
    return referrals.filter((user) => {
      if (activeTab !== "All" && user.status !== activeTab) {
        return false
      }
      if (searchQuery) {
        const haystack = `${user.referred_username ?? ""} ${user.referred_email ?? ""}`.toLowerCase()
        if (!haystack.includes(searchQuery.toLowerCase())) return false
      }
      return true
    })
  }, [referrals, activeTab, searchQuery])

  const getTabCount = (tab: "All" | ReferralEntryStatus) => {
    if (tab === "All") return referrals.length
    return referrals.filter((u) => u.status === tab).length
  }

  const handleCopyLink = () => {
    if (!data) return
    navigator.clipboard.writeText(data.share_url)
    setCopiedLink(true)
    toast.success("Referral link copied!")
    setTimeout(() => setCopiedLink(false), 2000)
  }

  const handleCopyCode = () => {
    if (!data) return
    navigator.clipboard.writeText(data.code)
    setCopiedCode(true)
    toast.success("Referral code copied!")
    setTimeout(() => setCopiedCode(false), 2000)
  }

  const shareText = data
    ? encodeURIComponent(`Join me on Task Farm and earn cash completing quick tasks! Sign up with my referral code ${data.code}: ${data.share_url}`)
    : ""

  if (isLoading) {
    return (
      <div className="mx-auto flex min-h-screen max-w-7xl items-center justify-center px-4 pt-2 pb-16 sm:px-6">
        <span className="text-xs font-semibold text-muted-foreground">Loading your referral program…</span>
      </div>
    )
  }

  if (!data) {
    return (
      <div className="mx-auto flex min-h-screen max-w-7xl items-center justify-center px-4 pt-2 pb-16 sm:px-6">
        <span className="text-xs font-semibold text-muted-foreground">Couldn't load your referral program. Please refresh.</span>
      </div>
    )
  }

  const commission = describeCommission(data.commission_config)

  return (
    <div className="mx-auto min-h-screen max-w-7xl space-y-6 px-4 pt-2 pb-16 sm:px-6">
      {/* 1. Header & Hero Share Card */}
      <Card className="relative overflow-hidden rounded-3xl border border-emerald-500/20 bg-linear-to-br from-slate-950 via-neutral-900 to-emerald-950 p-5 sm:p-6 text-white shadow-xl">
        <div className="pointer-events-none absolute -right-12 -bottom-12 size-64 rounded-full bg-emerald-500/10 blur-3xl" />

        <div className="relative z-10 space-y-4">
          <div className="flex flex-col gap-2 sm:flex-row sm:items-center sm:justify-between">
            <div>
              <div className="mb-1 inline-flex items-center gap-1.5 rounded-full border border-emerald-500/30 bg-emerald-500/10 px-2.5 py-0.5 text-[11px] font-bold text-emerald-400">
                <Sparkles className="size-3" /> Invite & Earn
              </div>
              <h1 className="font-heading text-2xl font-extrabold tracking-tight text-white sm:text-3xl">
                Referral Program
              </h1>
              <p className="mt-1 text-xs text-slate-300 sm:text-sm">
                Earn <span className="font-bold text-emerald-400">{commission.headline}</span> {commission.sub} once friends complete {data.commission_config.qualifying_tasks} tasks.
              </p>
            </div>

            <div className="flex items-center gap-2 rounded-2xl border border-white/10 bg-white/5 px-3 py-1.5 backdrop-blur-md shrink-0">
              <span className="text-xs font-medium text-slate-300">Code:</span>
              <span className="font-heading text-sm font-extrabold tracking-wider text-emerald-400">{data.code}</span>
              <button
                onClick={handleCopyCode}
                className="cursor-pointer rounded-lg p-1 text-slate-300 hover:bg-white/10 hover:text-white transition-colors"
                title="Copy Code"
              >
                {copiedCode ? <Check className="size-3.5 text-emerald-400" /> : <Copy className="size-3.5" />}
              </button>
            </div>
          </div>

          {/* Link Input & Primary Copy Button */}
          <div className="flex flex-col gap-2 sm:flex-row sm:items-center">
            <Input
              readOnly
              value={data.share_url}
              className="h-11 rounded-2xl border-white/10 bg-black/40 text-xs font-medium text-white placeholder:text-slate-400"
            />
            <Button
              onClick={handleCopyLink}
              className="h-11 cursor-pointer gap-2 rounded-2xl border-0 bg-emerald-500 px-5 font-extrabold text-neutral-950 shadow-lg shadow-emerald-500/20 hover:bg-emerald-400 shrink-0"
            >
              {copiedLink ? <Check className="size-4" /> : <Copy className="size-4" />}
              <span>{copiedLink ? "Copied!" : "Copy Link"}</span>
            </Button>
          </div>

          {/* Quick Social Share Links */}
          <div className="flex flex-wrap items-center gap-2 pt-1">
            <span className="text-[10px] font-bold tracking-wider text-slate-400 uppercase">
              Share via:
            </span>
            <a
              href={`https://api.whatsapp.com/send?text=${shareText}`}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1.5 rounded-xl border border-emerald-500/30 bg-emerald-500/10 px-3 py-1 text-xs font-semibold text-emerald-300 hover:bg-emerald-500/20 transition-colors"
            >
              <MessageSquare className="size-3.5" /> WhatsApp
            </a>
            <a
              href={`https://twitter.com/intent/tweet?text=${shareText}`}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1.5 rounded-xl border border-sky-500/30 bg-sky-500/10 px-3 py-1 text-xs font-semibold text-sky-300 hover:bg-sky-500/20 transition-colors"
            >
              <TwitterIcon className="size-3.5" /> Twitter / X
            </a>
            <a
              href={`https://t.me/share/url?url=${encodeURIComponent(data.share_url)}&text=${shareText}`}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1.5 rounded-xl border border-blue-500/30 bg-blue-500/10 px-3 py-1 text-xs font-semibold text-blue-300 hover:bg-blue-500/20 transition-colors"
            >
              <Send className="size-3.5" /> Telegram
            </a>
            <a
              href={`mailto:?subject=Join TaskFarm&body=${shareText}`}
              className="inline-flex items-center gap-1.5 rounded-xl border border-white/10 bg-white/5 px-3 py-1 text-xs font-semibold text-slate-300 hover:bg-white/10 hover:text-white transition-colors"
            >
              <Mail className="size-3.5" /> Email
            </a>
          </div>
        </div>
      </Card>

      {/* 2. Stats Grid */}
      <div className="grid grid-cols-2 gap-3 sm:gap-4 lg:grid-cols-4">
        <Card className="flex items-center gap-3 rounded-3xl border-border/50 bg-card p-4 shadow-xs">
          <div className="rounded-2xl bg-primary/10 p-2.5 text-primary shrink-0">
            <Users className="size-5" />
          </div>
          <div>
            <span className="block text-[11px] font-bold tracking-wider text-muted-foreground uppercase">
              Total Referrals
            </span>
            <span className="font-heading text-xl font-extrabold text-foreground sm:text-2xl">
              {referrals.length}
            </span>
          </div>
        </Card>

        <Card className="flex items-center gap-3 rounded-3xl border-border/50 bg-card p-4 shadow-xs">
          <div className="rounded-2xl bg-emerald-500/10 p-2.5 text-emerald-500 shrink-0">
            <UserCheck className="size-5" />
          </div>
          <div>
            <span className="block text-[11px] font-bold tracking-wider text-muted-foreground uppercase">
              Qualified Friends
            </span>
            <span className="font-heading text-xl font-extrabold text-emerald-500 sm:text-2xl">
              {data.stats.qualified + data.stats.rewarded}
            </span>
          </div>
        </Card>

        <Card className="flex items-center gap-3 rounded-3xl border-border/50 bg-card p-4 shadow-xs">
          <div className="rounded-2xl bg-amber-500/10 p-2.5 text-amber-500 shrink-0">
            <Coins className="size-5" />
          </div>
          <div>
            <span className="block text-[11px] font-bold tracking-wider text-muted-foreground uppercase">
              Total Earned
            </span>
            <span className="font-heading text-xl font-extrabold text-amber-500 sm:text-2xl">
              {data.earnings_total.formatted}
            </span>
          </div>
        </Card>

        <Card className="flex items-center gap-3 rounded-3xl border-border/50 bg-card p-4 shadow-xs">
          <div className="rounded-2xl bg-purple-500/10 p-2.5 text-purple-500 shrink-0">
            <Percent className="size-5" />
          </div>
          <div>
            <span className="block text-[11px] font-bold tracking-wider text-muted-foreground uppercase">
              Commission Rate
            </span>
            <span className="font-heading text-xl font-extrabold text-purple-500 sm:text-2xl">
              {commission.headline}
            </span>
          </div>
        </Card>
      </div>

      {/* 3. Referral History List & Filters */}
      <Card className="space-y-4 rounded-3xl border-border/50 p-4 shadow-sm sm:p-5">
        <div className="flex flex-col items-stretch justify-between gap-3 md:flex-row md:items-center">
          <h2 className="font-heading text-base font-extrabold text-foreground sm:text-lg">
            Referred Users
          </h2>

          <div className="flex items-center gap-2 sm:gap-3">
            {/* Search Input */}
            <div className="relative flex-1 sm:w-64">
              <Search className="pointer-events-none absolute top-1/2 left-3.5 size-4 -translate-y-1/2 text-muted-foreground" />
              <Input
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                placeholder="Search name or email..."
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

            {/* View Mode Switcher */}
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
        <div className="flex items-center gap-1.5 border-t border-border/40 pt-2 pb-1 overflow-x-auto scrollbar-none">
          {STATUS_TABS.map((tab) => {
            const count = getTabCount(tab)
            const isActive = activeTab === tab

            return (
              <button
                key={tab}
                onClick={() => setActiveTab(tab)}
                className={cn(
                  "relative flex shrink-0 cursor-pointer items-center gap-1.5 rounded-2xl border-0 px-3.5 py-1.5 text-xs font-bold whitespace-nowrap transition-all",
                  isActive
                    ? "bg-primary font-extrabold text-primary-foreground shadow-md shadow-primary/20"
                    : "bg-muted/40 text-muted-foreground hover:bg-muted/70 hover:text-foreground"
                )}
              >
                <span>{tab === "All" ? "All" : STATUS_LABEL[tab]}</span>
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

      {/* Referral Content (Cards vs Table) */}
      <AnimatePresence mode="wait">
        {filteredUsers.length === 0 ? (
          <motion.div
            key="empty-referrals"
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
                No referrals found
              </h3>
              <p className="text-xs text-muted-foreground">
                {searchQuery
                  ? "No referral matches your search query."
                  : activeTab === "All"
                    ? "Share your link above to start earning referral commissions."
                    : `No referrals currently marked as "${STATUS_LABEL[activeTab as ReferralEntryStatus]}".`}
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
          /* Mobile Cards View */
          <motion.div
            key="grid-referrals"
            variants={containerVariants}
            initial="hidden"
            animate="show"
            className="grid grid-cols-1 gap-4 md:grid-cols-2 lg:grid-cols-3"
          >
            {filteredUsers.map((user: ReferralEntry) => (
              <motion.div key={user.uuid} variants={itemVariants}>
                <Card className="flex h-full flex-col justify-between rounded-3xl border-border/50 bg-card p-4 transition-all duration-300 hover:border-primary/40 hover:shadow-lg sm:p-5">
                  <div className="space-y-3">
                    <div className="flex items-center justify-between gap-2">
                      <div className="flex items-center gap-3">
                        <div
                          className={cn(
                            "flex size-10 items-center justify-center rounded-2xl font-extrabold text-xs text-white shadow-xs",
                            avatarColorFor(user.uuid)
                          )}
                        >
                          {initialsFor(user.referred_username)}
                        </div>
                        <div>
                          <h4 className="text-sm font-extrabold text-foreground">
                            {user.referred_username ?? "Anonymous worker"}
                          </h4>
                          <span className="block text-[10px] text-muted-foreground">
                            {user.referred_email ?? "—"}
                          </span>
                        </div>
                      </div>

                      <Badge
                        variant={user.status === "REWARDED" ? "default" : "outline"}
                        className={cn(
                          "px-2.5 py-0.5 text-[10px] font-bold",
                          user.status === "REWARDED" || user.status === "QUALIFIED"
                            ? "border-emerald-500/20 bg-emerald-500/10 text-emerald-600 dark:text-emerald-400"
                            : "border-border/50 bg-muted text-muted-foreground"
                        )}
                      >
                        {STATUS_LABEL[user.status]}
                      </Badge>
                    </div>

                    <div className="grid grid-cols-2 gap-2 rounded-2xl border border-border/40 bg-muted/30 p-3 text-xs">
                      <div>
                        <span className="block text-[10px] font-bold text-muted-foreground uppercase">
                          Tasks Done
                        </span>
                        <span className="font-bold text-foreground">
                          {user.tasks_completed} tasks
                        </span>
                      </div>
                      <div>
                        <span className="block text-[10px] font-bold text-muted-foreground uppercase">
                          Last Active
                        </span>
                        <span className="font-bold text-foreground">
                          {formatDate(user.last_active_at)}
                        </span>
                      </div>
                    </div>
                  </div>

                  <div className="mt-4 flex items-center justify-between border-t border-border/40 pt-3">
                    <span className="text-[11px] font-bold text-muted-foreground uppercase">
                      Earned For You
                    </span>
                    <span className="font-heading text-lg font-extrabold text-emerald-500">
                      {user.earned.formatted}
                    </span>
                  </div>
                </Card>
              </motion.div>
            ))}
          </motion.div>
        ) : (
          /* Desktop Table View */
          <motion.div
            key="table-referrals"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
          >
            <Card className="overflow-hidden rounded-3xl border-border/50 shadow-sm">
              <div className="overflow-x-auto">
                <Table>
                  <TableHeader>
                    <TableRow className="border-border/50 bg-muted/40">
                      <TableHead className="font-bold">Referral User</TableHead>
                      <TableHead className="font-bold">Last Active</TableHead>
                      <TableHead className="font-bold">Tasks Completed</TableHead>
                      <TableHead className="font-bold">Status</TableHead>
                      <TableHead className="text-right font-bold">Earned For You</TableHead>
                    </TableRow>
                  </TableHeader>
                  <TableBody>
                    {filteredUsers.map((user: ReferralEntry) => (
                      <TableRow
                        key={user.uuid}
                        className="border-border/40 transition-colors hover:bg-muted/30"
                      >
                        <TableCell>
                          <div className="flex items-center gap-2.5">
                            <div
                              className={cn(
                                "flex size-8 shrink-0 items-center justify-center rounded-xl font-bold text-xs text-white",
                                avatarColorFor(user.uuid)
                              )}
                            >
                              {initialsFor(user.referred_username)}
                            </div>
                            <div>
                              <span className="block text-xs font-bold text-foreground">
                                {user.referred_username ?? "Anonymous worker"}
                              </span>
                              <span className="text-[10px] font-medium text-muted-foreground">
                                {user.referred_email ?? "—"}
                              </span>
                            </div>
                          </div>
                        </TableCell>
                        <TableCell className="text-xs text-muted-foreground">
                          {formatDate(user.last_active_at)}
                        </TableCell>
                        <TableCell className="text-xs font-semibold text-foreground">
                          {user.tasks_completed} tasks
                        </TableCell>
                        <TableCell>
                          <Badge
                            variant={user.status === "REWARDED" ? "default" : "outline"}
                            className={cn(
                              "px-2 py-0.5 text-[10px] font-bold",
                              user.status === "REWARDED" || user.status === "QUALIFIED"
                                ? "border-emerald-500/20 bg-emerald-500/10 text-emerald-600 dark:text-emerald-400"
                                : "border-border/50 bg-muted text-muted-foreground"
                            )}
                          >
                            {STATUS_LABEL[user.status]}
                          </Badge>
                        </TableCell>
                        <TableCell className="text-right font-heading font-extrabold text-emerald-500">
                          {user.earned.formatted}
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
