import * as React from "react"
import {
  Search,
  X,
  Zap,
  Trophy,
  LayoutGrid,
  List,
  Filter,
  Sparkles,
  RefreshCw,
  SlidersHorizontal,
  Tag,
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
import { TasksTabs } from "@/components/TasksTabs"
import { TaskDrawer } from "@/components/task-drawer/TaskDrawer"
import { tasksApi, type TaskListing, type TaskFeedStats } from "@/lib/api/tasks"
import { taskCategoriesApi, type TaskCategory } from "@/lib/api/taskCategories"
import { PLATFORM_LABELS, getTaskTypeMeta } from "@/lib/taskTypeMeta"
import { cn } from "@/lib/utils"
import { toast } from "@/lib/ToastManager"

const ALL_CATEGORIES = "All categories"
const ALL_PLATFORMS = "All Platforms"
const HIGH_REWARD_THRESHOLD_KOBO = 100_000 // ₦1,000

const SORT_OPTIONS = [
  { value: "", label: "Newest" },
  { value: "reward_desc", label: "Highest reward" },
  { value: "reward_asc", label: "Lowest reward" },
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
  const [categories, setCategories] = React.useState<TaskCategory[]>([])
  const [stats, setStats] = React.useState<TaskFeedStats | null>(null)

  const [searchInput, setSearchInput] = React.useState("")
  const [search, setSearch] = React.useState("")
  const [category, setCategory] = React.useState(ALL_CATEGORIES)
  const [platform, setPlatform] = React.useState(ALL_PLATFORMS)
  const [highRewardOnly, setHighRewardOnly] = React.useState(false)
  const [sort, setSort] = React.useState(SORT_OPTIONS[0].value)
  const [viewMode, setViewMode] = React.useState<"grid" | "list">("grid")
  const [filterDialogOpen, setFilterDialogOpen] = React.useState(false)

  const [tasks, setTasks] = React.useState<TaskListing[]>([])
  const [nextCursor, setNextCursor] = React.useState<string | null>(null)
  const [isLoading, setIsLoading] = React.useState(true)
  const [isLoadingMore, setIsLoadingMore] = React.useState(false)

  const [activeTaskUuid, setActiveTaskUuid] = React.useState<string | null>(null)

  // Re-fetches just the one task that changed (claimed/cancelled) so its
  // slots_remaining/status stay accurate without resetting scroll/filters.
  const refreshTaskInList = React.useCallback((uuid: string) => {
    tasksApi
      .getTask(uuid)
      .then((updated) => {
        setTasks((prev) => prev.map((t) => (t.uuid === uuid ? updated : t)))
      })
      .catch(() => {})
  }, [])

  // Debounce the search input before it drives a server request.
  React.useEffect(() => {
    const timer = setTimeout(() => {
      if (searchInput !== search) setIsLoading(true)
      setSearch(searchInput)
    }, 400)
    return () => clearTimeout(timer)
    // eslint-disable-next-line react-hooks/exhaustive-deps -- only the debounce timer should restart on searchInput changes
  }, [searchInput])

  React.useEffect(() => {
    taskCategoriesApi.listTaskCategories().then(setCategories).catch(() => {})
    tasksApi.getTaskStats().then(setStats).catch(() => {})
  }, [])

  // Refetch from scratch whenever a server-side filter changes. `isLoading` is
  // set to true by whichever handler changed category/search/sort, not here —
  // see setCategory/setSort/setSearch call sites.
  React.useEffect(() => {
    let cancelled = false

    const categorySlug = category === ALL_CATEGORIES ? undefined : category
    const sortParam = sort === "" ? undefined : (sort as "reward_desc" | "reward_asc")

    tasksApi
      .listTasks({ category: categorySlug, search: search || undefined, sort: sortParam, limit: 20 })
      .then((page) => {
        if (cancelled) return
        setTasks(page.data)
        setNextCursor(page.nextCursor)
      })
      .catch(() => {
        if (!cancelled) toast.error("Couldn't load tasks. Please refresh.")
      })
      .finally(() => {
        if (!cancelled) setIsLoading(false)
      })

    return () => {
      cancelled = true
    }
  }, [category, search, sort])

  const loadMore = () => {
    if (!nextCursor || isLoadingMore) return
    setIsLoadingMore(true)

    const categorySlug = category === ALL_CATEGORIES ? undefined : category
    const sortParam = sort === "" ? undefined : (sort as "reward_desc" | "reward_asc")

    tasksApi
      .listTasks({ category: categorySlug, search: search || undefined, sort: sortParam, cursor: nextCursor, limit: 20 })
      .then((page) => {
        setTasks((prev) => [...prev, ...page.data])
        setNextCursor(page.nextCursor)
      })
      .catch(() => toast.error("Couldn't load more tasks."))
      .finally(() => setIsLoadingMore(false))
  }

  const resetFilters = () => {
    if (category !== ALL_CATEGORIES || search !== "" || sort !== SORT_OPTIONS[0].value) {
      setIsLoading(true)
    }
    setSearchInput("")
    setSearch("")
    setCategory(ALL_CATEGORIES)
    setPlatform(ALL_PLATFORMS)
    setHighRewardOnly(false)
    setSort(SORT_OPTIONS[0].value)
  }

  const hasActiveFilters =
    search !== "" || category !== ALL_CATEGORIES || platform !== ALL_PLATFORMS || highRewardOnly

  // Platform and "High Reward" have no backend field/param — applied client-side
  // over whatever page(s) are currently loaded.
  const visibleTasks = React.useMemo(() => {
    return tasks.filter((task) => {
      const matchesPlatform = platform === ALL_PLATFORMS || getTaskTypeMeta(task.type).label === platform
      const matchesHighReward = !highRewardOnly || task.reward.kobo >= HIGH_REWARD_THRESHOLD_KOBO
      return matchesPlatform && matchesHighReward
    })
  }, [tasks, platform, highRewardOnly])

  const quickPills = [
    { id: ALL_CATEGORIES, label: "All Tasks" },
    { id: "high-reward", label: "High Reward" },
    ...categories.map((c) => ({ id: c.slug, label: c.name })),
  ]

  const activePillId = highRewardOnly ? "high-reward" : category

  const handleQuickPillSelect = (pillId: string) => {
    const nextCategory = pillId === "high-reward" ? ALL_CATEGORIES : pillId
    if (nextCategory !== category) setIsLoading(true)

    setHighRewardOnly(pillId === "high-reward")
    setCategory(nextCategory)
  }

  const handleCategorySelectChange = (value: string) => {
    if (value !== category) setIsLoading(true)
    setCategory(value)
  }

  const handleSortSelectChange = (value: string) => {
    if (value !== sort) setIsLoading(true)
    setSort(value)
  }

  return (
    <motion.div
      variants={containerVariants}
      initial="hidden"
      animate="show"
      className="mx-auto flex w-full max-w-7xl flex-col gap-4 p-4 sm:gap-6 sm:p-6"
    >
      <motion.div variants={itemVariants}>
        <TasksTabs active="available" />
      </motion.div>

      {/* 1. Hero Marketplace Banner */}
      <motion.div
        variants={itemVariants}
        className="relative overflow-hidden rounded-2xl border-0 bg-linear-to-br from-neutral-900 via-neutral-950 to-neutral-900 p-4 text-white shadow-xl shadow-black/10 before:absolute before:top-0 before:right-0 before:left-0 before:h-0.75 before:bg-linear-to-r before:from-primary before:via-emerald-400 before:to-teal-400 sm:p-6 lg:p-8"
      >
        <div className="pointer-events-none absolute -top-10 -right-10 size-64 rounded-full bg-primary/15 blur-3xl" />
        <div className="pointer-events-none absolute bottom-0 left-1/3 size-40 rounded-full bg-emerald-500/10 blur-2xl" />

        <div className="relative z-10 flex flex-col gap-3 sm:gap-4 md:flex-row md:items-center md:justify-between">
          <div className="flex flex-col gap-1.5">
            <div className="flex items-center gap-2">
              <span className="inline-flex items-center gap-1 rounded-full border border-emerald-500/30 bg-emerald-500/20 px-2 py-0.5 text-[9px] font-bold tracking-wider text-emerald-400 uppercase sm:px-2.5 sm:text-[10px]">
                <Sparkles className="size-2.5 sm:size-3" /> Live Marketplace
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
                {stats?.available_tasks ?? "—"}
              </span>
            </div>
            <div className="flex flex-col items-center justify-center border-x border-white/10 p-1 text-center sm:p-1.5 lg:p-2">
              <span className="flex items-center gap-0.5 text-[8px] font-semibold tracking-wider text-neutral-400 uppercase sm:gap-1 sm:text-[9px] lg:text-[10px]">
                <Trophy className="size-2 text-amber-400 sm:size-2.5 lg:size-3" /> Pool
              </span>
              <span className="mt-0.5 font-heading text-xs font-extrabold text-emerald-400 sm:text-sm lg:text-base">
                {stats?.reward_pool.formatted ?? "—"}
              </span>
            </div>
            <div className="flex flex-col items-center justify-center p-1 text-center sm:p-1.5 lg:p-2">
              <span className="flex items-center gap-0.5 text-[8px] font-semibold tracking-wider text-neutral-400 uppercase sm:gap-1 sm:text-[9px] lg:text-[10px]">
                <Tag className="size-2 text-sky-400 sm:size-2.5 lg:size-3" /> Categories
              </span>
              <span className="mt-0.5 font-heading text-xs font-extrabold text-white sm:text-sm lg:text-base">
                {categories.length}
              </span>
            </div>
          </div>
        </div>
      </motion.div>

      {/* 2. Quick Category Filter Pills */}
      <motion.div
        variants={itemVariants}
        className="flex scrollbar-none items-center gap-1.5 overflow-x-auto py-1 sm:gap-2"
      >
        {quickPills.map((pill) => {
          const isSelected = activePillId === pill.id
          return (
            <button
              key={pill.id}
              onClick={() => handleQuickPillSelect(pill.id)}
              className={cn(
                "relative shrink-0 cursor-pointer overflow-hidden rounded-xl border-0 px-3 py-1.5 text-xs font-bold whitespace-nowrap transition-colors duration-200 sm:rounded-xl sm:px-3.5 sm:py-2 sm:text-xs",
                isSelected
                  ? "font-extrabold text-primary-foreground"
                  : "bg-card text-muted-foreground hover:bg-muted/60 hover:text-foreground"
              )}
            >
              {isSelected && (
                <motion.span
                  layoutId="activeCategoryPill"
                  className="absolute inset-0 z-0 rounded-xl bg-primary shadow-md shadow-primary/20"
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
        <div className="relative flex-1">
          <Search className="absolute top-1/2 left-3 size-4 -translate-y-1/2 text-muted-foreground" />
          <Input
            placeholder="Search tasks..."
            value={searchInput}
            onChange={(e) => setSearchInput(e.target.value)}
            className="h-8 rounded-xl border-0 bg-muted/40 pr-8 pl-9 text-[11px] focus-visible:ring-2 focus-visible:ring-primary/20 sm:h-10 sm:rounded-2xl sm:text-xs"
          />
          {searchInput && (
            <button
              onClick={() => setSearchInput("")}
              className="absolute top-1/2 right-3 -translate-y-1/2 text-muted-foreground transition-colors hover:text-foreground"
            >
              <X className="size-3.5" />
            </button>
          )}
        </div>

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
                    {[platform !== ALL_PLATFORMS, category !== ALL_CATEGORIES, highRewardOnly].filter(Boolean).length}
                  </span>
                )}
              </Button>
            </DialogTrigger>
            <DialogContent className="max-w-sm rounded-2xl p-4">
              <DialogHeader>
                <DialogTitle className="text-base">Filter Tasks</DialogTitle>
              </DialogHeader>
              <div className="grid gap-3">
                <Select value={platform} onValueChange={(v) => setPlatform(v as string)}>
                  <SelectTrigger className="h-10 rounded-xl border-0 bg-muted/40 text-xs font-semibold">
                    <SelectValue placeholder="Platform" />
                  </SelectTrigger>
                  <SelectContent className="rounded-xl">
                    <SelectItem value={ALL_PLATFORMS} className="text-xs font-medium">
                      {ALL_PLATFORMS}
                    </SelectItem>
                    {PLATFORM_LABELS.map((p) => (
                      <SelectItem key={p} value={p} className="text-xs font-medium">
                        {p}
                      </SelectItem>
                    ))}
                  </SelectContent>
                </Select>

                <Select value={category} onValueChange={(v) => handleCategorySelectChange(v as string)}>
                  <SelectTrigger className="h-10 rounded-xl border-0 bg-muted/40 text-xs font-semibold">
                    <SelectValue placeholder="Category" />
                  </SelectTrigger>
                  <SelectContent className="rounded-xl">
                    <SelectItem value={ALL_CATEGORIES} className="text-xs font-medium">
                      {ALL_CATEGORIES}
                    </SelectItem>
                    {categories.map((c) => (
                      <SelectItem key={c.uuid} value={c.slug} className="text-xs font-medium">
                        {c.name}
                      </SelectItem>
                    ))}
                  </SelectContent>
                </Select>

                <Select value={sort} onValueChange={(v) => handleSortSelectChange(v as string)}>
                  <SelectTrigger className="h-10 rounded-xl border-0 bg-muted/40 text-xs font-semibold">
                    <SelectValue placeholder="Sort by">
                      {SORT_OPTIONS.find((o) => o.value === sort)?.label ?? "Sort by"}
                    </SelectValue>
                  </SelectTrigger>
                  <SelectContent className="rounded-xl">
                    {SORT_OPTIONS.map((option) => (
                      <SelectItem key={option.value} value={option.value} className="text-xs font-medium">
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
            <Select value={platform} onValueChange={(v) => setPlatform(v as string)}>
              <SelectTrigger className="h-10 w-full rounded-2xl border-0 bg-muted/40 text-xs font-semibold sm:w-36">
                <SelectValue placeholder="Platform" />
              </SelectTrigger>
              <SelectContent className="rounded-2xl">
                <SelectItem value={ALL_PLATFORMS} className="text-xs font-medium">
                  {ALL_PLATFORMS}
                </SelectItem>
                {PLATFORM_LABELS.map((p) => (
                  <SelectItem key={p} value={p} className="text-xs font-medium">
                    {p}
                  </SelectItem>
                ))}
              </SelectContent>
            </Select>

            <Select value={category} onValueChange={(v) => handleCategorySelectChange(v as string)}>
              <SelectTrigger className="h-10 w-full rounded-2xl border-0 bg-muted/40 text-xs font-semibold sm:w-36">
                <SelectValue placeholder="Category" />
              </SelectTrigger>
              <SelectContent className="rounded-2xl">
                <SelectItem value={ALL_CATEGORIES} className="text-xs font-medium">
                  {ALL_CATEGORIES}
                </SelectItem>
                {categories.map((c) => (
                  <SelectItem key={c.uuid} value={c.slug} className="text-xs font-medium">
                    {c.name}
                  </SelectItem>
                ))}
              </SelectContent>
            </Select>

            <Select value={sort} onValueChange={(v) => handleSortSelectChange(v as string)}>
              <SelectTrigger className="h-10 w-full rounded-2xl border-0 bg-muted/40 text-xs font-semibold sm:w-40">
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
            {visibleTasks.length}
          </strong>{" "}
          available task{visibleTasks.length === 1 ? "" : "s"}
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

      {/* 5. Task Cards Grid / List View */}
      {isLoading ? (
        <div className="flex items-center justify-center rounded-3xl border-0 bg-card px-4 py-16 text-center shadow-[0_4px_20px_-4px_rgba(0,0,0,0.05)]">
          <span className="text-xs font-semibold text-muted-foreground">Loading tasks…</span>
        </div>
      ) : (
        <AnimatePresence mode="popLayout">
          {visibleTasks.length === 0 ? (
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
                Try adjusting your search query or reset your filters to view available tasks.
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
            <>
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
                {visibleTasks.map((task) => (
                  <TaskCard
                    key={task.uuid}
                    task={task}
                    viewMode={viewMode}
                    onStart={(t) => setActiveTaskUuid(t.uuid)}
                  />
                ))}
              </motion.div>

              {nextCursor && (
                <div className="flex justify-center pt-2">
                  <Button
                    onClick={loadMore}
                    disabled={isLoadingMore}
                    variant="outline"
                    className="gap-1.5 rounded-2xl text-xs font-bold"
                  >
                    {isLoadingMore ? "Loading…" : "Load more tasks"}
                  </Button>
                </div>
              )}
            </>
          )}
        </AnimatePresence>
      )}

      <TaskDrawer
        taskUuid={activeTaskUuid}
        onClose={() => setActiveTaskUuid(null)}
        onChanged={() => activeTaskUuid && refreshTaskInList(activeTaskUuid)}
      />
    </motion.div>
  )
}
