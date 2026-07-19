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
  RefreshCw
} from "lucide-react"
import { motion, AnimatePresence, type Variants } from "framer-motion"

import { Button } from "@/components/ui/Button"
import { Badge } from "@/components/ui/Badge"
import { Card } from "@/components/ui/Card"
import { BADGES, MONTHLY_MILESTONES, PROFILE_PROGRESS } from "@/data/Achievements"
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
      glow: "hover:border-border/70 hover:shadow-xs"
    }
  }

  switch (id) {
    case "first-task":
      return {
        bg: "bg-indigo-500/10 dark:bg-indigo-500/15",
        border: "border-indigo-500/20 dark:border-indigo-500/30",
        iconColor: "text-indigo-600 dark:text-indigo-400",
        accent: "bg-indigo-500/10 text-indigo-600 dark:text-indigo-400",
        glow: "hover:border-indigo-500/40 hover:shadow-lg hover:shadow-indigo-500/5"
      }
    case "streak-7":
      return {
        bg: "bg-orange-500/10 dark:bg-orange-500/15",
        border: "border-orange-500/20 dark:border-orange-500/30",
        iconColor: "text-orange-600 dark:text-orange-400",
        accent: "bg-orange-500/10 text-orange-600 dark:text-orange-400",
        glow: "hover:border-orange-500/40 hover:shadow-lg hover:shadow-orange-500/5"
      }
    case "verified":
      return {
        bg: "bg-emerald-500/10 dark:bg-emerald-500/15",
        border: "border-emerald-500/20 dark:border-emerald-500/30",
        iconColor: "text-emerald-600 dark:text-emerald-400",
        accent: "bg-emerald-500/10 text-emerald-600 dark:text-emerald-400",
        glow: "hover:border-emerald-500/40 hover:shadow-lg hover:shadow-emerald-500/5"
      }
    case "top-100":
      return {
        bg: "bg-amber-500/10 dark:bg-amber-500/15",
        border: "border-amber-500/20 dark:border-amber-500/30",
        iconColor: "text-amber-600 dark:text-amber-400",
        accent: "bg-amber-500/10 text-amber-600 dark:text-amber-400",
        glow: "hover:border-amber-500/40 hover:shadow-lg hover:shadow-amber-500/5"
      }
    case "hundred-tasks":
      return {
        bg: "bg-rose-500/10 dark:bg-rose-500/15",
        border: "border-rose-500/20 dark:border-rose-500/30",
        iconColor: "text-rose-600 dark:text-rose-400",
        accent: "bg-rose-500/10 text-rose-600 dark:text-rose-400",
        glow: "hover:border-rose-500/40 hover:shadow-lg hover:shadow-rose-500/5"
      }
    case "fast-worker":
      return {
        bg: "bg-yellow-500/10 dark:bg-yellow-500/15",
        border: "border-yellow-500/20 dark:border-yellow-500/30",
        iconColor: "text-yellow-600 dark:text-yellow-400",
        accent: "bg-yellow-500/10 text-yellow-600 dark:text-yellow-400",
        glow: "hover:border-yellow-500/40 hover:shadow-lg hover:shadow-yellow-500/5"
      }
    case "five-star":
      return {
        bg: "bg-purple-500/10 dark:bg-purple-500/15",
        border: "border-purple-500/20 dark:border-purple-500/30",
        iconColor: "text-purple-600 dark:text-purple-400",
        accent: "bg-purple-500/10 text-purple-600 dark:text-purple-400",
        glow: "hover:border-purple-500/40 hover:shadow-lg hover:shadow-purple-500/5"
      }
    case "referrer":
      return {
        bg: "bg-sky-500/10 dark:bg-sky-500/15",
        border: "border-sky-500/20 dark:border-sky-500/30",
        iconColor: "text-sky-600 dark:text-sky-400",
        accent: "bg-sky-500/10 text-sky-600 dark:text-sky-400",
        glow: "hover:border-sky-500/40 hover:shadow-lg hover:shadow-sky-500/5"
      }
    default:
      return {
        bg: "bg-primary/10",
        border: "border-primary/20",
        iconColor: "text-primary",
        accent: "bg-primary/10 text-primary",
        glow: "hover:border-primary/40 hover:shadow-lg hover:shadow-primary/5"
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
      return { current: 50, target: 50, percent: 100, text: "50 / 50 tasks completed" }
    case "2":
      return { current: 150000, target: 150000, percent: 100, text: "₦150,000 / ₦150,000 earned" }
    case "3":
      return { current: 2, target: 3, percent: 66, text: "2 / 3 referrals completed" }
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
  const [filterTab, setFilterTab] = React.useState<"All" | "Unlocked" | "Locked">("All")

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
      className="flex flex-col gap-6 p-4 sm:p-6 max-w-7xl mx-auto w-full"
    >
      {/* Page Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-primary/10 border border-primary/20 text-xs font-bold text-primary mb-2">
            <Trophy className="size-3.5" /> Performance Hub
          </div>
          <h1 className="text-2xl sm:text-3xl font-extrabold font-heading text-foreground tracking-tight">
            Achievements & Guild Rank
          </h1>
          <p className="text-xs sm:text-sm text-muted-foreground mt-1">
            Build your streak, complete milestones, unlock exclusive badges, and claim bonus payouts.
          </p>
        </div>
      </div>

      {/* Bento Grid Header Cards */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-5 w-full">
        {/* Card 1: Level Progress (Vibrant centerpiece) */}
        <motion.div variants={itemVariants}>
          <Card className="relative overflow-hidden rounded-3xl bg-gradient-to-br from-neutral-950 via-neutral-900 to-emerald-950/40 border border-primary/20 p-5.5 shadow-[0_4px_20px_-4px_rgba(0,0,0,0.05)] h-full flex flex-col justify-between text-white">
            {/* Background Accent Glows */}
            <div className="absolute -right-10 -top-10 size-40 rounded-full bg-primary/15 blur-3xl pointer-events-none" />
            <div className="absolute -left-10 -bottom-10 size-32 rounded-full bg-emerald-500/10 blur-2xl pointer-events-none" />

            <div className="space-y-4">
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-2.5">
                  <div className="flex size-10 items-center justify-center rounded-xl bg-white/10 text-emerald-400 border border-white/10">
                    <Trophy className="size-5 fill-emerald-400/15" />
                  </div>
                  <div>
                    <h2 className="font-heading text-xs font-semibold text-emerald-400 uppercase tracking-wider">Guild Rank</h2>
                    <p className="text-sm font-extrabold text-white">Elite Contributor</p>
                  </div>
                </div>
                <Badge variant="outline" className="border-emerald-500/30 text-emerald-400 bg-emerald-500/10 rounded-full px-2.5 font-bold text-[10px]">
                  Level {PROFILE_PROGRESS.level}
                </Badge>
              </div>

              <div className="space-y-1">
                <span className="text-[10px] text-slate-300/80 font-bold uppercase">Experience Level Progress</span>
                <div className="flex items-baseline gap-1.5">
                  <span className="text-2xl sm:text-3xl font-extrabold font-heading text-white tracking-tight">
                    {PROFILE_PROGRESS.xp.toLocaleString()}
                  </span>
                  <span className="text-xs text-slate-400 font-semibold">
                    / {PROFILE_PROGRESS.xpForNextLevel.toLocaleString()} XP
                  </span>
                </div>
              </div>

              {/* Custom Shiny Progress Bar */}
              <div className="space-y-1.5">
                <div className="relative h-2.5 w-full rounded-full bg-white/10 overflow-hidden border border-white/5 p-0.2">
                  <div
                    className="h-full bg-gradient-to-r from-emerald-400 via-teal-300 to-primary rounded-full transition-all duration-500 shadow-[0_0_12px_rgba(52,211,153,0.4)]"
                    style={{ width: `${xpPercent}%` }}
                  />
                </div>
                <p className="text-[10px] text-slate-300/80 font-medium">
                  Earn <strong className="text-white">{PROFILE_PROGRESS.xpForNextLevel - PROFILE_PROGRESS.xp} XP</strong> more to unlock Level {PROFILE_PROGRESS.level + 1}.
                </p>
              </div>
            </div>
          </Card>
        </motion.div>

        {/* Card 2: Streak info (Checks & Flame) */}
        <motion.div variants={itemVariants}>
          <Card className="group relative overflow-hidden rounded-3xl border border-border/40 p-5.5 shadow-[0_4px_20px_-4px_rgba(0,0,0,0.05)] hover:shadow-[0_8px_30px_-6px_rgba(0,0,0,0.08)] transition-all duration-300 h-full flex flex-col justify-between before:absolute before:top-0 before:left-0 before:right-0 before:h-[2.5px] before:bg-gradient-to-r before:from-orange-500/50 before:via-amber-400/30 before:to-transparent before:rounded-t-3xl bg-card">
            <div className="absolute -right-10 -top-10 size-36 rounded-full bg-orange-500/5 blur-2xl transition-all duration-300 group-hover:bg-orange-500/10 pointer-events-none" />

            <div>
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-3">
                  <div className="flex size-10 items-center justify-center rounded-xl bg-orange-500/10 text-orange-500 border border-orange-500/20 shadow-2xs transition-transform duration-300 group-hover:scale-105">
                    <Flame className="size-5 fill-orange-500/10 animate-pulse" />
                  </div>
                  <div>
                    <h2 className="font-heading text-sm font-bold text-foreground">Activity Streak</h2>
                    <p className="text-[10px] text-muted-foreground uppercase tracking-wider font-semibold">Daily check-in</p>
                  </div>
                </div>
                <Badge variant="outline" className="border-orange-500/20 text-orange-500 bg-orange-500/5 font-extrabold rounded-full px-2.5">
                  Streak Active
                </Badge>
              </div>

              <div className="mt-4 flex items-baseline gap-1.5">
                <span className="text-2xl sm:text-3xl font-extrabold font-heading text-foreground tracking-tight">
                  {PROFILE_PROGRESS.currentStreak} days
                </span>
                <span className="text-xs text-muted-foreground font-semibold">
                  (Best: {PROFILE_PROGRESS.longestStreak} days)
                </span>
              </div>
            </div>

            {/* Week Days Tracker */}
            <div className="mt-4 pt-3.5 border-t border-border/40">
              <p className="text-[10px] font-bold text-muted-foreground uppercase tracking-wider mb-2">Weekly Check-in</p>
              <div className="flex items-center justify-between gap-1">
                {WEEK_DAYS.map((day) => (
                  <div key={day.day} className="flex flex-col items-center gap-1.5 flex-1">
                    <div
                      className={cn(
                        "size-7.5 rounded-xl flex items-center justify-center text-[10px] font-bold transition-all duration-300",
                        day.active
                          ? "bg-orange-500/10 text-orange-500 border border-orange-500/20 shadow-xs"
                          : "bg-muted text-muted-foreground/60 border border-border/50"
                      )}
                      title={day.label}
                    >
                      {day.active ? (
                        <Flame className="size-3.5 fill-orange-500/10" />
                      ) : (
                        <span>{day.day[0]}</span>
                      )}
                    </div>
                    <span className="text-[9px] font-bold text-muted-foreground/80">{day.day}</span>
                  </div>
                ))}
              </div>
            </div>
          </Card>
        </motion.div>

        {/* Card 3: Badges info */}
        <motion.div variants={itemVariants}>
          <Card className="group relative overflow-hidden rounded-3xl border border-border/40 p-5.5 shadow-[0_4px_20px_-4px_rgba(0,0,0,0.05)] hover:shadow-[0_8px_30px_-6px_rgba(0,0,0,0.08)] transition-all duration-300 h-full flex flex-col justify-between before:absolute before:top-0 before:left-0 before:right-0 before:h-[2.5px] before:bg-gradient-to-r before:from-sky-500/50 before:via-indigo-400/30 before:to-transparent before:rounded-t-3xl bg-card">
            <div className="absolute -right-10 -top-10 size-36 rounded-full bg-sky-500/5 blur-2xl transition-all duration-300 group-hover:bg-sky-500/10 pointer-events-none" />

            <div>
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-3">
                  <div className="flex size-10 items-center justify-center rounded-xl bg-sky-500/10 text-sky-500 border border-sky-500/20 shadow-2xs transition-transform duration-300 group-hover:scale-105">
                    <Gift className="size-5 fill-sky-500/10" />
                  </div>
                  <div>
                    <h2 className="font-heading text-sm font-bold text-foreground">Badges Unlocked</h2>
                    <p className="text-[10px] text-muted-foreground uppercase tracking-wider font-semibold">Trophies catalog</p>
                  </div>
                </div>
                <Badge variant="outline" className="border-sky-500/20 text-sky-500 bg-sky-500/5 font-extrabold rounded-full px-2.5">
                  {Math.round((BADGES.filter((b) => b.earned).length / BADGES.length) * 100)}% Done
                </Badge>
              </div>

              <div className="mt-4">
                <span className="text-2xl sm:text-3xl font-extrabold font-heading text-foreground tracking-tight">
                  {BADGES.filter((b) => b.earned).length}
                </span>
                <span className="text-xs text-muted-foreground font-semibold">
                  / {BADGES.length} Badges
                </span>
              </div>
            </div>

            <div className="mt-4 pt-3.5 border-t border-border/40 space-y-1">
              <span className="text-[10px] font-bold text-muted-foreground uppercase tracking-wider block">Next closest Badge</span>
              <div className="flex items-center gap-2 bg-muted/40 p-2 rounded-xl border border-border/40">
                <div className="p-1 rounded bg-yellow-500/10 border border-yellow-500/20 text-yellow-600 dark:text-yellow-400">
                  <Zap className="size-3.5" />
                </div>
                <div className="flex-1 min-w-0">
                  <span className="text-[11px] font-bold text-foreground truncate block">Speed runner</span>
                  <div className="flex items-center justify-between text-[9px] text-muted-foreground font-medium mt-0.5">
                    <span>6 / 10 tasks in a day</span>
                    <span className="text-yellow-600 dark:text-yellow-400 font-bold">60%</span>
                  </div>
                </div>
              </div>
            </div>
          </Card>
        </motion.div>
      </div>

      {/* Badges Toolbar Filter and Search */}
      <motion.div variants={itemVariants}>
        <div className="flex flex-col md:flex-row items-stretch md:items-center justify-between gap-3 bg-card p-4 rounded-3xl shadow-[0_4px_20px_-4px_rgba(0,0,0,0.05)] border border-border/40">
          {/* Search Input */}
          <div className="relative flex-1">
            <Search className="absolute left-3.5 top-1/2 -translate-y-1/2 size-4 text-muted-foreground pointer-events-none" />
            <input
              type="text"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder="Search badges by title or description..."
              className="w-full pl-10 pr-9 py-2 bg-muted/40 hover:bg-muted/60 dark:hover:bg-muted/30 focus:bg-background border border-border/40 focus:border-primary/50 rounded-2xl text-xs sm:text-sm font-semibold transition-colors duration-200 outline-hidden"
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

          {/* Filter Tabs */}
          <div className="flex items-center gap-1.5 overflow-x-auto scrollbar-none shrink-0">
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
                    "relative px-4 py-2 rounded-2xl text-xs font-bold whitespace-nowrap transition-all cursor-pointer flex items-center gap-2 border-0 overflow-hidden",
                    isActive
                      ? "bg-primary text-primary-foreground shadow-md shadow-primary/20 font-extrabold"
                      : "bg-muted/40 text-muted-foreground hover:text-foreground hover:bg-muted/75"
                  )}
                >
                  <span>{tab === "All" ? "All Badges" : tab}</span>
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
            className="w-full py-16 px-4 text-center rounded-3xl border border-dashed border-border/80 bg-card/40 flex flex-col items-center justify-center space-y-4"
          >
            <div className="p-4 rounded-3xl bg-muted/60 text-muted-foreground border border-border/50">
              <Search className="size-8 stroke-[1.5] text-primary" />
            </div>
            <div className="max-w-md space-y-1">
              <h3 className="text-base font-bold font-heading text-foreground">
                No badges match your search
              </h3>
              <p className="text-xs text-muted-foreground">
                We couldn't find any badges with the keyword "{searchQuery}". Try refining your search query or reset your filters.
              </p>
            </div>
            <Button
              variant="outline"
              onClick={() => {
                setSearchQuery("")
                setFilterTab("All")
              }}
              className="rounded-2xl text-xs font-bold gap-1.5"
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
            className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4 w-full"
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
                      "p-5 rounded-3xl border transition-all duration-300 flex flex-col justify-between h-full group bg-card",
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
                          <Badge variant="default" className="bg-emerald-500/10 text-emerald-600 dark:text-emerald-400 border border-emerald-500/20 gap-1 font-bold h-5.5 rounded-full">
                            <CheckCircle2 className="size-3" /> Unlocked
                          </Badge>
                        ) : (
                          <Badge variant="outline" className="border-border text-muted-foreground/75 gap-1 font-bold h-5.5 rounded-full bg-muted/20">
                            <Lock className="size-3" /> Locked
                          </Badge>
                        )}
                      </div>

                      {/* Title & Description */}
                      <div className="space-y-1">
                        <h3 className="font-heading text-sm font-extrabold text-foreground group-hover:text-primary transition-colors">
                          {badge.title}
                        </h3>
                        <p className="text-xs text-muted-foreground leading-relaxed">
                          {badge.description}
                        </p>
                      </div>
                    </div>

                    {/* Progress / Status Footer */}
                    <div className="mt-4 pt-3.5 border-t border-border/40 flex items-center justify-between text-[11.5px] font-bold">
                      <span className="text-muted-foreground/80">Requirement</span>
                      <span
                        className={cn(
                          "px-2 py-0.5 rounded-lg border",
                          badge.earned
                            ? "bg-emerald-500/10 text-emerald-600 dark:text-emerald-400 border-emerald-500/10"
                            : "bg-muted text-muted-foreground/80 border-border/50"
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
        <Card className="rounded-3xl border border-border/40 p-5.5 shadow-[0_4px_20px_-4px_rgba(0,0,0,0.05)] bg-card overflow-hidden relative">
          <div className="absolute right-0 top-0 size-32 rounded-full bg-primary/5 blur-2xl pointer-events-none" />
          
          <div className="flex items-center justify-between border-b border-border/40 pb-3">
            <div>
              <h2 className="font-heading text-base font-extrabold text-foreground flex items-center gap-1.5">
                <Calendar className="size-4.5 text-primary animate-pulse-subtle" /> Monthly Milestones
              </h2>
              <p className="text-[9px] text-muted-foreground uppercase font-semibold">Limited-time quests</p>
            </div>
            <Badge variant="outline" className="border-primary/20 text-primary font-extrabold bg-primary/5 rounded-full px-2.5 py-0.5">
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
                    "group/milestone relative flex flex-col sm:flex-row sm:items-center justify-between gap-4 rounded-2xl border p-4 transition-all duration-300",
                    isCompleted
                      ? "bg-emerald-500/5 border-emerald-500/20 dark:border-emerald-500/10 hover:border-emerald-500/30"
                      : "bg-muted/30 border-border/50 hover:border-primary/30"
                  )}
                >
                  <div className="space-y-3 flex-1">
                    <div className="flex items-center gap-2">
                      <span
                        className={cn(
                          "flex size-6 items-center justify-center rounded-lg border text-[10px] font-bold",
                          isCompleted
                            ? "bg-emerald-500/15 border-emerald-500/20 text-emerald-500"
                            : "bg-muted border-border/80 text-muted-foreground/80"
                        )}
                      >
                        {isCompleted ? <CheckCircle2 className="size-3.5" /> : <span>{milestone.id}</span>}
                      </span>
                      <div>
                        <p className="text-sm font-extrabold text-foreground group-hover/milestone:text-primary transition-colors">
                          {milestone.title}
                        </p>
                        {milestone.achievedDate ? (
                          <p className="text-[10px] text-emerald-600/80 dark:text-emerald-400/80 font-semibold mt-0.5">
                            Achieved on {milestone.achievedDate}
                          </p>
                        ) : (
                          <p className="text-[10px] text-muted-foreground mt-0.5">
                            In progress • {progress.text}
                          </p>
                        )}
                      </div>
                    </div>

                    {/* Milestone Progress Bar */}
                    <div className="pl-8 max-w-md">
                      <div className="relative h-2 w-full rounded-full bg-muted/80 overflow-hidden border border-border/40 p-0.2">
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

                  <div className="flex items-center gap-3 self-end sm:self-center shrink-0">
                    <div className="text-right">
                      <span className="text-[10px] font-bold text-muted-foreground block uppercase">Reward</span>
                      <span
                        className={cn(
                          "font-heading font-extrabold text-sm sm:text-base block",
                          isCompleted ? "text-emerald-600 dark:text-emerald-400" : "text-primary"
                        )}
                      >
                        +{formatCurrency(milestone.reward)}
                      </span>
                    </div>
                    <div
                      className={cn(
                        "p-2 rounded-xl border flex items-center justify-center transition-all duration-300",
                        isCompleted
                          ? "bg-emerald-500/15 border-emerald-500/20 text-emerald-500 group-hover/milestone:scale-105"
                          : "bg-muted border-border/80 text-muted-foreground/60 group-hover/milestone:scale-105 group-hover/milestone:bg-primary/10 group-hover/milestone:text-primary group-hover/milestone:border-primary/20"
                      )}
                    >
                      {isCompleted ? <Award className="size-4" /> : <ArrowRight className="size-4" />}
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

