import * as React from "react"
import {
  Flame,
  Gift,
  Trophy,
  Lock,
  CheckCircle2,
  Search,
  X,
  Calendar,
  Award,
  Zap,
  ArrowRight,
  RefreshCw,
} from "lucide-react"
import { motion, AnimatePresence, type Variants } from "framer-motion"

import { Button } from "@/components/ui/Button"
import { Badge } from "@/components/ui/Badge"
import { Card } from "@/components/ui/Card"
import {
  BADGES,
  MONTHLY_MILESTONES,
  PROFILE_PROGRESS,
} from "@/data/Achievements"
import { formatCurrency } from "@/lib/currency"
import { cn } from "@/lib/utils"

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
  hidden: { opacity: 0, y: 15, scale: 0.98 },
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

const getBadgeStyles = (id: string, earned: boolean) => {
  if (!earned) {
    return {
      bg: "bg-muted/30 dark:bg-muted/20",
      border: "border-border/40 dark:border-border/10",
      iconColor: "text-muted-foreground/50",
      accent: "bg-muted/20 text-muted-foreground/75",
      glow: "hover:border-border/70 hover:shadow-xs",
    }
  }

  switch (id) {
    case "first-task":
      return {
        bg: "bg-indigo-500/10 dark:bg-indigo-500/15",
        border: "border-indigo-500/20 dark:border-indigo-500/30",
        iconColor: "text-indigo-600 dark:text-indigo-400",
        accent: "bg-indigo-500/10 text-indigo-600 dark:text-indigo-400",
        glow: "hover:border-indigo-500/40 hover:shadow-lg hover:shadow-indigo-500/5",
      }
    case "streak-7":
      return {
        bg: "bg-orange-500/10 dark:bg-orange-500/15",
        border: "border-orange-500/20 dark:border-orange-500/30",
        iconColor: "text-orange-600 dark:text-orange-400",
        accent: "bg-orange-500/10 text-orange-600 dark:text-orange-400",
        glow: "hover:border-orange-500/40 hover:shadow-lg hover:shadow-orange-500/5",
      }
    case "verified":
      return {
        bg: "bg-emerald-500/10 dark:bg-emerald-500/15",
        border: "border-emerald-500/20 dark:border-emerald-500/30",
        iconColor: "text-emerald-600 dark:text-emerald-400",
        accent: "bg-emerald-500/10 text-emerald-600 dark:text-emerald-400",
        glow: "hover:border-emerald-500/40 hover:shadow-lg hover:shadow-emerald-500/5",
      }
    case "top-100":
      return {
        bg: "bg-amber-500/10 dark:bg-amber-500/15",
        border: "border-amber-500/20 dark:border-amber-500/30",
        iconColor: "text-amber-600 dark:text-amber-400",
        accent: "bg-amber-500/10 text-amber-600 dark:text-amber-400",
        glow: "hover:border-amber-500/40 hover:shadow-lg hover:shadow-amber-500/5",
      }
    case "hundred-tasks":
      return {
        bg: "bg-rose-500/10 dark:bg-rose-500/15",
        border: "border-rose-500/20 dark:border-rose-500/30",
        iconColor: "text-rose-600 dark:text-rose-400",
        accent: "bg-rose-500/10 text-rose-600 dark:text-rose-400",
        glow: "hover:border-rose-500/40 hover:shadow-lg hover:shadow-rose-500/5",
      }
    case "fast-worker":
      return {
        bg: "bg-yellow-500/10 dark:bg-yellow-500/15",
        border: "border-yellow-500/20 dark:border-yellow-500/30",
        iconColor: "text-yellow-600 dark:text-yellow-400",
        accent: "bg-yellow-500/10 text-yellow-600 dark:text-yellow-400",
        glow: "hover:border-yellow-500/40 hover:shadow-lg hover:shadow-yellow-500/5",
      }
    case "five-star":
      return {
        bg: "bg-purple-500/10 dark:bg-purple-500/15",
        border: "border-purple-500/20 dark:border-purple-500/30",
        iconColor: "text-purple-600 dark:text-purple-400",
        accent: "bg-purple-500/10 text-purple-600 dark:text-purple-400",
        glow: "hover:border-purple-500/40 hover:shadow-lg hover:shadow-purple-500/5",
      }
    case "referrer":
      return {
        bg: "bg-sky-500/10 dark:bg-sky-500/15",
        border: "border-sky-500/20 dark:border-sky-500/30",
        iconColor: "text-sky-600 dark:text-sky-400",
        accent: "bg-sky-500/10 text-sky-600 dark:text-sky-400",
        glow: "hover:border-sky-500/40 hover:shadow-lg hover:shadow-sky-500/5",
      }
    default:
      return {
        bg: "bg-primary/10",
        border: "border-primary/20",
        iconColor: "text-primary",
        accent: "bg-primary/10 text-primary",
        glow: "hover:border-primary/40 hover:shadow-lg hover:shadow-primary/5",
      }
  }
}

