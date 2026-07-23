import * as React from "react"
import {
  Copy,
  Share2,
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
  ArrowRight,
  Award,
} from "lucide-react"
import { motion, AnimatePresence, type Variants } from "framer-motion"

import { Badge } from "@/components/ui/Badge"
import { Button } from "@/components/ui/Button"
import { Card } from "@/components/ui/Card"

function TwitterIcon({ className }: { className?: string }) {
  return (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className={className}>
      <path d="M4 4l11.733 16h4.267l-11.733 -16z" />
      <path d="M4 20l6.768 -6.768m2.46 -2.46l6.772 -6.772" />
    </svg>
  )
}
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
      ? "of every task reward they earn, for as long as they keep working"
      : "every time they earn a task reward, for as long as they keep working"
    : "paid once, the moment they qualify"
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

  // Filter Referred Users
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
    toast.success("Referral link copied to clipboard!")
    setTimeout(() => setCopiedLink(false), 2000)
  }

  const handleCopyCode = () => {
    if (!data) return
    navigator.clipboard.writeText(data.code)
    setCopiedCode(true)
    toast.success("Referral code copied to clipboard!")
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
    <div className="min-h-screen pb-16 pt-2 space-y-6 sm:space-y-8 px-4 sm:px-6 max-w-7xl mx-auto">
      {/* Header Banner */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-primary/10 border border-primary/20 text-xs font-bold text-primary mb-2">
            <Sparkles className="size-3.5" /> Affiliate Program
          </div>
          <h1 className="text-2xl sm:text-3xl font-extrabold font-heading text-foreground tracking-tight">
            Referral Program & Commissions
          </h1>
          <p className="text-xs sm:text-sm text-muted-foreground mt-1">
            Invite friends to Task Farm and earn {commission.headline} {commission.sub}.
          </p>
        </div>

        <div className="flex items-center gap-2 bg-emerald-500/10 border border-emerald-500/20 px-3.5 py-2 rounded-2xl shrink-0">
          <Award className="size-4 text-emerald-500" />
          <div className="flex flex-col">
            <span className="text-[10px] font-bold uppercase text-emerald-600 dark:text-emerald-400">
              Commission Type
            </span>
            <span className="text-xs font-extrabold text-emerald-600 dark:text-emerald-400">
              {commission.pill}
            </span>
          </div>
        </div>
      </div>

      {/* 1. Clean Referral Link & Share Card */}
      <Card className="p-5 sm:p-6 rounded-3xl border-border/50 shadow-sm space-y-4 bg-card">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 border-b border-border/40 pb-4">
          <div className="space-y-1">
            <h2 className="font-heading text-lg font-extrabold text-foreground flex items-center gap-2">
              <Share2 className="size-4 text-primary" /> Your Referral Link & Code
            </h2>
            <p className="text-xs text-muted-foreground">
              Share your link to earn {commission.headline} {commission.sub}.
            </p>
          </div>

          <div className="flex items-center gap-2 bg-muted/50 px-3 py-1.5 rounded-2xl border border-border/50 shrink-0">
            <span className="text-xs text-muted-foreground font-semibold">Code:</span>
            <span className="text-sm font-extrabold font-heading text-foreground tracking-wider">{data.code}</span>
            <button
              onClick={handleCopyCode}
              className="p-1 rounded-lg hover:bg-muted text-primary transition-colors cursor-pointer ml-1"
              title="Copy Referral Code"
            >
              {copiedCode ? <Check className="size-3.5 text-emerald-500" /> : <Copy className="size-3.5" />}
            </button>
          </div>
        </div>

        {/* Link Input & Primary Copy */}
        <div className="flex flex-col sm:flex-row items-stretch gap-2">
          <Input
            readOnly
            value={data.share_url}
            className="h-12 rounded-2xl text-xs sm:text-sm font-medium bg-muted/30 border-border/60"
          />
          <Button
            onClick={handleCopyLink}
            className="h-12 px-6 font-extrabold text-xs rounded-2xl shadow-md shadow-primary/20 gap-2 shrink-0 cursor-pointer"
          >
            {copiedLink ? <Check className="size-4" /> : <Copy className="size-4" />}
            <span>{copiedLink ? "Link Copied!" : "Copy Link"}</span>
          </Button>
        </div>

        {/* Quick Social Share Pills */}
        <div className="flex flex-wrap items-center gap-2 pt-1 text-xs">
          <span className="font-bold text-muted-foreground text-[11px] uppercase tracking-wider mr-1">
            Quick Share:
          </span>
          <a
            href={`https://api.whatsapp.com/send?text=${shareText}`}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-xl bg-emerald-500/10 hover:bg-emerald-500/20 text-emerald-600 dark:text-emerald-400 border border-emerald-500/20 font-semibold transition-colors"
          >
            <MessageSquare className="size-3.5" /> WhatsApp
          </a>
          <a
            href={`https://twitter.com/intent/tweet?text=${shareText}`}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-xl bg-sky-500/10 hover:bg-sky-500/20 text-sky-600 dark:text-sky-400 border border-sky-500/20 font-semibold transition-colors"
          >
            <TwitterIcon className="size-3.5" /> Twitter / X
          </a>
          <a
            href={`https://t.me/share/url?url=${encodeURIComponent(data.share_url)}&text=${shareText}`}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-xl bg-blue-500/10 hover:bg-blue-500/20 text-blue-600 dark:text-blue-400 border border-blue-500/20 font-semibold transition-colors"
          >
            <Send className="size-3.5" /> Telegram
          </a>
          <a
            href={`mailto:?subject=Join TaskFarm&body=${shareText}`}
            className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-xl bg-muted/60 hover:bg-muted text-foreground border border-border/50 font-semibold transition-colors"
          >
            <Mail className="size-3.5" /> Email
          </a>
        </div>
      </Card>

      {/* 2. Unified Horizontal Stats Bar */}
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-3 sm:gap-4">
        {/* Total Referrals */}
        <Card className="p-4 rounded-3xl border border-border/50 shadow-xs flex items-center gap-3 bg-card">
          <div className="p-2.5 rounded-2xl bg-primary/10 text-primary shrink-0">
            <Users className="size-5" />
          </div>
          <div>
            <span className="text-[11px] font-bold text-muted-foreground uppercase tracking-wider block">
              Total Referrals
            </span>
            <span className="text-xl sm:text-2xl font-extrabold font-heading text-foreground">
              {referrals.length}
            </span>
          </div>
        </Card>

        {/* Qualified */}
        <Card className="p-4 rounded-3xl border border-border/50 shadow-xs flex items-center gap-3 bg-card">
          <div className="p-2.5 rounded-2xl bg-emerald-500/10 text-emerald-500 shrink-0">
            <UserCheck className="size-5" />
          </div>
          <div>
            <span className="text-[11px] font-bold text-muted-foreground uppercase tracking-wider block">
              Qualified Friends
            </span>
            <span className="text-xl sm:text-2xl font-extrabold font-heading text-emerald-500">
              {data.stats.qualified + data.stats.rewarded}
            </span>
          </div>
        </Card>

        {/* Referral Earnings */}
        <Card className="p-4 rounded-3xl border border-border/50 shadow-xs flex items-center gap-3 bg-card">
          <div className="p-2.5 rounded-2xl bg-amber-500/10 text-amber-500 shrink-0">
            <Coins className="size-5" />
          </div>
          <div>
            <span className="text-[11px] font-bold text-muted-foreground uppercase tracking-wider block">
              Referral Earnings
            </span>
            <span className="text-xl sm:text-2xl font-extrabold font-heading text-amber-500">
              {data.earnings_total.formatted}
            </span>
          </div>
        </Card>

        {/* Commission */}
        <Card className="p-4 rounded-3xl border border-border/50 shadow-xs flex items-center gap-3 bg-card">
          <div className="p-2.5 rounded-2xl bg-purple-500/10 text-purple-500 shrink-0">
            <Percent className="size-5" />
          </div>
          <div>
            <span className="text-[11px] font-bold text-muted-foreground uppercase tracking-wider block">
              {data.commission_config.rate_type === "percent" ? "Commission Rate" : "Commission Amount"}
            </span>
            <span className="text-xl sm:text-2xl font-extrabold font-heading text-purple-500">
              {commission.headline}
            </span>
          </div>
        </Card>
      </div>

      {/* 3. Subtle Step Flow Bar */}
      <div className="p-4 sm:p-5 rounded-3xl bg-muted/30 border border-border/40 space-y-3">
        <div className="flex items-center justify-between">
          <span className="text-xs font-extrabold uppercase tracking-wider text-muted-foreground flex items-center gap-1.5">
            <Sparkles className="size-3.5 text-primary" /> How Referral Earnings Work
          </span>
          <span className="text-xs font-bold text-emerald-500 bg-emerald-500/10 px-2.5 py-0.5 rounded-full border border-emerald-500/20">
            {commission.pill}
          </span>
        </div>

        <div className="flex flex-col md:flex-row items-stretch md:items-center gap-3">
          {/* Step 1 */}
          <div className="flex-1 flex items-center gap-3 p-3 rounded-2xl bg-card border border-border/50 shadow-sm">
            <span className="size-7 rounded-xl bg-primary/10 text-primary font-extrabold text-xs flex items-center justify-center shrink-0">
              01
            </span>
            <div className="min-w-0">
              <h4 className="text-xs font-extrabold text-foreground truncate">Share Your Link</h4>
              <p className="text-[11px] text-muted-foreground truncate">Send unique link or code to friends</p>
            </div>
          </div>

          <ArrowRight className="hidden md:block size-4 text-muted-foreground/40 shrink-0" />

          {/* Step 2 */}
          <div className="flex-1 flex items-center gap-3 p-3 rounded-2xl bg-card border border-border/50 shadow-sm">
            <span className="size-7 rounded-xl bg-primary/10 text-primary font-extrabold text-xs flex items-center justify-center shrink-0">
              02
            </span>
            <div className="min-w-0">
              <h4 className="text-xs font-extrabold text-foreground truncate">Friend Completes {data.commission_config.qualifying_tasks} Tasks</h4>
              <p className="text-[11px] text-muted-foreground truncate">Their referral qualifies once verified</p>
            </div>
          </div>

          <ArrowRight className="hidden md:block size-4 text-muted-foreground/40 shrink-0" />

          {/* Step 3 */}
          <div className="flex-1 flex items-center gap-3 p-3 rounded-2xl bg-emerald-500/10 border border-emerald-500/20 shadow-sm">
            <span className="size-7 rounded-xl bg-emerald-500 text-white font-extrabold text-xs flex items-center justify-center shrink-0">
              03
            </span>
            <div className="min-w-0">
              <h4 className="text-xs font-extrabold text-emerald-700 dark:text-emerald-400 truncate">Earn {commission.headline}</h4>
              <p className="text-[11px] text-emerald-600/80 dark:text-emerald-300/80 truncate">{commission.sub}</p>
            </div>
          </div>
        </div>
      </div>

      {/* 4. Referral History Toolbar & Content */}
      <Card className="p-4 sm:p-5 rounded-3xl border-border/50 shadow-sm space-y-4">
        <div className="flex flex-col md:flex-row items-stretch md:items-center justify-between gap-3">
          <h2 className="font-heading text-lg font-extrabold text-foreground">
            Referred Users History
          </h2>

          <div className="flex items-center gap-2 sm:gap-3">
            {/* Search Input */}
            <div className="relative flex-1 sm:w-64">
              <Search className="absolute left-3.5 top-1/2 -translate-y-1/2 size-4 text-muted-foreground pointer-events-none" />
              <Input
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                placeholder="Search referral name or email..."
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

            {/* View Mode Switcher */}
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
                <span>{tab === "All" ? "All Referrals" : `${STATUS_LABEL[tab]} Referrals`}</span>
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

      {/* Referral Grid vs Table View */}
      <AnimatePresence mode="wait">
        {filteredUsers.length === 0 ? (
          <motion.div
            key="empty-referrals"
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
                No referrals found
              </h3>
              <p className="text-xs text-muted-foreground">
                {searchQuery
                  ? "No referral matches your current search query."
                  : activeTab === "All"
                    ? "Share your link above to start earning referral commissions."
                    : `There are no referrals marked as "${STATUS_LABEL[activeTab as ReferralEntryStatus]}".`}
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
          /* Mobile Cards Grid View */
          <motion.div
            key="grid-referrals"
            variants={containerVariants}
            initial="hidden"
            animate="show"
            className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4"
          >
            {filteredUsers.map((user: ReferralEntry) => (
              <motion.div key={user.uuid} variants={itemVariants}>
                <Card className="p-4 sm:p-5 rounded-3xl border-border/50 hover:border-primary/40 hover:shadow-lg transition-all duration-300 flex flex-col justify-between h-full bg-card">
                  <div className="space-y-3">
                    {/* Header: User Avatar + Name + Status */}
                    <div className="flex items-center justify-between gap-2">
                      <div className="flex items-center gap-3">
                        <div
                          className={cn(
                            "size-10 rounded-2xl flex items-center justify-center text-white font-extrabold text-sm shadow-sm",
                            avatarColorFor(user.uuid)
                          )}
                        >
                          {initialsFor(user.referred_username)}
                        </div>
                        <div>
                          <h4 className="font-extrabold text-sm text-foreground">
                            {user.referred_username ?? "Anonymous worker"}
                          </h4>
                          <span className="text-[10px] text-muted-foreground block">
                            {user.referred_email ?? "—"}
                          </span>
                        </div>
                      </div>

                      <Badge
                        variant={user.status === "REWARDED" ? "default" : "outline"}
                        className={cn(
                          "text-[10px] font-bold px-2.5 py-0.5",
                          user.status === "REWARDED" || user.status === "QUALIFIED"
                            ? "bg-emerald-500/10 text-emerald-600 dark:text-emerald-400 border-emerald-500/20"
                            : "bg-muted text-muted-foreground border-border/50"
                        )}
                      >
                        {STATUS_LABEL[user.status]}
                      </Badge>
                    </div>

                    {/* Stats Box */}
                    <div className="grid grid-cols-2 gap-2 p-3 rounded-2xl bg-muted/30 border border-border/40 text-xs">
                      <div>
                        <span className="text-[10px] text-muted-foreground font-bold uppercase block">
                          Tasks Completed
                        </span>
                        <span className="font-bold text-foreground">
                          {user.tasks_completed} tasks
                        </span>
                      </div>
                      <div>
                        <span className="text-[10px] text-muted-foreground font-bold uppercase block">
                          Last Active
                        </span>
                        <span className="font-bold text-foreground">
                          {formatDate(user.last_active_at)}
                        </span>
                      </div>
                    </div>
                  </div>

                  {/* Footer Earned Amount */}
                  <div className="mt-4 pt-3 border-t border-border/40 flex items-center justify-between">
                    <span className="text-[11px] font-bold uppercase text-muted-foreground">
                      Earned For You
                    </span>
                    <span className="text-lg font-extrabold font-heading text-emerald-500">
                      {user.earned.formatted}
                    </span>
                  </div>
                </Card>
              </motion.div>
            ))}
          </motion.div>
        ) : (
          /* Table View for Desktop */
          <motion.div
            key="table-referrals"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
          >
            <Card className="rounded-3xl border-border/50 overflow-hidden shadow-sm">
              <div className="overflow-x-auto">
                <Table>
                  <TableHeader>
                    <TableRow className="bg-muted/40 border-border/50">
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
                        className="hover:bg-muted/30 border-border/40 transition-colors"
                      >
                        <TableCell>
                          <div className="flex items-center gap-2.5">
                            <div
                              className={cn(
                                "size-8 rounded-xl flex items-center justify-center text-white font-bold text-xs shrink-0",
                                avatarColorFor(user.uuid)
                              )}
                            >
                              {initialsFor(user.referred_username)}
                            </div>
                            <div>
                              <span className="font-bold text-foreground block text-xs">
                                {user.referred_username ?? "Anonymous worker"}
                              </span>
                              <span className="text-[10px] text-muted-foreground font-medium">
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
                              "text-[10px] font-bold px-2 py-0.5",
                              user.status === "REWARDED" || user.status === "QUALIFIED"
                                ? "bg-emerald-500/10 text-emerald-600 dark:text-emerald-400 border-emerald-500/20"
                                : "bg-muted text-muted-foreground border-border/50"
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
