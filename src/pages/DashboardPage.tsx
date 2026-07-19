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
      className="mx-auto flex w-full max-w-7xl flex-col gap-6 p-4 sm:p-6"
    >
      {/* Main Streamlined Bento Grid */}
      <div className="grid w-full grid-cols-1 gap-5 md:grid-cols-2 lg:grid-cols-4">
        {/* Row 1: Balance Card (2 cols) & Daily Challenge (2 cols) */}
        <motion.div variants={itemVariants} className="lg:col-span-2">
          <DashboardBalanceCard
            balance={WALLET_BALANCE}
            trendPercent={rangeData.earnedTrend}
          />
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
        <motion.div
          variants={itemVariants}
          className="flex flex-col lg:col-span-2"
        >
          <LeaderboardCard />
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
                onValueChange={(v) => setRange(v as RangeKey)}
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
