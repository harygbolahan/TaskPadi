import * as React from "react"
import { Link } from "react-router-dom"
import {
  Search,
  X,
  Zap,
  CheckCircle2,
  Clock,
  LayoutGrid,
  List,
  ArrowUpRight,
  AlertCircle,
  Hourglass,
  ExternalLink,
  Sparkles,
  RefreshCw,
  TrendingUp,
  FileCheck2,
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
import { Card } from "@/components/ui/Card"
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/Table"
import { TaskStatusBadge } from "@/components/TaskStatusBadge"
import { MY_TASKS, type MyTask, type MyTaskStatus } from "@/data/MyTasks"
import { formatCurrency } from "@/lib/currency"
import { cn } from "@/lib/utils"

const STATUS_TABS: Array<"All" | MyTaskStatus> = [
  "All",
  "In Progress",
  "Submitted",
  "Pending",
  "Approved",
  "Rejected",
  "Expired",
]

const PLATFORM_OPTIONS = [
  "All Platforms",
  "Instagram",
  "YouTube",
  "Facebook",
  "Twitter",
  "Telegram",
  "Website",
]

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
  hidden: { opacity: 0, y: 16, scale: 0.98 },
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

export function MyTasksPage() {
  const [activeTab, setActiveTab] = React.useState<"All" | MyTaskStatus>("All")
  const [searchQuery, setSearchQuery] = React.useState("")
  const [selectedPlatform, setSelectedPlatform] =
    React.useState("All Platforms")
  const [viewMode, setViewMode] = React.useState<"grid" | "table">("grid")
  const [selectedTask, setSelectedTask] = React.useState<MyTask | null>(null)
  const [isModalOpen, setIsModalOpen] = React.useState(false)

  // Calculate Summary Metrics
  const totalEarned = MY_TASKS.filter((t) => t.status === "Approved").reduce(
    (acc, t) => acc + t.reward,
    0
  )
  const inProgressCount = MY_TASKS.filter(
    (t) => t.status === "In Progress"
  ).length
  const pendingReviewCount = MY_TASKS.filter(
    (t) => t.status === "Pending" || t.status === "Submitted"
  ).length
  const approvedCount = MY_TASKS.filter((t) => t.status === "Approved").length

  const totalCompletedOrRejected = MY_TASKS.filter(
    (t) => t.status === "Approved" || t.status === "Rejected"
  ).length
  const approvalRate =
    totalCompletedOrRejected > 0
      ? Math.round((approvedCount / totalCompletedOrRejected) * 100)
      : 100

  const filteredTasks = MY_TASKS.filter((task) => {
    // Tab filter
    if (activeTab !== "All" && task.status !== activeTab) {
      return false
    }
    // Platform filter
    if (
      selectedPlatform !== "All Platforms" &&
      task.platform.toLowerCase() !== selectedPlatform.toLowerCase()
    ) {
      return false
    }
    // Search filter
    if (
      searchQuery &&
      !task.title.toLowerCase().includes(searchQuery.toLowerCase()) &&
      !task.platform.toLowerCase().includes(searchQuery.toLowerCase()) &&
      !task.category.toLowerCase().includes(searchQuery.toLowerCase())
    ) {
      return false
    }
    return true
  })

  // Count per status tab
  const getTabCount = (tab: "All" | MyTaskStatus) => {
    if (tab === "All") return MY_TASKS.length
    return MY_TASKS.filter((t) => t.status === tab).length
  }

  const handleOpenTaskDetails = (task: MyTask) => {
    setSelectedTask(task)
    setIsModalOpen(true)
  }

  return (
    <div className="mx-auto min-h-screen max-w-7xl space-y-4 px-4 pt-2 pb-16 sm:space-y-6 sm:px-6">
      {/* 1. Header Banner & Metrics Summary */}
      <div className="flex flex-col gap-4">
        <div className="flex flex-col justify-between gap-3 sm:flex-row sm:items-center">
          <div>
            <div className="mb-2 inline-flex items-center gap-2 rounded-full border border-primary/20 bg-primary/10 px-2 py-0.5 text-[10px] font-bold text-primary sm:px-3 sm:py-1 sm:text-xs">
              <Sparkles className="animate-spin-slow size-3 sm:size-3.5" /> Task Dashboard
            </div>
            <h1 className="font-heading text-xl font-extrabold tracking-tight text-foreground sm:text-2xl lg:text-3xl">
              My Tasks
            </h1>
            <p className="mt-1 text-xs text-muted-foreground sm:text-sm">
              Track your task progress, submissions, earnings, and approval
              status in real-time.
            </p>
          </div>

          <Link to="/marketplace">
            <Button className="w-full cursor-pointer gap-1.5 rounded-xl px-3 py-2 text-xs font-bold shadow-lg shadow-primary/20 sm:w-auto sm:rounded-2xl sm:px-4 sm:py-2.5 sm:text-sm">
              <Zap className="size-3 fill-primary-foreground sm:size-4" /> Explore Tasks
            </Button>
          </Link>
        </div>

        {/* Metric Cards Grid */}
        <div className="grid grid-cols-2 gap-2 sm:gap-3 lg:grid-cols-4">
          {/* Total Earned */}
          <Card className="flex flex-col justify-between rounded-2xl border-emerald-500/20 bg-linear-to-br from-card to-emerald-500/5 p-3 shadow-sm sm:rounded-3xl sm:p-4">
            <div className="flex items-center justify-between">
              <span className="text-[10px] font-bold tracking-wider text-muted-foreground uppercase sm:text-[11px]">
                Total Earned
              </span>
              <div className="rounded-lg bg-emerald-500/10 p-1.5 text-emerald-500 sm:rounded-xl sm:p-2">
                <TrendingUp className="size-3 sm:size-4" />
              </div>
            </div>
            <div className="mt-2">
              <span className="font-heading text-lg font-extrabold text-emerald-500 sm:text-xl lg:text-2xl">
                {formatCurrency(totalEarned)}
              </span>
              <span className="mt-0.5 block text-[9px] text-muted-foreground sm:text-[10px]">
                From {approvedCount} completed tasks
              </span>
            </div>
          </Card>

          {/* In Progress */}
          <Card className="flex flex-col justify-between rounded-2xl border-amber-500/20 bg-linear-to-br from-card to-amber-500/5 p-3 shadow-sm sm:rounded-3xl sm:p-4">
            <div className="flex items-center justify-between">
              <span className="text-[10px] font-bold tracking-wider text-muted-foreground uppercase sm:text-[11px]">
                In Progress
              </span>
              <div className="rounded-lg bg-amber-500/10 p-1.5 text-amber-500 sm:rounded-xl sm:p-2">
                <Clock className="size-3 sm:size-4" />
              </div>
            </div>
            <div className="mt-2">
              <span className="font-heading text-lg font-extrabold text-amber-500 sm:text-xl lg:text-2xl">
                {inProgressCount}
              </span>
              <span className="mt-0.5 block text-[9px] text-muted-foreground sm:text-[10px]">
                Active tasks to complete
              </span>
            </div>
          </Card>

          {/* Pending Review */}
          <Card className="flex flex-col justify-between rounded-2xl border-sky-500/20 bg-linear-to-br from-card to-sky-500/5 p-3 shadow-sm sm:rounded-3xl sm:p-4">
            <div className="flex items-center justify-between">
              <span className="text-[10px] font-bold tracking-wider text-muted-foreground uppercase sm:text-[11px]">
                Pending Review
              </span>
              <div className="rounded-lg bg-sky-500/10 p-1.5 text-sky-500 sm:rounded-xl sm:p-2">
                <Hourglass className="size-3 sm:size-4" />
              </div>
            </div>
            <div className="mt-2">
              <span className="font-heading text-lg font-extrabold text-sky-500 sm:text-xl lg:text-2xl">
                {pendingReviewCount}
              </span>
              <span className="mt-0.5 block text-[9px] text-muted-foreground sm:text-[10px]">
                Awaiting advertiser approval
              </span>
            </div>
          </Card>

          {/* Approval Rate */}
          <Card className="flex flex-col justify-between rounded-2xl border-purple-500/20 bg-linear-to-br from-card to-purple-500/5 p-3 shadow-sm sm:rounded-3xl sm:p-4">
            <div className="flex items-center justify-between">
              <span className="text-[10px] font-bold tracking-wider text-muted-foreground uppercase sm:text-[11px]">
                Approval Rate
              </span>
              <div className="rounded-lg bg-purple-500/10 p-1.5 text-purple-500 sm:rounded-xl sm:p-2">
                <FileCheck2 className="size-3 sm:size-4" />
              </div>
            </div>
            <div className="mt-2">
              <span className="font-heading text-lg font-extrabold text-purple-500 sm:text-xl lg:text-2xl">
                {approvalRate}%
              </span>
              <span className="mt-0.5 block text-[9px] text-muted-foreground sm:text-[10px]">
                Quality score based on submissions
              </span>
            </div>
          </Card>
        </div>
      </div>

      {/* 2. Filter & Controls Toolbar */}
      <Card className="space-y-3 rounded-2xl border-border/50 p-3 shadow-sm sm:rounded-3xl sm:p-5">
        <div className="flex flex-col items-stretch justify-between gap-2 md:flex-row md:items-center">
          {/* Search Bar */}
          <div className="relative flex-1">
            <Search className="pointer-events-none absolute top-1/2 left-3 size-3.5 -translate-y-1/2 text-muted-foreground sm:left-3.5 sm:size-4" />
            <Input
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder="Search tasks..."
              className="h-9 rounded-xl border-border/60 bg-muted/40 pr-8 pl-9 text-[11px] focus:border-primary sm:h-11 sm:rounded-2xl sm:pr-10 sm:pl-10 sm:text-xs"
            />
            {searchQuery && (
              <button
                onClick={() => setSearchQuery("")}
                className="absolute top-1/2 right-2.5 -translate-y-1/2 cursor-pointer rounded-full p-1 text-muted-foreground hover:bg-muted sm:right-3"
              >
                <X className="size-3 sm:size-3.5" />
              </button>
            )}
          </div>

          <div className="flex items-center gap-2">
            {/* Platform Dropdown */}
            <Select
              value={selectedPlatform}
              onValueChange={(val) =>
                setSelectedPlatform(val || "All Platforms")
              }
            >
              <SelectTrigger className="h-9 w-27.5 rounded-xl border-border/60 bg-muted/40 text-[10px] font-semibold sm:h-11 sm:w-37.5 sm:rounded-2xl sm:text-xs sm:font-semibold">
                <SelectValue placeholder="Platform" />
              </SelectTrigger>
              <SelectContent className="rounded-xl sm:rounded-2xl">
                {PLATFORM_OPTIONS.map((plat) => (
                  <SelectItem
                    key={plat}
                    value={plat}
                    className="text-[10px] font-medium sm:text-xs"
                  >
                    {plat}
                  </SelectItem>
                ))}
              </SelectContent>
            </Select>

            {/* Status Filter Dropdown */}
            <Select
              value={activeTab}
              onValueChange={(val) => setActiveTab(val as "All" | MyTaskStatus)}
            >
              <SelectTrigger className="h-9 w-27.5 rounded-xl border-border/60 bg-muted/40 text-[10px] font-semibold sm:h-11 sm:w-37.5 sm:rounded-2xl sm:text-xs sm:font-semibold">
                <SelectValue placeholder="Status" />
              </SelectTrigger>
              <SelectContent className="rounded-xl sm:rounded-2xl">
                {STATUS_TABS.map((tab) => {
                  const count = getTabCount(tab)
                  return (
                    <SelectItem
                      key={tab}
                      value={tab}
                      className="text-[10px] font-medium sm:text-xs"
                    >
                      <div className="flex items-center justify-between gap-4">
                        <span>{tab}</span>
                        <span className="rounded-full bg-muted px-2 py-0.5 text-[10px] font-bold text-muted-foreground">
                          {count}
                        </span>
                      </div>
                    </SelectItem>
                  )
                })}
              </SelectContent>
            </Select>

            {/* View Mode Toggle */}
            <div className="hidden shrink-0 items-center rounded-xl border border-border/50 bg-muted/50 p-1 sm:rounded-2xl sm:flex">
              <button
                onClick={() => setViewMode("grid")}
                className={cn(
                  "flex cursor-pointer items-center gap-1.5 rounded-lg p-1.5 text-[10px] font-bold transition-all sm:rounded-xl sm:p-2 sm:text-xs",
                  viewMode === "grid"
                    ? "bg-background text-foreground shadow-sm"
                    : "text-muted-foreground hover:text-foreground"
                )}
                title="Grid Cards View"
              >
                <LayoutGrid className="size-3.5 sm:size-4" />
                <span className="hidden text-xs md:inline">Grid</span>
              </button>
              <button
                onClick={() => setViewMode("table")}
                className={cn(
                  "flex cursor-pointer items-center gap-1.5 rounded-lg p-1.5 text-[10px] font-bold transition-all sm:rounded-xl sm:p-2 sm:text-xs",
                  viewMode === "table"
                    ? "bg-background text-foreground shadow-sm"
                    : "text-muted-foreground hover:text-foreground"
                )}
                title="Table View"
              >
                <List className="size-3.5 sm:size-4" />
                <span className="hidden text-xs md:inline">Table</span>
              </button>
            </div>
          </div>
        </div>
      </Card>

      {/* 4. Task Content (Grid vs Table vs Empty State) */}
      <AnimatePresence mode="wait">
        {filteredTasks.length === 0 ? (
          <motion.div
            key="empty-state"
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -12 }}
            className="flex flex-col items-center justify-center space-y-4 rounded-3xl border border-dashed border-border/80 bg-card/40 px-4 py-16 text-center"
          >
            <div className="rounded-3xl border border-border/50 bg-muted/50 p-4 text-muted-foreground">
              <FileCheck2 className="size-10 stroke-1 text-primary" />
            </div>
            <div className="max-w-md space-y-1">
              <h3 className="font-heading text-lg font-bold text-foreground">
                No tasks found
              </h3>
              <p className="text-xs text-muted-foreground sm:text-sm">
                {searchQuery || selectedPlatform !== "All Platforms"
                  ? "No tasks match your current filter or search query. Try resetting filters."
                  : `You currently have no tasks marked as "${activeTab}".`}
              </p>
            </div>
            <div className="flex items-center gap-3 pt-2">
              {(searchQuery ||
                selectedPlatform !== "All Platforms" ||
                activeTab !== "All") && (
                <Button
                  variant="outline"
                  onClick={() => {
                    setSearchQuery("")
                    setSelectedPlatform("All Platforms")
                    setActiveTab("All")
                  }}
                  className="gap-1.5 rounded-2xl text-xs font-bold"
                >
                  <RefreshCw className="size-3.5" /> Reset Filters
                </Button>
              )}
              <Link to="/marketplace">
                <Button className="rounded-2xl text-xs font-bold shadow-md shadow-primary/20">
                  Find New Tasks
                </Button>
              </Link>
            </div>
          </motion.div>
        ) : viewMode === "grid" ? (
          /* Responsive Cards Grid */
          <motion.div
            key="grid-view"
            variants={containerVariants}
            initial="hidden"
            animate="show"
            className="grid grid-cols-1 gap-4 md:grid-cols-2 lg:grid-cols-3"
          >
            {filteredTasks.map((task) => (
              <motion.div key={task.id} variants={itemVariants}>
                <Card className="group flex h-full flex-col justify-between rounded-3xl border-border/50 bg-card p-4 transition-all duration-300 hover:border-primary/40 hover:shadow-lg sm:p-5">
                  <div className="space-y-3">
                    {/* Header: Platform Badge + Status Badge */}
                    <div className="flex items-center justify-between gap-2">
                      <span className="inline-flex items-center gap-1.5 rounded-xl border border-border/40 bg-muted/60 px-2.5 py-1 text-[11px] font-bold text-muted-foreground">
                        {task.platform}
                      </span>
                      <TaskStatusBadge status={task.status} />
                    </div>

                    {/* Task Title */}
                    <div>
                      <span className="text-[10px] font-bold tracking-wider text-primary uppercase">
                        {task.category}
                      </span>
                      <h3 className="mt-0.5 line-clamp-2 font-heading text-base font-extrabold text-foreground transition-colors group-hover:text-primary">
                        {task.title}
                      </h3>
                    </div>

                    {/* Time Remaining or Proof Note */}
                    {task.timeRemaining && (
                      <div className="flex w-fit items-center gap-1.5 rounded-xl bg-amber-500/10 px-2.5 py-1 text-xs font-medium text-amber-600 dark:text-amber-400">
                        <Clock className="size-3.5" />
                        <span>{task.timeRemaining}</span>
                      </div>
                    )}

                    {task.rejectionReason && (
                      <div className="flex items-start gap-1.5 rounded-xl bg-rose-500/10 p-2.5 text-xs font-medium text-rose-500">
                        <AlertCircle className="mt-0.5 size-3.5 shrink-0" />
                        <span className="line-clamp-2">
                          {task.rejectionReason}
                        </span>
                      </div>
                    )}
                  </div>

                  {/* Card Footer: Reward + Action */}
                  <div className="mt-5 flex items-center justify-between gap-2 border-t border-border/40 pt-3.5">
                    <div>
                      <span className="block text-[10px] font-semibold text-muted-foreground uppercase">
                        Payout
                      </span>
                      <span className="font-heading text-lg font-extrabold text-emerald-500">
                        {formatCurrency(task.reward)}
                      </span>
                    </div>

                    <Button
                      onClick={() => handleOpenTaskDetails(task)}
                      size="sm"
                      variant={
                        task.status === "In Progress" ? "default" : "secondary"
                      }
                      className="cursor-pointer gap-1 rounded-2xl text-xs font-bold shadow-sm"
                    >
                      <span>
                        {task.status === "In Progress"
                          ? "Submit Proof"
                          : task.status === "Rejected"
                            ? "View Reason"
                            : "Details"}
                      </span>
                      <ArrowUpRight className="size-3.5" />
                    </Button>
                  </div>
                </Card>
              </motion.div>
            ))}
          </motion.div>
        ) : (
          /* Table View for Desktop */
          <motion.div
            key="table-view"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
          >
            <Card className="overflow-hidden rounded-3xl border-border/50 shadow-sm">
              <div className="overflow-x-auto">
                <Table>
                  <TableHeader>
                    <TableRow className="border-border/50 bg-muted/40">
                      <TableHead className="font-bold">Task Title</TableHead>
                      <TableHead className="font-bold">Platform</TableHead>
                      <TableHead className="font-bold">Category</TableHead>
                      <TableHead className="font-bold">Reward</TableHead>
                      <TableHead className="font-bold">Status</TableHead>
                      <TableHead className="font-bold">Date</TableHead>
                      <TableHead className="text-right font-bold">
                        Action
                      </TableHead>
                    </TableRow>
                  </TableHeader>
                  <TableBody>
                    {filteredTasks.map((task) => (
                      <TableRow
                        key={task.id}
                        className="border-border/40 transition-colors hover:bg-muted/30"
                      >
                        <TableCell className="max-w-60 truncate font-bold text-foreground">
                          {task.title}
                        </TableCell>
                        <TableCell>
                          <span className="rounded-xl border border-border/40 bg-muted px-2.5 py-1 text-xs font-semibold text-muted-foreground">
                            {task.platform}
                          </span>
                        </TableCell>
                        <TableCell className="text-xs font-medium text-muted-foreground">
                          {task.category}
                        </TableCell>
                        <TableCell className="font-heading font-extrabold text-emerald-500">
                          {formatCurrency(task.reward)}
                        </TableCell>
                        <TableCell>
                          <TaskStatusBadge status={task.status} />
                        </TableCell>
                        <TableCell className="text-xs text-muted-foreground">
                          {task.date}
                        </TableCell>
                        <TableCell className="text-right">
                          <Button
                            onClick={() => handleOpenTaskDetails(task)}
                            size="sm"
                            variant="ghost"
                            className="cursor-pointer gap-1 rounded-xl text-xs font-bold hover:bg-primary/10 hover:text-primary"
                          >
                            <span>Details</span>
                            <ExternalLink className="size-3.5" />
                          </Button>
                        </TableCell>
                      </TableRow>
                    ))}
                  </TableBody>
                </Table>
              </div>
            </Card>
          </motion.div>
        )}
      </AnimatePresence>

      {/* 5. Task Detail Preview Modal */}
      <AnimatePresence>
        {isModalOpen && selectedTask && (
          <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/60 p-4 backdrop-blur-sm">
            <motion.div
              initial={{ opacity: 0, scale: 0.95, y: 10 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.95, y: 10 }}
              className="relative w-full max-w-lg space-y-5 rounded-3xl border border-border/60 bg-card p-6 shadow-2xl"
            >
              {/* Modal Close Button */}
              <button
                onClick={() => setIsModalOpen(false)}
                className="absolute top-4 right-4 cursor-pointer rounded-full p-2 text-muted-foreground transition-colors hover:bg-muted"
              >
                <X className="size-4" />
              </button>

              {/* Modal Header */}
              <div className="space-y-2 pr-6">
                <div className="flex items-center gap-2">
                  <span className="rounded-xl bg-primary/10 px-2.5 py-0.5 text-xs font-bold text-primary">
                    {selectedTask.platform}
                  </span>
                  <TaskStatusBadge status={selectedTask.status} />
                </div>
                <h3 className="font-heading text-lg font-extrabold text-foreground">
                  {selectedTask.title}
                </h3>
              </div>

              {/* Reward & Advertiser Box */}
              <div className="flex items-center justify-between rounded-2xl border border-border/50 bg-muted/40 p-4">
                <div>
                  <span className="block text-[10px] font-bold text-muted-foreground uppercase">
                    Advertiser
                  </span>
                  <span className="text-xs font-bold text-foreground">
                    {selectedTask.advertiser || "Verified Advertiser"}
                  </span>
                </div>
                <div className="text-right">
                  <span className="block text-[10px] font-bold text-muted-foreground uppercase">
                    Payout Reward
                  </span>
                  <span className="font-heading text-lg font-extrabold text-emerald-500">
                    {formatCurrency(selectedTask.reward)}
                  </span>
                </div>
              </div>

              {/* Task Info Sections */}
              <div className="space-y-3 text-xs">
                {selectedTask.instructions && (
                  <div className="rounded-2xl border border-border/40 bg-muted/30 p-3">
                    <span className="mb-1 block font-bold text-foreground">
                      Instructions:
                    </span>
                    <p className="leading-relaxed text-muted-foreground">
                      {selectedTask.instructions}
                    </p>
                  </div>
                )}

                {selectedTask.proofSubmitted && (
                  <div className="rounded-2xl border border-emerald-500/20 bg-emerald-500/10 p-3 text-emerald-700 dark:text-emerald-300">
                    <span className="mb-1 block font-bold">
                      Proof Submitted:
                    </span>
                    <p className="leading-relaxed">
                      {selectedTask.proofSubmitted}
                    </p>
                  </div>
                )}

                {selectedTask.rejectionReason && (
                  <div className="rounded-2xl border border-rose-500/20 bg-rose-500/10 p-3 text-rose-600 dark:text-rose-400">
                    <span className="mb-1 block font-bold">
                      Rejection Reason:
                    </span>
                    <p className="leading-relaxed">
                      {selectedTask.rejectionReason}
                    </p>
                  </div>
                )}

                <div className="flex items-center justify-between pt-1 text-muted-foreground">
                  <span>Started On: {selectedTask.date}</span>
                  {selectedTask.timeRemaining && (
                    <span className="font-semibold text-amber-500">
                      {selectedTask.timeRemaining}
                    </span>
                  )}
                </div>
              </div>

              {/* Modal Actions */}
              <div className="flex items-center justify-end gap-3 border-t border-border/40 pt-2">
                <Button
                  variant="outline"
                  onClick={() => setIsModalOpen(false)}
                  className="rounded-2xl text-xs font-bold"
                >
                  Close
                </Button>
                {selectedTask.status === "In Progress" && (
                  <Button className="gap-1.5 rounded-2xl text-xs font-bold shadow-md shadow-primary/20">
                    <CheckCircle2 className="size-4" /> Submit Proof Now
                  </Button>
                )}
              </div>
            </motion.div>
          </div>
        )}
      </AnimatePresence>
    </div>
  )
}
