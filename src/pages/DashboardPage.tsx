import * as React from "react"
import { motion, type Variants } from "framer-motion"
import { Loader2 } from "lucide-react"

import { Card } from "@/components/ui/Card"
import { Tabs, TabsList, TabsTrigger } from "@/components/ui/Tabs"
import { DashboardBalanceCard } from "@/components/dashboard/DashboardBalanceCard"
import { DashboardTicker } from "@/components/dashboard/DashboardTicker"
import { StreakCard } from "@/components/dashboard/StreakCard"
import { TaskCategoriesCard } from "@/components/dashboard/TaskCategoriesCard"
import { ReferralLinkCard } from "@/components/dashboard/ReferralLinkCard"
import { LeaderboardCard } from "@/components/dashboard/LeaderboardCard"
import { RecentTasksTable } from "@/components/dashboard/RecentTasksTable"
import { EarningsAreaChart } from "@/components/dashboard/EarningsAreaChart"
import { useAuth } from "@/context/AuthContext"
import { walletApi, type EarningsAnalytics, type EarningsRange } from "@/lib/api/wallet"
import {
  rewardsApi,
  type RewardsSummary,
  type Leaderboard,
  type ReferralStats,
  type PlatformStats,
} from "@/lib/api/rewards"
import { taskCategoriesApi, type TaskCategory } from "@/lib/api/taskCategories"
import { assignmentsApi, type Assignment } from "@/lib/api/assignments"
import type { WalletSummary } from "@/lib/api/auth"
import { toast } from "@/lib/ToastManager"
import { getInitials } from "@/lib/utils"

const RANGE_OPTIONS: { key: EarningsRange; label: string }[] = [
  { key: "today", label: "Today" },
  { key: "week", label: "This week" },
  { key: "month", label: "This month" },
  { key: "all", label: "All time" },
]

const containerVariants: Variants = {
  hidden: { opacity: 0 },
  show: {
    opacity: 1,
    transition: {
      staggerChildren: 0.07,
      delayChildren: 0.05,
    },
  },
}

