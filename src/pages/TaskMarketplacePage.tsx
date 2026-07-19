import * as React from "react"
import { Search, X, Zap, Trophy, Clock, LayoutGrid, List, Filter, Sparkles, RefreshCw } from "lucide-react"
import { motion, AnimatePresence, type Variants } from "framer-motion"

import { Button } from "@/components/ui/Button"
import { Input } from "@/components/ui/Input"
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/Select"
import { TaskCard } from "@/components/TaskCard"
import { CATEGORIES, COUNTRIES, PLATFORMS, TASKS } from "@/data/Tasks"
import { formatCurrency } from "@/lib/currency"
import { cn } from "@/lib/utils"

const SORT_OPTIONS = [
  { value: "reward-desc", label: "Highest reward" },
  { value: "reward-asc", label: "Lowest reward" },
  { value: "time-asc", label: "Quickest first" },
]

const QUICK_CATEGORY_PILLS = [
  { label: "All Tasks", category: "All categories" },
  { label: "High Reward", isHighReward: true },
  { label: "Social", category: "Follow" },
  { label: "Surveys", category: "Vote" },
  { label: "Subscribe", category: "Subscribe" },
  { label: "App Testing", category: "Download" },
]

const containerVariants: Variants = {
  hidden: { opacity: 0 },
  show: {
    opacity: 1,
    transition: {
      staggerChildren: 0.06,
      delayChildren: 0.05,
    },
  },
}

const itemVariants: Variants = {
  hidden: { opacity: 0, y: 18, scale: 0.97 },
  show: {
    opacity: 1,
    y: 0,
    scale: 1,
    transition: {
      type: "spring",
      stiffness: 280,
      damping: 22,
    },
  },
}

