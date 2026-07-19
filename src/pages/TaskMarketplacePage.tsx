import * as React from "react"
import {
  Search,
  X,
  Zap,
  Trophy,
  Clock,
  LayoutGrid,
  List,
  Filter,
  Sparkles,
  RefreshCw,
  SlidersHorizontal,
} from "lucide-react"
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
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "@/components/ui/Dialog"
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
  const [filterDialogOpen, setFilterDialogOpen] = React.useState(false)

  // Handle Quick Category Pill Selection
  const handleQuickPillSelect = (
    pill: (typeof QUICK_CATEGORY_PILLS)[number]
  ) => {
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
      const matchesPlatform =
        platform === PLATFORMS[0] || task.platform === platform
      const matchesCategory =
        category === CATEGORIES[0] || task.category === category
      const matchesCountry =
        country === COUNTRIES[0] || task.country === country

      let matchesHighReward = true
      if (quickPill === "High Reward") {
        matchesHighReward = task.reward >= 1000
      }

      return (
        matchesSearch &&
        matchesPlatform &&
        matchesCategory &&
        matchesCountry &&
        matchesHighReward
      )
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
      className="mx-auto flex w-full max-w-7xl flex-col gap-4 p-4 sm:gap-6 sm:p-6"
    >
      {/* 1. Hero Marketplace Banner */}
      <motion.div
        variants={itemVariants}
        className="relative overflow-hidden rounded-2xl border-0 bg-linear-to-br from-neutral-900 via-neutral-950 to-neutral-900 p-4 text-white shadow-xl shadow-black/10 before:absolute before:top-0 before:right-0 before:left-0 before:h-[3px] before:bg-linear-to-r before:from-primary before:via-emerald-400 before:to-teal-400 sm:p-6 lg:p-8"
      >
        {/* Subtle decorative glow */}
        <div className="pointer-events-none absolute -top-10 -right-10 size-64 rounded-full bg-primary/15 blur-3xl" />
        <div className="pointer-events-none absolute bottom-0 left-1/3 size-40 rounded-full bg-emerald-500/10 blur-2xl" />

        <div className="relative z-10 flex flex-col gap-3 sm:gap-4 md:flex-row md:items-center md:justify-between">
          <div className="flex flex-col gap-1.5">
            <div className="flex items-center gap-2">
              <span className="inline-flex items-center gap-1 rounded-full border border-emerald-500/30 bg-emerald-500/20 px-2 py-0.5 text-[9px] font-bold tracking-wider text-emerald-400 uppercase sm:px-2.5 sm:text-[10px]">
                <Sparkles className="size-2.5 sm:size-3" /> Live Marketplace
              </span>
              <span className="text-[10px] font-medium text-neutral-400 sm:text-[11px]">
                Updated 2 mins ago
              </span>
            </div>
            <h1 className="font-heading text-lg font-extrabold tracking-tight text-white sm:text-2xl lg:text-3xl">
              Task Marketplace
            </h1>
            <p className="hidden text-xs leading-relaxed text-neutral-300 sm:block lg:text-sm">
              Complete verified micro-tasks, engage with advertisers, and
              instantly earn cash rewards directly to your wallet.
            </p>
          </div>

          {/* Quick Stat Badges */}
          <div className="grid shrink-0 grid-cols-3 gap-1.5 rounded-xl border border-white/10 bg-white/5 p-2 backdrop-blur-md sm:gap-2 sm:rounded-2xl sm:p-2.5 lg:gap-3 lg:p-3">
            <div className="flex flex-col items-center justify-center p-1 text-center sm:p-1.5 lg:p-2">
              <span className="flex items-center gap-0.5 text-[8px] font-semibold tracking-wider text-neutral-400 uppercase sm:gap-1 sm:text-[9px] lg:text-[10px]">
                <Zap className="size-2 text-emerald-400 sm:size-2.5 lg:size-3" /> Tasks
              </span>
              <span className="mt-0.5 font-heading text-xs font-extrabold text-white sm:text-sm lg:text-base">
                {TASKS.length}
              </span>
            </div>
            <div className="flex flex-col items-center justify-center border-x border-white/10 p-1 text-center sm:p-1.5 lg:p-2">
              <span className="flex items-center gap-0.5 text-[8px] font-semibold tracking-wider text-neutral-400 uppercase sm:gap-1 sm:text-[9px] lg:text-[10px]">
                <Trophy className="size-2 text-amber-400 sm:size-2.5 lg:size-3" /> Pool
              </span>
              <span className="mt-0.5 font-heading text-xs font-extrabold text-emerald-400 sm:text-sm lg:text-base">
                {formatCurrency(totalPoolAmount)}
              </span>
            </div>
            <div className="flex flex-col items-center justify-center p-1 text-center sm:p-1.5 lg:p-2">
              <span className="flex items-center gap-0.5 text-[8px] font-semibold tracking-wider text-neutral-400 uppercase sm:gap-1 sm:text-[9px] lg:text-[10px]">
                <Clock className="size-2 text-sky-400 sm:size-2.5 lg:size-3" /> Avg
              </span>
              <span className="mt-0.5 font-heading text-xs font-extrabold text-white sm:text-sm lg:text-base">
                2.5m
              </span>
            </div>
          </div>
        </div>
      </motion.div>

      {/* 2. Quick Category Filter Pills with Animated Layout Pill */}
      <motion.div
        variants={itemVariants}
        className="flex scrollbar-none items-center gap-0.5 overflow-x-auto pb-1 sm:gap-1.5"
      >
        {QUICK_CATEGORY_PILLS.map((pill) => {
          const isSelected = quickPill === pill.label
          return (
            <button
              key={pill.label}
              onClick={() => handleQuickPillSelect(pill)}
              className={cn(
                "relative cursor-pointer overflow-hidden rounded-md border-0 px-2 py-1 text-[9px] font-bold whitespace-nowrap transition-colors duration-200 sm:rounded-lg sm:px-2.5 sm:py-1.5 sm:text-[10px] lg:rounded-xl lg:px-3 lg:py-1.5 lg:text-[11px] xl:rounded-2xl xl:px-4 xl:py-2 xl:text-xs",
                isSelected
                  ? "font-extrabold text-primary-foreground"
                  : "bg-card text-muted-foreground hover:bg-muted/60 hover:text-foreground"
              )}
            >
              {isSelected && (
                <motion.span
                  layoutId="activeCategoryPill"
                  className="absolute inset-0 z-0 rounded-md bg-primary shadow-md shadow-primary/20 sm:rounded-lg lg:rounded-xl xl:rounded-2xl"
                  transition={{ type: "spring", stiffness: 350, damping: 30 }}
                />
              )}
              <span className="relative z-10">{pill.label}</span>
            </button>
          )
        })}
      </motion.div>

      {/* 3. Search & Responsive Toolbar Controls */}
      <motion.div
        variants={itemVariants}
        className="flex flex-col gap-2 rounded-2xl border-0 bg-card p-3 shadow-[0_4px_20px_-4px_rgba(0,0,0,0.05)] sm:gap-3 sm:rounded-3xl sm:p-4"
      >
        {/* Search Input */}
        <div className="relative flex-1">
          <Search className="absolute top-1/2 left-3 size-4 -translate-y-1/2 text-muted-foreground" />
          <Input
            placeholder="Search tasks..."
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            className="h-8 rounded-xl border-0 bg-muted/40 pr-8 pl-9 text-[11px] focus-visible:ring-2 focus-visible:ring-primary/20 sm:h-10 sm:rounded-2xl sm:text-xs"
          />
          {search && (
            <button
              onClick={() => setSearch("")}
              className="absolute top-1/2 right-3 -translate-y-1/2 text-muted-foreground transition-colors hover:text-foreground"
            >
              <X className="size-3.5" />
            </button>
          )}
        </div>

        {/* Filter Button & View Toggle */}
        <div className="flex items-center justify-between gap-2">
          {/* Mobile Filter Button */}
          <Dialog open={filterDialogOpen} onOpenChange={setFilterDialogOpen}>
            <DialogTrigger>
              <Button
                variant="outline"
                size="sm"
                className="h-8 gap-1.5 rounded-lg border-0 bg-muted/40 text-[11px] font-semibold sm:h-10 sm:rounded-xl sm:text-xs sm:hidden"
              >
                <SlidersHorizontal className="size-3" />
                Filters
                {hasActiveFilters && (
                  <span className="flex size-3.5 items-center justify-center rounded-full bg-primary text-[8px] font-bold text-primary-foreground">
                    {[platform !== PLATFORMS[0], category !== CATEGORIES[0], country !== COUNTRIES[0], quickPill !== "All Tasks"].filter(Boolean).length}
                  </span>
                )}
              </Button>
            </DialogTrigger>
            <DialogContent className="max-w-sm rounded-2xl p-4">
              <DialogHeader>
                <DialogTitle className="text-base">Filter Tasks</DialogTitle>
              </DialogHeader>
              <div className="grid gap-3">
                <Select
                  value={platform}
                  onValueChange={(v) => setPlatform(v as string)}
                >
                  <SelectTrigger className="h-10 rounded-xl border-0 bg-muted/40 text-xs font-semibold">
                    <SelectValue placeholder="Platform" />
                  </SelectTrigger>
                  <SelectContent className="rounded-xl">
                    {PLATFORMS.map((p) => (
                      <SelectItem key={p} value={p} className="text-xs font-medium">
                        {p}
                      </SelectItem>
                    ))}
                  </SelectContent>
                </Select>

                <Select
                  value={category}
                  onValueChange={(v) => setCategory(v as string)}
                >
                  <SelectTrigger className="h-10 rounded-xl border-0 bg-muted/40 text-xs font-semibold">
                    <SelectValue placeholder="Category" />
                  </SelectTrigger>
                  <SelectContent className="rounded-xl">
                    {CATEGORIES.map((c) => (
                      <SelectItem key={c} value={c} className="text-xs font-medium">
                        {c}
                      </SelectItem>
                    ))}
                  </SelectContent>
                </Select>

                <Select
                  value={country}
                  onValueChange={(v) => setCountry(v as string)}
                >
                  <SelectTrigger className="h-10 rounded-xl border-0 bg-muted/40 text-xs font-semibold">
                    <SelectValue placeholder="Country" />
                  </SelectTrigger>
                  <SelectContent className="rounded-xl">
                    {COUNTRIES.map((c) => (
                      <SelectItem key={c} value={c} className="text-xs font-medium">
                        {c}
                      </SelectItem>
                    ))}
                  </SelectContent>
                </Select>

                <Select value={sort} onValueChange={(v) => setSort(v as string)}>
                  <SelectTrigger className="h-10 rounded-xl border-0 bg-muted/40 text-xs font-semibold">
                    <SelectValue placeholder="Sort by">
                      {SORT_OPTIONS.find((o) => o.value === sort)?.label ??
                        "Sort by"}
                    </SelectValue>
                  </SelectTrigger>
                  <SelectContent className="rounded-xl">
                    {SORT_OPTIONS.map((option) => (
                      <SelectItem
                        key={option.value}
                        value={option.value}
                        className="text-xs font-medium"
                      >
                        {option.label}
                      </SelectItem>
                    ))}
                  </SelectContent>
                </Select>

                <Button
                  onClick={() => setFilterDialogOpen(false)}
                  className="w-full rounded-xl text-xs font-bold"
                >
                  Apply Filters
                </Button>
              </div>
            </DialogContent>
          </Dialog>

          {/* Desktop Filter Dropdowns */}
          <div className="hidden gap-2 sm:flex sm:flex-wrap sm:items-center">
            <Select
              value={platform}
              onValueChange={(v) => setPlatform(v as string)}
            >
              <SelectTrigger className="h-10 w-full rounded-2xl border-0 bg-muted/40 text-xs font-semibold sm:w-36">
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

            <Select
              value={category}
              onValueChange={(v) => setCategory(v as string)}
            >
              <SelectTrigger className="h-10 w-full rounded-2xl border-0 bg-muted/40 text-xs font-semibold sm:w-36">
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

            <Select
              value={country}
              onValueChange={(v) => setCountry(v as string)}
            >
              <SelectTrigger className="h-10 w-full rounded-2xl border-0 bg-muted/40 text-xs font-semibold sm:w-32">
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
              <SelectTrigger className="h-10 w-full rounded-2xl border-0 bg-muted/40 text-xs font-semibold sm:w-40">
                <SelectValue placeholder="Sort by">
                  {SORT_OPTIONS.find((o) => o.value === sort)?.label ??
                    "Sort by"}
                </SelectValue>
              </SelectTrigger>
              <SelectContent className="rounded-2xl">
                {SORT_OPTIONS.map((option) => (
                  <SelectItem
                    key={option.value}
                    value={option.value}
                    className="text-xs font-medium"
                  >
                    {option.label}
                  </SelectItem>
                ))}
              </SelectContent>
            </Select>
          </div>

          {/* Grid vs List View Toggle */}
          <div className="flex shrink-0 items-center justify-end rounded-lg border-0 bg-muted/40 p-1 sm:rounded-2xl">
            <button
              onClick={() => setViewMode("grid")}
              className={cn(
                "relative cursor-pointer rounded-md p-1 transition-all sm:rounded-xl",
                viewMode === "grid"
                  ? "bg-card font-bold text-primary shadow-2xs"
                  : "text-muted-foreground hover:text-foreground"
              )}
              title="Grid view"
            >
              <LayoutGrid className="size-3.5 sm:size-4" />
            </button>
            <button
              onClick={() => setViewMode("list")}
              className={cn(
                "relative cursor-pointer rounded-md p-1 transition-all sm:rounded-xl",
                viewMode === "list"
                  ? "bg-card font-bold text-primary shadow-2xs"
                  : "text-muted-foreground hover:text-foreground"
              )}
              title="List view"
            >
              <List className="size-3.5 sm:size-4" />
            </button>
          </div>
        </div>
      </motion.div>

      {/* 4. Active Filters Status Bar */}
      <motion.div
        variants={itemVariants}
        className="flex items-center justify-between px-1 text-[11px] font-medium text-muted-foreground sm:text-xs"
      >
        <span className="flex items-center gap-1.5">
          Showing{" "}
          <strong className="font-bold text-foreground">
            {filteredTasks.length}
          </strong>{" "}
          available task{filteredTasks.length === 1 ? "" : "s"}
        </span>

        {hasActiveFilters && (
          <button
            onClick={resetFilters}
            className="flex cursor-pointer items-center gap-1 text-[11px] font-bold text-primary hover:underline sm:text-xs"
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
            className="flex flex-col items-center justify-center rounded-3xl border-0 bg-card px-4 py-16 text-center shadow-[0_4px_20px_-4px_rgba(0,0,0,0.05)]"
          >
            <div className="mb-4 flex size-14 items-center justify-center rounded-2xl bg-muted/50 text-muted-foreground">
              <Filter className="size-6" />
            </div>
            <h3 className="font-heading text-base font-bold text-foreground">
              No tasks match your filters
            </h3>
            <p className="mt-1 max-w-sm text-xs text-muted-foreground">
              Try adjusting your search query or reset your platform/category
              filters to view available tasks.
            </p>
            <Button
              onClick={resetFilters}
              variant="outline"
              size="sm"
              className="mt-5 gap-1.5 rounded-xl text-xs font-bold"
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
              "grid gap-3 sm:gap-4",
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