const getBadgeProgressText = (id: string, earned: boolean) => {
  if (earned) return "Completed"
  switch (id) {
    case "top-100":
      return "Rank: #142 (Goal: Top 100)"
    case "fast-worker":
      return "Progress: 6 / 10 in a day"
    case "five-star":
      return "Approval: 96% (Goal: 100%)"
    default:
      return "Locked"
  }
}

const getMilestoneProgress = (id: string) => {
  switch (id) {
    case "1":
      return {
        current: 50,
        target: 50,
        percent: 100,
        text: "50 / 50 tasks completed",
      }
    case "2":
      return {
        current: 150000,
        target: 150000,
        percent: 100,
        text: "₦150,000 / ₦150,000 earned",
      }
    case "3":
      return {
        current: 2,
        target: 3,
        percent: 66,
        text: "2 / 3 referrals completed",
      }
    default:
      return { current: 0, target: 100, percent: 0, text: "" }
  }
}

const WEEK_DAYS = [
  { day: "Mon", active: true, label: "July 12" },
  { day: "Tue", active: true, label: "July 13" },
  { day: "Wed", active: true, label: "July 14" },
  { day: "Thu", active: true, label: "July 15" },
  { day: "Fri", active: true, label: "July 16" },
  { day: "Sat", active: true, label: "July 17" },
  { day: "Sun", active: false, label: "July 18" },
]

