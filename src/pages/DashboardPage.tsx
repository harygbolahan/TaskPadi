import * as React from "react"
import {
  Wallet,
  TrendingUp,
  CheckCircle2,
  CalendarDays,
  ClipboardList,
  Timer,
  ShieldQuestion,
  ArrowDownLeft,
  ArrowUpRight,
} from "lucide-react"

import { Card } from "@/components/ui/Card"
import { Tabs, TabsList, TabsTrigger } from "@/components/ui/Tabs"
import { DailyChallengeCard } from "@/components/dashboard/DailyChallengeCard"
import { EarningsAreaChart } from "@/components/dashboard/EarningsAreaChart"
import { LeaderboardCard } from "@/components/dashboard/LeaderboardCard"
import { OverviewCard } from "@/components/dashboard/OverviewCard"
import { PromoBanner } from "@/components/dashboard/PromoBanner"
import { RecentTasksTable } from "@/components/dashboard/RecentTasksTable"
import { StatCard } from "@/components/dashboard/StatCard"
import {
  EARNINGS_SUMMARY,
  RANGE_DATA,
  RANGE_OPTIONS,
  TASK_COUNTS,
  WALLET_BALANCE,
  type RangeKey,
} from "@/data/DashboardMock"
import { formatCurrency } from "@/lib/currency"

export function DashboardPage() {
  const [range, setRange] = React.useState<RangeKey>("week")
  const rangeData = RANGE_DATA[range]

  return (
    <div className="flex flex-col gap-6 p-4 sm:p-6">
      <div>
        <h1 className="text-2xl font-semibold">Good morning, Jamie 👋</h1>
        <p className="mt-1 text-sm text-muted-foreground">
          Here's how your earnings are looking today.
        </p>
      </div>

      <PromoBanner />

      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
        <StatCard
          label="Wallet balance"
          value={formatCurrency(WALLET_BALANCE)}
          icon={Wallet}
          variant="dark"
        />
        <StatCard
          label="This month"
          value={formatCurrency(EARNINGS_SUMMARY.monthly)}
          icon={TrendingUp}
          variant="primary"
        />
        <StatCard
          label="Completed tasks"
          value={String(TASK_COUNTS.completed)}
          icon={CheckCircle2}
          variant="dark"
        />
        <StatCard
          label="Today's earnings"
          value={formatCurrency(EARNINGS_SUMMARY.today)}
          icon={CalendarDays}
          variant="primary"
        />
      </div>

      <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
        <h2 className="text-lg font-semibold">Overview</h2>
        <Tabs value={range} onValueChange={(v) => setRange(v as RangeKey)}>
          <TabsList className="w-full sm:w-auto">
            {RANGE_OPTIONS.map((option) => (
              <TabsTrigger key={option.key} value={option.key} className="flex-1 sm:flex-none">
                {option.label}
              </TabsTrigger>
            ))}
          </TabsList>
        </Tabs>
      </div>

      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
        <OverviewCard
          label="Total earned"
          value={formatCurrency(rangeData.earned)}
          description="Total revenue generated"
          icon={TrendingUp}
        />
        <OverviewCard
          label="Tasks completed"
          value={String(rangeData.tasksCompleted)}
          description="Completed transactions"
          icon={ClipboardList}
        />
        <OverviewCard
          label="Pending earnings"
          value={formatCurrency(rangeData.pendingEarnings)}
          description="Incoming payments"
          icon={ArrowDownLeft}
        />
        <OverviewCard
          label="Total withdrawn"
          value={formatCurrency(rangeData.withdrawn)}
          description="Outgoing payments"
          icon={ArrowUpRight}
          tone="destructive"
        />
      </div>

      <Card className="rounded-2xl p-5">
        <h2 className="font-heading text-lg font-medium">Earnings</h2>
        <div className="mt-4">
          <EarningsAreaChart data={rangeData.chart} />
        </div>
      </Card>

      <div className="grid grid-cols-1 gap-4 lg:grid-cols-2">
        <DailyChallengeCard />
        <LeaderboardCard />
      </div>

      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
        <StatCard label="Available tasks" value={String(TASK_COUNTS.available)} icon={ClipboardList} />
        <StatCard label="Active tasks" value={String(TASK_COUNTS.active)} icon={Timer} />
        <StatCard label="Pending verification" value={String(TASK_COUNTS.pendingVerification)} icon={ShieldQuestion} />
        <StatCard label="Completed" value={String(TASK_COUNTS.completed)} icon={CheckCircle2} />
      </div>

      <RecentTasksTable />
    </div>
  )
}