export function TaskMarketplacePage() {
  const [search, setSearch] = React.useState("")
  const [platform, setPlatform] = React.useState(PLATFORMS[0])
  const [category, setCategory] = React.useState(CATEGORIES[0])
  const [country, setCountry] = React.useState(COUNTRIES[0])
  const [sort, setSort] = React.useState(SORT_OPTIONS[0].value)
  const [quickPill, setQuickPill] = React.useState("All Tasks")
  const [viewMode, setViewMode] = React.useState<"grid" | "list">("grid")

  // Handle Quick Category Pill Selection
  const handleQuickPillSelect = (pill: typeof QUICK_CATEGORY_PILLS[number]) => {
    setQuickPill(pill.label)
    if (pill.category) {
      setCategory(pill.category)
    } else {
      setCategory(CATEGORIES[0])
    }
  }

  // Clear all active filters
  const resetFilters = () => {
    setSearch("")
    setPlatform(PLATFORMS[0])
    setCategory(CATEGORIES[0])
    setCountry(COUNTRIES[0])
    setSort(SORT_OPTIONS[0].value)
    setQuickPill("All Tasks")
  }

  const hasActiveFilters =
    search !== "" ||
    platform !== PLATFORMS[0] ||
    category !== CATEGORIES[0] ||
    country !== COUNTRIES[0] ||
    quickPill !== "All Tasks"

  const filteredTasks = React.useMemo(() => {
    let result = TASKS.filter((task) => {
      const matchesSearch =
        task.title.toLowerCase().includes(search.toLowerCase()) ||
        task.description.toLowerCase().includes(search.toLowerCase())
      const matchesPlatform = platform === PLATFORMS[0] || task.platform === platform
      const matchesCategory = category === CATEGORIES[0] || task.category === category
      const matchesCountry = country === COUNTRIES[0] || task.country === country

      let matchesHighReward = true
      if (quickPill === "High Reward") {
        matchesHighReward = task.reward >= 1000
      }

      return matchesSearch && matchesPlatform && matchesCategory && matchesCountry && matchesHighReward
    })

    result = [...result].sort((a, b) => {
      if (sort === "reward-desc") return b.reward - a.reward
      if (sort === "reward-asc") return a.reward - b.reward
      return a.estimatedMinutes - b.estimatedMinutes
    })

    return result
  }, [search, platform, category, country, sort, quickPill])

  const totalPoolAmount = React.useMemo(() => {
    return TASKS.reduce((sum, task) => sum + task.reward, 0)
  }, [])

  return (
    <motion.div
      variants={containerVariants}
      initial="hidden"
      animate="show"
      className="flex flex-col gap-6 p-4 sm:p-6 max-w-7xl mx-auto w-full"
    >
      {/* 1. Hero Marketplace Banner */}
      <motion.div
        variants={itemVariants}
        className="relative overflow-hidden rounded-3xl bg-gradient-to-br from-neutral-900 via-neutral-950 to-neutral-900 text-white p-5 sm:p-8 shadow-xl shadow-black/10 border-0 before:absolute before:top-0 before:left-0 before:right-0 before:h-[3px] before:bg-gradient-to-r before:from-primary before:via-emerald-400 before:to-teal-400"
      >
        {/* Subtle decorative glow */}
        <div className="absolute -right-10 -top-10 size-64 rounded-full bg-primary/15 blur-3xl pointer-events-none" />
        <div className="absolute left-1/3 bottom-0 size-40 rounded-full bg-emerald-500/10 blur-2xl pointer-events-none" />

        <div className="relative z-10 flex flex-col gap-5 md:flex-row md:items-center md:justify-between">
          <div className="flex flex-col gap-2 max-w-2xl">
            <div className="flex items-center gap-2">
              <span className="inline-flex items-center gap-1 text-[10px] font-bold uppercase tracking-wider px-2.5 py-0.5 rounded-full bg-emerald-500/20 text-emerald-400 border border-emerald-500/30">
                <Sparkles className="size-3" /> Live Marketplace
              </span>
              <span className="text-[11px] text-neutral-400 font-medium">Updated 2 mins ago</span>
            </div>
            <h1 className="font-heading text-xl sm:text-3xl font-extrabold tracking-tight text-white">
              Task Marketplace
            </h1>
            <p className="text-xs sm:text-sm text-neutral-300 leading-relaxed">
              Complete verified micro-tasks, engage with advertisers, and instantly earn cash rewards directly to your wallet.
            </p>
          </div>

          {/* Quick Stat Badges */}
          <div className="grid grid-cols-3 gap-2 sm:gap-3 bg-white/5 backdrop-blur-md p-2.5 sm:p-3 rounded-2xl border border-white/10 shrink-0">
            <div className="flex flex-col items-center justify-center p-1.5 sm:p-2 text-center">
              <span className="flex items-center gap-1 text-[9px] sm:text-[10px] font-semibold text-neutral-400 uppercase tracking-wider">
                <Zap className="size-3 text-emerald-400" /> Tasks
              </span>
              <span className="text-sm sm:text-base font-extrabold text-white mt-0.5 font-heading">
                {TASKS.length} Active
              </span>
            </div>
            <div className="flex flex-col items-center justify-center p-1.5 sm:p-2 text-center border-x border-white/10">
              <span className="flex items-center gap-1 text-[9px] sm:text-[10px] font-semibold text-neutral-400 uppercase tracking-wider">
                <Trophy className="size-3 text-amber-400" /> Pool
              </span>
              <span className="text-sm sm:text-base font-extrabold text-emerald-400 mt-0.5 font-heading">
                {formatCurrency(totalPoolAmount)}
              </span>
            </div>
            <div className="flex flex-col items-center justify-center p-1.5 sm:p-2 text-center">
              <span className="flex items-center gap-1 text-[9px] sm:text-[10px] font-semibold text-neutral-400 uppercase tracking-wider">
                <Clock className="size-3 text-sky-400" /> Avg Time
              </span>
              <span className="text-sm sm:text-base font-extrabold text-white mt-0.5 font-heading">
                2.5 mins
              </span>
            </div>
          </div>
        </div>
      </motion.div>

      {/* 2. Quick Category Filter Pills with Animated Layout Pill */}
      <motion.div variants={itemVariants} className="flex items-center gap-2 overflow-x-auto scrollbar-none pb-1">
        {QUICK_CATEGORY_PILLS.map((pill) => {
          const isSelected = quickPill === pill.label
          return (
            <button
              key={pill.label}
              onClick={() => handleQuickPillSelect(pill)}
              className={cn(
                "relative px-4 py-2 rounded-2xl text-xs font-bold whitespace-nowrap transition-colors duration-200 cursor-pointer border-0 overflow-hidden",
                isSelected ? "text-primary-foreground font-extrabold" : "text-muted-foreground hover:text-foreground bg-card hover:bg-muted/60"
              )}
            >
              {isSelected && (
                <motion.span
                  layoutId="activeCategoryPill"
                  className="absolute inset-0 bg-primary shadow-md shadow-primary/20 rounded-2xl z-0"
                  transition={{ type: "spring", stiffness: 350, damping: 30 }}
                />
              )}
              <span className="relative z-10">{pill.label}</span>
            </button>
          )
        })}
      </motion.div>

      {/* 3. Search & Responsive Toolbar Controls */}
      <motion.div variants={itemVariants} className="flex flex-col gap-3.5 lg:flex-row lg:items-center justify-between bg-card p-4 rounded-3xl shadow-[0_4px_20px_-4px_rgba(0,0,0,0.05)] border-0">
        {/* Search Input */}
        <div className="relative flex-1">
          <Search className="absolute top-1/2 left-3 size-4 -translate-y-1/2 text-muted-foreground" />
          <Input
            placeholder="Search tasks by keyword..."
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            className="pl-9 pr-8 h-10 rounded-2xl border-0 bg-muted/40 text-xs focus-visible:ring-2 focus-visible:ring-primary/20"
          />
          {search && (
            <button
              onClick={() => setSearch("")}
              className="absolute top-1/2 right-3 -translate-y-1/2 text-muted-foreground hover:text-foreground transition-colors"
            >
              <X className="size-3.5" />
            </button>
          )}
        </div>

        {/* Filter Dropdowns & View Toggle */}
        <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-2.5">
          <div className="grid grid-cols-2 gap-2.5 sm:flex sm:items-center sm:flex-wrap">
            <Select value={platform} onValueChange={(v) => setPlatform(v as string)}>
              <SelectTrigger className="w-full sm:w-36 h-10 rounded-2xl border-0 bg-muted/40 text-xs font-semibold">
                <SelectValue placeholder="Platform" />
              </SelectTrigger>
              <SelectContent className="rounded-2xl">
                {PLATFORMS.map((p) => (
                  <SelectItem key={p} value={p} className="text-xs font-medium">
                    {p}
                  </SelectItem>
                ))}
              </SelectContent>
            </Select>

            <Select value={category} onValueChange={(v) => setCategory(v as string)}>
              <SelectTrigger className="w-full sm:w-36 h-10 rounded-2xl border-0 bg-muted/40 text-xs font-semibold">
                <SelectValue placeholder="Category" />
              </SelectTrigger>
              <SelectContent className="rounded-2xl">
                {CATEGORIES.map((c) => (
                  <SelectItem key={c} value={c} className="text-xs font-medium">
                    {c}
                  </SelectItem>
                ))}
              </SelectContent>
            </Select>

            <Select value={country} onValueChange={(v) => setCountry(v as string)}>
              <SelectTrigger className="w-full sm:w-32 h-10 rounded-2xl border-0 bg-muted/40 text-xs font-semibold">
                <SelectValue placeholder="Country" />
              </SelectTrigger>
              <SelectContent className="rounded-2xl">
                {COUNTRIES.map((c) => (
                  <SelectItem key={c} value={c} className="text-xs font-medium">
                    {c}
                  </SelectItem>
                ))}
              </SelectContent>
            </Select>

            <Select value={sort} onValueChange={(v) => setSort(v as string)}>
              <SelectTrigger className="w-full sm:w-40 h-10 rounded-2xl border-0 bg-muted/40 text-xs font-semibold">
                <SelectValue placeholder="Sort by">
                  {SORT_OPTIONS.find((o) => o.value === sort)?.label ?? "Sort by"}
                </SelectValue>
              </SelectTrigger>
              <SelectContent className="rounded-2xl">
                {SORT_OPTIONS.map((option) => (
                  <SelectItem key={option.value} value={option.value} className="text-xs font-medium">
                    {option.label}
                  </SelectItem>
                ))}
              </SelectContent>
            </Select>
          </div>

          {/* Grid vs List View Toggle */}
          <div className="flex items-center justify-end bg-muted/40 p-1 rounded-2xl border-0 shrink-0">
            <button
              onClick={() => setViewMode("grid")}
              className={cn(
                "p-1.5 rounded-xl transition-all cursor-pointer relative",
                viewMode === "grid"
                  ? "bg-card text-primary shadow-2xs font-bold"
                  : "text-muted-foreground hover:text-foreground"
              )}
              title="Grid view"
            >
              <LayoutGrid className="size-4" />
            </button>
            <button
              onClick={() => setViewMode("list")}
              className={cn(
                "p-1.5 rounded-xl transition-all cursor-pointer relative",
                viewMode === "list"
                  ? "bg-card text-primary shadow-2xs font-bold"
                  : "text-muted-foreground hover:text-foreground"
              )}
              title="List view"
            >
              <List className="size-4" />
            </button>
          </div>
        </div>
      </motion.div>

      {/* 4. Active Filters Status Bar */}
      <motion.div variants={itemVariants} className="flex items-center justify-between text-xs font-medium text-muted-foreground px-1">
        <span className="flex items-center gap-1.5">
          Showing <strong className="text-foreground font-bold">{filteredTasks.length}</strong> available task{filteredTasks.length === 1 ? "" : "s"}
        </span>

        {hasActiveFilters && (
          <button
            onClick={resetFilters}
            className="flex items-center gap-1 text-xs font-bold text-primary hover:underline cursor-pointer"
          >
            <RefreshCw className="size-3" /> Reset filters
          </button>
        )}
      </motion.div>

      {/* 5. Animated Task Cards Grid / List View */}
      <AnimatePresence mode="popLayout">
        {filteredTasks.length === 0 ? (
          <motion.div
            key="empty"
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0, scale: 0.95 }}
            transition={{ duration: 0.3 }}
            className="flex flex-col items-center justify-center py-16 px-4 bg-card rounded-3xl text-center shadow-[0_4px_20px_-4px_rgba(0,0,0,0.05)] border-0"
          >
            <div className="flex size-14 items-center justify-center rounded-2xl bg-muted/50 text-muted-foreground mb-4">
              <Filter className="size-6" />
            </div>
            <h3 className="font-heading text-base font-bold text-foreground">No tasks match your filters</h3>
            <p className="text-xs text-muted-foreground mt-1 max-w-sm">
              Try adjusting your search query or reset your platform/category filters to view available tasks.
            </p>
            <Button
              onClick={resetFilters}
              variant="outline"
              size="sm"
              className="mt-5 rounded-xl text-xs font-bold gap-1.5"
            >
              <RefreshCw className="size-3.5" /> Reset all filters
            </Button>
          </motion.div>
        ) : (
          <motion.div
            key="grid"
            variants={containerVariants}
            initial="hidden"
            animate="show"
            className={cn(
              "grid gap-4",
              viewMode === "grid"
                ? "grid-cols-1 sm:grid-cols-2 lg:grid-cols-3"
                : "grid-cols-1"
            )}
          >
            {filteredTasks.map((task) => (
              <TaskCard key={task.id} task={task} viewMode={viewMode} />
            ))}
          </motion.div>
        )}
      </AnimatePresence>
    </motion.div>
  )
}