const itemVariants: Variants = {
  hidden: { opacity: 0, y: 20, scale: 0.98 },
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

export function DashboardPage() {
  const { user, profile } = useAuth()
  const [range, setRange] = React.useState<EarningsRange>("week")

  const [wallet, setWallet] = React.useState<WalletSummary | null>(null)
  const [rewards, setRewards] = React.useState<RewardsSummary | null>(null)
  const [categories, setCategories] = React.useState<TaskCategory[]>([])
  const [referrals, setReferrals] = React.useState<ReferralStats | null>(null)
  const [leaderboard, setLeaderboard] = React.useState<Leaderboard | null>(null)
  const [platformStats, setPlatformStats] = React.useState<PlatformStats | null>(null)
  const [assignments, setAssignments] = React.useState<Assignment[]>([])
  const [analytics, setAnalytics] = React.useState<EarningsAnalytics | null>(null)
  const [isLoading, setIsLoading] = React.useState(true)
  const [isAnalyticsLoading, setIsAnalyticsLoading] = React.useState(true)

  React.useEffect(() => {
    let cancelled = false

    Promise.all([
      walletApi.getWallet(),
      rewardsApi.getRewardsSummary(),
      taskCategoriesApi.listTaskCategories(),
      rewardsApi.getReferrals(),
      rewardsApi.getLeaderboard(),
      rewardsApi.getPlatformStats(),
      assignmentsApi.listAssignments({ limit: 10 }),
    ])
      .then(
        ([
          walletData,
          rewardsData,
          categoriesData,
          referralsData,
          leaderboardData,
          platformStatsData,
          assignmentsData,
        ]) => {
          if (cancelled) return
          setWallet(walletData)
          setRewards(rewardsData)
          setCategories(categoriesData)
          setReferrals(referralsData)
          setLeaderboard(leaderboardData)
          setPlatformStats(platformStatsData)
          setAssignments(assignmentsData.data)
        },
      )
      .catch(() => {
        if (!cancelled) toast.error("Couldn't load your dashboard. Please refresh.")
      })
      .finally(() => {
        if (!cancelled) setIsLoading(false)
      })

    return () => {
      cancelled = true
    }
  }, [])

  React.useEffect(() => {
    let cancelled = false

    walletApi
      .getEarningsAnalytics(range)
      .then((data) => {
        if (!cancelled) setAnalytics(data)
      })
      .catch(() => {
        if (!cancelled) toast.error("Couldn't load earnings analytics.")
      })
      .finally(() => {
        if (!cancelled) setIsAnalyticsLoading(false)
      })

    return () => {
      cancelled = true
    }
  }, [range])

  const initials = getInitials(user?.first_name, user?.last_name)

  if (isLoading) {
    return (
      <div className="flex min-h-[60vh] items-center justify-center">
        <Loader2 className="size-6 animate-spin text-muted-foreground" />
      </div>
    )
  }

  return (
    <motion.div
      variants={containerVariants}
      initial="hidden"
      animate="show"
      className="mx-auto flex w-full max-w-7xl flex-col gap-6 p-4 sm:p-6"
    >
      {platformStats && (
        <motion.div variants={itemVariants}>
          <DashboardTicker stats={platformStats} />
        </motion.div>
      )}

      {/* Main Streamlined Bento Grid */}
      <div className="grid w-full grid-cols-1 gap-5 md:grid-cols-2 lg:grid-cols-4">
        {/* Row 1: Balance Card (2 cols) & Streak (2 cols) */}
        <motion.div variants={itemVariants} className="lg:col-span-2">
          <DashboardBalanceCard
            balanceFormatted={wallet?.available.formatted ?? "—"}
            trendPercent={analytics?.earned_trend_percent ?? 0}
            username={profile?.username ?? user?.email}
            initials={initials}
          />
        </motion.div>

        <motion.div variants={itemVariants} className="lg:col-span-2">
          <StreakCard streakDays={rewards?.streak_days ?? 0} />
        </motion.div>

        {/* Row 2: Task Categories (2 cols) & Referral Link (2 cols) */}
        <motion.div variants={itemVariants} className="lg:col-span-2">
          <TaskCategoriesCard categories={categories} />
        </motion.div>

        <motion.div variants={itemVariants} className="lg:col-span-2">
          <ReferralLinkCard referralLink={referrals?.share_url} />
        </motion.div>

        {/* Row 3: Leaderboard (2 cols) & Earnings Chart (2 cols) */}
        <motion.div
          variants={itemVariants}
          className="flex flex-col lg:col-span-2"
        >
          {leaderboard && <LeaderboardCard leaderboard={leaderboard} />}
        </motion.div>

        <motion.div
          variants={itemVariants}
          className="flex flex-col lg:col-span-2"
        >
          <Card className="relative flex h-full flex-col justify-between overflow-hidden rounded-3xl border-0 p-5.5 shadow-[0_4px_20px_-4px_rgba(0,0,0,0.05)] transition-all duration-300 before:absolute before:top-0 before:right-0 before:left-0 before:h-[2.5px] before:rounded-t-3xl before:bg-linear-to-r before:from-primary/50 before:via-emerald-400/30 before:to-transparent hover:shadow-[0_8px_30px_-6px_rgba(0,0,0,0.08)]">
            <div className="flex items-center justify-between border-b border-border/40 pb-3">
              <div>
                <h2 className="font-heading text-base font-extrabold text-foreground">
                  Earnings Performance
                </h2>
                <p className="text-[9px] font-semibold text-muted-foreground uppercase">
                  Analytics overview
                </p>
              </div>
              <Tabs
                value={range}
                onValueChange={(v) => {
                  setRange(v as EarningsRange)
                  setIsAnalyticsLoading(true)
                }}
              >
                <TabsList className="rounded-lg border border-border/40 bg-muted/50 p-0.5">
                  {RANGE_OPTIONS.map((option) => (
                    <TabsTrigger
                      key={option.key}
                      value={option.key}
                      className="px-3 py-1 text-xs font-semibold"
                    >
                      {option.label}
                    </TabsTrigger>
                  ))}
                </TabsList>
              </Tabs>
            </div>
            <div className="mt-4 flex-1">
              {isAnalyticsLoading || !analytics ? (
                <div className="flex h-full items-center justify-center">
                  <Loader2 className="size-5 animate-spin text-muted-foreground" />
                </div>
              ) : (
                <EarningsAreaChart data={analytics.chart} />
              )}
            </div>
          </Card>
        </motion.div>

        {/* Row 4: Recent Tasks Activity Table (Full width) */}
        <motion.div variants={itemVariants} className="lg:col-span-full">
          <RecentTasksTable assignments={assignments} />
        </motion.div>
      </div>
    </motion.div>
  )
}