export function AchievementsPage() {
  const [searchQuery, setSearchQuery] = React.useState("")
  const [filterTab, setFilterTab] = React.useState<
    "All" | "Unlocked" | "Locked"
  >("All")

  const xpPercent = Math.round(
    (PROFILE_PROGRESS.xp / PROFILE_PROGRESS.xpForNextLevel) * 100
  )

  const filteredBadges = React.useMemo(() => {
    return BADGES.filter((badge) => {
      const matchesSearch =
        badge.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
        badge.description.toLowerCase().includes(searchQuery.toLowerCase())

      if (filterTab === "Unlocked") return matchesSearch && badge.earned
      if (filterTab === "Locked") return matchesSearch && !badge.earned
      return matchesSearch
    })
  }, [searchQuery, filterTab])

  return (
    <motion.div
      variants={containerVariants}
      initial="hidden"
      animate="show"
      className="mx-auto flex w-full max-w-7xl flex-col gap-6 p-4 sm:p-6"
    >
      {/* Page Header */}
      <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-center">
        <div>
          <div className="mb-2 inline-flex items-center gap-2 rounded-full border border-primary/20 bg-primary/10 px-3 py-1 text-xs font-bold text-primary">
            <Trophy className="size-3.5" /> Performance Hub
          </div>
          <h1 className="font-heading text-2xl font-extrabold tracking-tight text-foreground sm:text-3xl">
            Achievements & Guild Rank
          </h1>
          <p className="mt-1 text-xs text-muted-foreground sm:text-sm">
            Build your streak, complete milestones, unlock exclusive badges, and
            claim bonus payouts.
          </p>
        </div>
      </div>

      {/* Bento Grid Header Cards */}
      <div className="grid w-full grid-cols-1 gap-5 md:grid-cols-3">
        {/* Card 1: Level Progress (Vibrant centerpiece) */}
        <motion.div variants={itemVariants}>
          <Card className="relative flex h-full flex-col justify-between overflow-hidden rounded-3xl border border-primary/20 bg-linear-to-br from-neutral-950 via-neutral-900 to-emerald-950/40 p-5.5 text-white shadow-[0_4px_20px_-4px_rgba(0,0,0,0.05)]">
            {/* Background Accent Glows */}
            <div className="pointer-events-none absolute -top-10 -right-10 size-40 rounded-full bg-primary/15 blur-3xl" />
            <div className="pointer-events-none absolute -bottom-10 -left-10 size-32 rounded-full bg-emerald-500/10 blur-2xl" />

            <div className="space-y-4">
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-2.5">
                  <div className="flex size-10 items-center justify-center rounded-xl border border-white/10 bg-white/10 text-emerald-400">
                    <Trophy className="size-5 fill-emerald-400/15" />
                  </div>
                  <div>
                    <h2 className="font-heading text-xs font-semibold tracking-wider text-emerald-400 uppercase">
                      Guild Rank
                    </h2>
                    <p className="text-sm font-extrabold text-white">
                      Elite Contributor
                    </p>
                  </div>
                </div>
                <Badge
                  variant="outline"
                  className="rounded-full border-emerald-500/30 bg-emerald-500/10 px-2.5 text-[10px] font-bold text-emerald-400"
                >
                  Level {PROFILE_PROGRESS.level}
                </Badge>
              </div>

              <div className="space-y-1">
                <span className="text-[10px] font-bold text-slate-300/80 uppercase">
                  Experience Level Progress
                </span>
                <div className="flex items-baseline gap-1.5">
                  <span className="font-heading text-2xl font-extrabold tracking-tight text-white sm:text-3xl">
                    {PROFILE_PROGRESS.xp.toLocaleString()}
                  </span>
                  <span className="text-xs font-semibold text-slate-400">
                    / {PROFILE_PROGRESS.xpForNextLevel.toLocaleString()} XP
                  </span>
                </div>
              </div>

              {/* Custom Shiny Progress Bar */}
              <div className="space-y-1.5">
                <div className="p-0.2 relative h-2.5 w-full overflow-hidden rounded-full border border-white/5 bg-white/10">
                  <div
                    className="h-full rounded-full bg-linear-to-r from-emerald-400 via-teal-300 to-primary shadow-[0_0_12px_rgba(52,211,153,0.4)] transition-all duration-500"
                    style={{ width: `${xpPercent}%` }}
                  />
                </div>
                <p className="text-[10px] font-medium text-slate-300/80">
                  Earn{" "}
                  <strong className="text-white">
                    {PROFILE_PROGRESS.xpForNextLevel - PROFILE_PROGRESS.xp} XP
                  </strong>{" "}
                  more to unlock Level {PROFILE_PROGRESS.level + 1}.
                </p>
              </div>
            </div>
          </Card>
        </motion.div>

        {/* Card 2: Streak info (Checks & Flame) */}
        <motion.div variants={itemVariants}>
          <Card className="group relative flex h-full flex-col justify-between overflow-hidden rounded-3xl border border-border/40 bg-card p-5.5 shadow-[0_4px_20px_-4px_rgba(0,0,0,0.05)] transition-all duration-300 before:absolute before:top-0 before:right-0 before:left-0 before:h-[2.5px] before:rounded-t-3xl before:bg-linear-to-r before:from-orange-500/50 before:via-amber-400/30 before:to-transparent hover:shadow-[0_8px_30px_-6px_rgba(0,0,0,0.08)]">
            <div className="pointer-events-none absolute -top-10 -right-10 size-36 rounded-full bg-orange-500/5 blur-2xl transition-all duration-300 group-hover:bg-orange-500/10" />

            <div>
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-3">
                  <div className="flex size-10 items-center justify-center rounded-xl border border-orange-500/20 bg-orange-500/10 text-orange-500 shadow-2xs transition-transform duration-300 group-hover:scale-105">
                    <Flame className="size-5 animate-pulse fill-orange-500/10" />
                  </div>
                  <div>
                    <h2 className="font-heading text-sm font-bold text-foreground">
                      Activity Streak
                    </h2>
                    <p className="text-[10px] font-semibold tracking-wider text-muted-foreground uppercase">
                      Daily check-in
                    </p>
                  </div>
                </div>
                <Badge
                  variant="outline"
                  className="rounded-full border-orange-500/20 bg-orange-500/5 px-2.5 font-extrabold text-orange-500"
                >
                  Streak Active
                </Badge>
              </div>

              <div className="mt-4 flex items-baseline gap-1.5">
                <span className="font-heading text-2xl font-extrabold tracking-tight text-foreground sm:text-3xl">
                  {PROFILE_PROGRESS.currentStreak} days
                </span>
                <span className="text-xs font-semibold text-muted-foreground">
                  (Best: {PROFILE_PROGRESS.longestStreak} days)
                </span>
              </div>
            </div>

            {/* Week Days Tracker */}
            <div className="mt-4 border-t border-border/40 pt-3.5">
              <p className="mb-2 text-[10px] font-bold tracking-wider text-muted-foreground uppercase">
                Weekly Check-in
              </p>
              <div className="flex items-center justify-between gap-1">
                {WEEK_DAYS.map((day) => (
                  <div
                    key={day.day}
                    className="flex flex-1 flex-col items-center gap-1.5"
                  >
                    <div
                      className={cn(
                        "flex size-7.5 items-center justify-center rounded-xl text-[10px] font-bold transition-all duration-300",
                        day.active
                          ? "border border-orange-500/20 bg-orange-500/10 text-orange-500 shadow-xs"
                          : "border border-border/50 bg-muted text-muted-foreground/60"
                      )}
                      title={day.label}
                    >
                      {day.active ? (
                        <Flame className="size-3.5 fill-orange-500/10" />
                      ) : (
                        <span>{day.day[0]}</span>
                      )}
                    </div>
                    <span className="text-[9px] font-bold text-muted-foreground/80">
                      {day.day}
                    </span>
                  </div>
                ))}
              </div>
            </div>
          </Card>
        </motion.div>

        {/* Card 3: Badges info */}
        <motion.div variants={itemVariants}>
          <Card className="group relative flex h-full flex-col justify-between overflow-hidden rounded-3xl border border-border/40 bg-card p-5.5 shadow-[0_4px_20px_-4px_rgba(0,0,0,0.05)] transition-all duration-300 before:absolute before:top-0 before:right-0 before:left-0 before:h-[2.5px] before:rounded-t-3xl before:bg-linear-to-r before:from-sky-500/50 before:via-indigo-400/30 before:to-transparent hover:shadow-[0_8px_30px_-6px_rgba(0,0,0,0.08)]">
            <div className="pointer-events-none absolute -top-10 -right-10 size-36 rounded-full bg-sky-500/5 blur-2xl transition-all duration-300 group-hover:bg-sky-500/10" />

            <div>
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-3">
                  <div className="flex size-10 items-center justify-center rounded-xl border border-sky-500/20 bg-sky-500/10 text-sky-500 shadow-2xs transition-transform duration-300 group-hover:scale-105">
                    <Gift className="size-5 fill-sky-500/10" />
                  </div>
                  <div>
                    <h2 className="font-heading text-sm font-bold text-foreground">
                      Badges Unlocked
                    </h2>
                    <p className="text-[10px] font-semibold tracking-wider text-muted-foreground uppercase">
                      Trophies catalog
                    </p>
                  </div>
                </div>
                <Badge
                  variant="outline"
                  className="rounded-full border-sky-500/20 bg-sky-500/5 px-2.5 font-extrabold text-sky-500"
                >
                  {Math.round(
                    (BADGES.filter((b) => b.earned).length / BADGES.length) *
                      100
                  )}
                  % Done
                </Badge>
              </div>

              <div className="mt-4">
                <span className="font-heading text-2xl font-extrabold tracking-tight text-foreground sm:text-3xl">
                  {BADGES.filter((b) => b.earned).length}
                </span>
                <span className="text-xs font-semibold text-muted-foreground">
                  / {BADGES.length} Badges
                </span>
              </div>
            </div>

            <div className="mt-4 space-y-1 border-t border-border/40 pt-3.5">
              <span className="block text-[10px] font-bold tracking-wider text-muted-foreground uppercase">
                Next closest Badge
              </span>
              <div className="flex items-center gap-2 rounded-xl border border-border/40 bg-muted/40 p-2">
                <div className="rounded border border-yellow-500/20 bg-yellow-500/10 p-1 text-yellow-600 dark:text-yellow-400">
                  <Zap className="size-3.5" />
                </div>
                <div className="min-w-0 flex-1">
                  <span className="block truncate text-[11px] font-bold text-foreground">
                    Speed runner
                  </span>
                  <div className="mt-0.5 flex items-center justify-between text-[9px] font-medium text-muted-foreground">
                    <span>6 / 10 tasks in a day</span>
                    <span className="font-bold text-yellow-600 dark:text-yellow-400">
                      60%
                    </span>
                  </div>
                </div>
              </div>
            </div>
          </Card>
        </motion.div>
      </div>

      {/* Badges Toolbar Filter and Search */}
      <motion.div variants={itemVariants}>
        <div className="flex flex-col items-stretch justify-between gap-3 rounded-3xl border border-border/40 bg-card p-4 shadow-[0_4px_20px_-4px_rgba(0,0,0,0.05)] md:flex-row md:items-center">
          {/* Search Input */}
          <div className="relative flex-1">
            <Search className="pointer-events-none absolute top-1/2 left-3.5 size-4 -translate-y-1/2 text-muted-foreground" />
            <input
              type="text"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder="Search badges by title or description..."
              className="w-full rounded-2xl border border-border/40 bg-muted/40 py-2 pr-9 pl-10 text-xs font-semibold outline-hidden transition-colors duration-200 hover:bg-muted/60 focus:border-primary/50 focus:bg-background sm:text-sm dark:hover:bg-muted/30"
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

          {/* Filter Tabs */}
          <div className="flex shrink-0 scrollbar-none items-center gap-1.5 overflow-x-auto">
            {(["All", "Unlocked", "Locked"] as const).map((tab) => {
              const isActive = filterTab === tab
              const count =
                tab === "All"
                  ? BADGES.length
                  : tab === "Unlocked"
                    ? BADGES.filter((b) => b.earned).length
                    : BADGES.filter((b) => !b.earned).length

              return (
                <button
                  key={tab}
                  onClick={() => setFilterTab(tab)}
                  className={cn(
                    "relative flex cursor-pointer items-center gap-2 overflow-hidden rounded-2xl border-0 px-4 py-2 text-xs font-bold whitespace-nowrap transition-all",
                    isActive
                      ? "bg-primary font-extrabold text-primary-foreground shadow-md shadow-primary/20"
                      : "bg-muted/40 text-muted-foreground hover:bg-muted/75 hover:text-foreground"
                  )}
                >
                  <span>{tab === "All" ? "All Badges" : tab}</span>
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
        </div>
      </motion.div>

      {/* Badges Grid */}
      <AnimatePresence mode="popLayout">
        {filteredBadges.length === 0 ? (
          <motion.div
            key="empty-badges"
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0, scale: 0.95 }}
            className="flex w-full flex-col items-center justify-center space-y-4 rounded-3xl border border-dashed border-border/80 bg-card/40 px-4 py-16 text-center"
          >
            <div className="rounded-3xl border border-border/50 bg-muted/60 p-4 text-muted-foreground">
              <Search className="size-8 stroke-[1.5] text-primary" />
            </div>
            <div className="max-w-md space-y-1">
              <h3 className="font-heading text-base font-bold text-foreground">
                No badges match your search
              </h3>
              <p className="text-xs text-muted-foreground">
                We couldn't find any badges with the keyword "{searchQuery}".
                Try refining your search query or reset your filters.
              </p>
            </div>
            <Button
              variant="outline"
              onClick={() => {
                setSearchQuery("")
                setFilterTab("All")
              }}
              className="gap-1.5 rounded-2xl text-xs font-bold"
            >
              <RefreshCw className="size-3.5" /> Reset Filters
            </Button>
          </motion.div>
        ) : (
          <motion.div
            key="grid-badges"
            variants={containerVariants}
            initial="hidden"
            animate="show"
            className="grid w-full grid-cols-1 gap-4 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4"
          >
            {filteredBadges.map((badge) => {
              const styles = getBadgeStyles(badge.id, badge.earned)
              const badgeProgress = getBadgeProgressText(badge.id, badge.earned)

              return (
                <motion.div
                  key={badge.id}
                  variants={itemVariants}
                  layout
                  className="h-full"
                >
                  <Card
                    className={cn(
                      "group flex h-full flex-col justify-between rounded-3xl border bg-card p-5 transition-all duration-300",
                      styles.border,
                      styles.glow
                    )}
                  >
                    <div className="space-y-4">
                      {/* Badge Icon & Earned Status */}
                      <div className="flex items-center justify-between">
                        <div
                          className={cn(
                            "flex size-12 items-center justify-center rounded-2xl border transition-transform duration-300 group-hover:scale-105",
                            styles.bg,
                            styles.border,
                            styles.iconColor
                          )}
                        >
                          <badge.icon className="size-6 stroke-[2]" />
                        </div>

                        {badge.earned ? (
                          <Badge
                            variant="default"
                            className="h-5.5 gap-1 rounded-full border border-emerald-500/20 bg-emerald-500/10 font-bold text-emerald-600 dark:text-emerald-400"
                          >
                            <CheckCircle2 className="size-3" /> Unlocked
                          </Badge>
                        ) : (
                          <Badge
                            variant="outline"
                            className="h-5.5 gap-1 rounded-full border-border bg-muted/20 font-bold text-muted-foreground/75"
                          >
                            <Lock className="size-3" /> Locked
                          </Badge>
                        )}
                      </div>

                      {/* Title & Description */}
                      <div className="space-y-1">
                        <h3 className="font-heading text-sm font-extrabold text-foreground transition-colors group-hover:text-primary">
                          {badge.title}
                        </h3>
                        <p className="text-xs leading-relaxed text-muted-foreground">
                          {badge.description}
                        </p>
                      </div>
                    </div>

                    {/* Progress / Status Footer */}
                    <div className="mt-4 flex items-center justify-between border-t border-border/40 pt-3.5 text-[11.5px] font-bold">
                      <span className="text-muted-foreground/80">
                        Requirement
                      </span>
                      <span
                        className={cn(
                          "rounded-lg border px-2 py-0.5",
                          badge.earned
                            ? "border-emerald-500/10 bg-emerald-500/10 text-emerald-600 dark:text-emerald-400"
                            : "border-border/50 bg-muted text-muted-foreground/80"
                        )}
                      >
                        {badgeProgress}
                      </span>
                    </div>
                  </Card>
                </motion.div>
              )
            })}
          </motion.div>
        )}
      </AnimatePresence>

      {/* Monthly Milestones Section */}
      <motion.div variants={itemVariants}>
        <Card className="relative overflow-hidden rounded-3xl border border-border/40 bg-card p-5.5 shadow-[0_4px_20px_-4px_rgba(0,0,0,0.05)]">
          <div className="pointer-events-none absolute top-0 right-0 size-32 rounded-full bg-primary/5 blur-2xl" />

          <div className="flex items-center justify-between border-b border-border/40 pb-3">
            <div>
              <h2 className="flex items-center gap-1.5 font-heading text-base font-extrabold text-foreground">
                <Calendar className="animate-pulse-subtle size-4.5 text-primary" />{" "}
                Monthly Milestones
              </h2>
              <p className="text-[9px] font-semibold text-muted-foreground uppercase">
                Limited-time quests
              </p>
            </div>
            <Badge
              variant="outline"
              className="rounded-full border-primary/20 bg-primary/5 px-2.5 py-0.5 font-extrabold text-primary"
            >
              July Quest Pool
            </Badge>
          </div>

          <div className="mt-5 flex flex-col gap-4">
            {MONTHLY_MILESTONES.map((milestone) => {
              const progress = getMilestoneProgress(milestone.id)
              const isCompleted = !!milestone.achievedDate

              return (
                <div
                  key={milestone.id}
                  className={cn(
                    "group/milestone relative flex flex-col justify-between gap-4 rounded-2xl border p-4 transition-all duration-300 sm:flex-row sm:items-center",
                    isCompleted
                      ? "border-emerald-500/20 bg-emerald-500/5 hover:border-emerald-500/30 dark:border-emerald-500/10"
                      : "border-border/50 bg-muted/30 hover:border-primary/30"
                  )}
                >
                  <div className="flex-1 space-y-3">
                    <div className="flex items-center gap-2">
                      <span
                        className={cn(
                          "flex size-6 items-center justify-center rounded-lg border text-[10px] font-bold",
                          isCompleted
                            ? "border-emerald-500/20 bg-emerald-500/15 text-emerald-500"
                            : "border-border/80 bg-muted text-muted-foreground/80"
                        )}
                      >
                        {isCompleted ? (
                          <CheckCircle2 className="size-3.5" />
                        ) : (
                          <span>{milestone.id}</span>
                        )}
                      </span>
                      <div>
                        <p className="text-sm font-extrabold text-foreground transition-colors group-hover/milestone:text-primary">
                          {milestone.title}
                        </p>
                        {milestone.achievedDate ? (
                          <p className="mt-0.5 text-[10px] font-semibold text-emerald-600/80 dark:text-emerald-400/80">
                            Achieved on {milestone.achievedDate}
                          </p>
                        ) : (
                          <p className="mt-0.5 text-[10px] text-muted-foreground">
                            In progress • {progress.text}
                          </p>
                        )}
                      </div>
                    </div>

                    {/* Milestone Progress Bar */}
                    <div className="max-w-md pl-8">
                      <div className="p-0.2 relative h-2 w-full overflow-hidden rounded-full border border-border/40 bg-muted/80">
                        <div
                          className={cn(
                            "h-full rounded-full transition-all duration-500",
                            isCompleted
                              ? "bg-emerald-500 shadow-[0_0_8px_rgba(16,185,129,0.3)]"
                              : "bg-primary shadow-[0_0_8px_rgba(var(--primary),0.3)]"
                          )}
                          style={{ width: `${progress.percent}%` }}
                        />
                      </div>
                    </div>
                  </div>

                  <div className="flex shrink-0 items-center gap-3 self-end sm:self-center">
                    <div className="text-right">
                      <span className="block text-[10px] font-bold text-muted-foreground uppercase">
                        Reward
                      </span>
                      <span
                        className={cn(
                          "block font-heading text-sm font-extrabold sm:text-base",
                          isCompleted
                            ? "text-emerald-600 dark:text-emerald-400"
                            : "text-primary"
                        )}
                      >
                        +{formatCurrency(milestone.reward)}
                      </span>
                    </div>
                    <div
                      className={cn(
                        "flex items-center justify-center rounded-xl border p-2 transition-all duration-300",
                        isCompleted
                          ? "border-emerald-500/20 bg-emerald-500/15 text-emerald-500 group-hover/milestone:scale-105"
                          : "border-border/80 bg-muted text-muted-foreground/60 group-hover/milestone:scale-105 group-hover/milestone:border-primary/20 group-hover/milestone:bg-primary/10 group-hover/milestone:text-primary"
                      )}
                    >
                      {isCompleted ? (
                        <Award className="size-4" />
                      ) : (
                        <ArrowRight className="size-4" />
                      )}
                    </div>
                  </div>
                </div>
              )
            })}
          </div>
        </Card>
      </motion.div>
    </motion.div>
  )
}
