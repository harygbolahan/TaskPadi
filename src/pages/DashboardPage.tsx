import {
  Wallet,
  CalendarDays,
  CalendarRange,
  TrendingUp,
  ClipboardList,
  Timer,
  ShieldQuestion,
  CheckCircle2,
} from "lucide-react"

import { Card } from "@/components/ui/Card"
import { DailyChallengeCard } from "@/components/dashboard/DailyChallengeCard"
import { EarningsChart } from "@/components/dashboard/EarningsChart"
import { LeaderboardCard } from "@/components/dashboard/LeaderboardCard"
import { RecentTasksTable } from "@/components/dashboard/RecentTasksTable"
import { StatCard } from "@/components/dashboard/StatCard"
import {
  EARNINGS_SUMMARY,
  TASK_COUNTS,
  WALLET_BALANCE,
  WEEKLY_EARNINGS_CHART,
} from "@/data/DashboardMock"

export function DashboardPage() {
  return (
    <div className="flex flex-col gap-6 p-6">
      <div>
        <h1 className="text-2xl font-semibold">Good morning, Jamie</h1>
        <p className="mt-1 text-sm text-muted-foreground">
          Here's how your earnings are looking today.
        </p>
      </div>

      <div className="grid grid-cols-2 gap-4 lg:grid-cols-5">
        <StatCard label="Wallet balance" value={`$${WALLET_BALANCE.toFixed(2)}`} icon={Wallet} highlighted />
        <StatCard label="Today" value={`$${EARNINGS_SUMMARY.today.toFixed(2)}`} icon={CalendarDays} />
        <StatCard label="This week" value={`$${EARNINGS_SUMMARY.weekly.toFixed(2)}`} icon={CalendarRange} />
        <StatCard label="This month" value={`$${EARNINGS_SUMMARY.monthly.toFixed(2)}`} icon={TrendingUp} />
        <StatCard label="Lifetime" value={`$${EARNINGS_SUMMARY.lifetime.toFixed(2)}`} icon={Wallet} />
      </div>

      <div className="grid grid-cols-2 gap-4 lg:grid-cols-4">
        <StatCard label="Available tasks" value={String(TASK_COUNTS.available)} icon={ClipboardList} />
        <StatCard label="Active tasks" value={String(TASK_COUNTS.active)} icon={Timer} />
        <StatCard label="Pending verification" value={String(TASK_COUNTS.pendingVerification)} icon={ShieldQuestion} />
        <StatCard label="Completed" value={String(TASK_COUNTS.completed)} icon={CheckCircle2} />
      </div>

      <div className="grid grid-cols-1 gap-4 lg:grid-cols-3">
        <Card className="rounded-2xl p-5 lg:col-span-2">
          <h2 className="font-heading text-lg font-medium">Weekly earnings</h2>
          <div className="mt-4">
            <EarningsChart data={WEEKLY_EARNINGS_CHART} />
          </div>
        </Card>

        <div className="flex flex-col gap-4">
          <DailyChallengeCard />
          <LeaderboardCard />
        </div>
      </div>

      <RecentTasksTable />
    </div>
  )
}
