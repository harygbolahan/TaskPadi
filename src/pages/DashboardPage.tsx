import * as React from "react"
import { motion, type Variants } from "framer-motion"

import { Card } from "@/components/ui/Card"
import { Tabs, TabsList, TabsTrigger } from "@/components/ui/Tabs"
import { DashboardBalanceCard } from "@/components/dashboard/DashboardBalanceCard"
import { DailyChallengeCard } from "@/components/dashboard/DailyChallengeCard"
import { TaskCategoriesCard } from "@/components/dashboard/TaskCategoriesCard"
import { ReferralLinkCard } from "@/components/dashboard/ReferralLinkCard"
import { LeaderboardCard } from "@/components/dashboard/LeaderboardCard"
import { RecentTasksTable } from "@/components/dashboard/RecentTasksTable"
import { EarningsAreaChart } from "@/components/dashboard/EarningsAreaChart"
import {
  RANGE_DATA,
  RANGE_OPTIONS,
  WALLET_BALANCE,
  type RangeKey,
} from "@/data/DashboardMock"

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
  const [range, setRange] = React.useState<RangeKey>("week")
  const rangeData = RANGE_DATA[range]

  return (
    <motion.div
      variants={containerVariants}
      initial="hidden"
      animate="show"
      className="flex flex-col gap-6 p-4 sm:p-6 max-w-7xl mx-auto w-full"
    >
      {/* Main Streamlined Bento Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-5 w-full">
        {/* Row 1: Balance Card (2 cols) & Daily Challenge (2 cols) */}
        <motion.div variants={itemVariants} className="lg:col-span-2">
          <DashboardBalanceCard balance={WALLET_BALANCE} trendPercent={rangeData.earnedTrend} />
        </motion.div>

        <motion.div variants={itemVariants} className="lg:col-span-2">
          <DailyChallengeCard />
        </motion.div>

        {/* Row 2: Task Categories (2 cols) & Referral Link (2 cols) */}
        <motion.div variants={itemVariants} className="lg:col-span-2">
          <TaskCategoriesCard />
        </motion.div>

        <motion.div variants={itemVariants} className="lg:col-span-2">
          <ReferralLinkCard />
        </motion.div>

        {/* Row 3: Leaderboard (2 cols) & Earnings Chart (2 cols) */}
        <motion.div variants={itemVariants} className="lg:col-span-2 flex flex-col">
          <LeaderboardCard />
        </motion.div>

        <motion.div variants={itemVariants} className="lg:col-span-2 flex flex-col">
          <Card className="relative overflow-hidden rounded-3xl border-0 p-5.5 shadow-[0_4px_20px_-4px_rgba(0,0,0,0.05)] hover:shadow-[0_8px_30px_-6px_rgba(0,0,0,0.08)] transition-all duration-300 flex flex-col justify-between h-full before:absolute before:top-0 before:left-0 before:right-0 before:h-[2.5px] before:bg-gradient-to-r before:from-primary/50 before:via-emerald-400/30 before:to-transparent before:rounded-t-3xl">
            <div className="flex items-center justify-between border-b border-border/40 pb-3">
              <div>
                <h2 className="font-heading text-base font-extrabold text-foreground">Earnings Performance</h2>
                <p className="text-[9px] text-muted-foreground uppercase font-semibold">Analytics overview</p>
              </div>
              <Tabs value={range} onValueChange={(v) => setRange(v as RangeKey)}>
                <TabsList className="bg-muted/50 p-0.5 border border-border/40 rounded-lg">
                  {RANGE_OPTIONS.map((option) => (
                    <TabsTrigger key={option.key} value={option.key} className="text-xs font-semibold px-3 py-1">
                      {option.label}
                    </TabsTrigger>
                  ))}
                </TabsList>
              </Tabs>
            </div>
            <div className="mt-4 flex-1">
              <EarningsAreaChart data={rangeData.chart} />
            </div>
          </Card>
        </motion.div>

        {/* Row 4: Recent Tasks Activity Table (Full width) */}
        <motion.div variants={itemVariants} className="lg:col-span-full">
          <RecentTasksTable />
        </motion.div>
      </div>
    </motion.div>
  )
}
