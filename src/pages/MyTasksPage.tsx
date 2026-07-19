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
  ShieldCheck,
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
  const [selectedPlatform, setSelectedPlatform] = React.useState("All Platforms")
  const [viewMode, setViewMode] = React.useState<"grid" | "table">("grid")
  const [selectedTask, setSelectedTask] = React.useState<MyTask | null>(null)
  const [isModalOpen, setIsModalOpen] = React.useState(false)

  // Calculate Summary Metrics
  const totalEarned = MY_TASKS.filter((t) => t.status === "Approved").reduce(
    (acc, t) => acc + t.reward,
    0
  )
  const inProgressCount = MY_TASKS.filter((t) => t.status === "In Progress").length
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
    <div className="min-h-screen pb-16 pt-2 space-y-6 sm:space-y-8 px-4 sm:px-6 max-w-7xl mx-auto">
      {/* 1. Header Banner & Metrics Summary */}
      <div className="flex flex-col gap-6">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
          <div>
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-primary/10 border border-primary/20 text-xs font-bold text-primary mb-2">
              <Sparkles className="size-3.5 animate-spin-slow" /> Task Dashboard
            </div>
            <h1 className="text-2xl sm:text-3xl font-extrabold font-heading text-foreground tracking-tight">
              My Tasks
            </h1>
            <p className="text-xs sm:text-sm text-muted-foreground mt-1">
              Track your task progress, submissions, earnings, and approval status in real-time.
            </p>
          </div>

          <Link to="/marketplace">
            <Button className="w-full sm:w-auto font-bold rounded-2xl shadow-lg shadow-primary/20 gap-2 cursor-pointer">
              <Zap className="size-4 fill-primary-foreground" /> Explore Tasks
            </Button>
          </Link>
        </div>

        {/* Metric Cards Grid */}
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-3 sm:gap-4">
          {/* Total Earned */}
          <Card className="p-4 rounded-3xl bg-gradient-to-br from-card to-emerald-500/5 border-emerald-500/20 shadow-sm flex flex-col justify-between">
            <div className="flex items-center justify-between">
              <span className="text-[11px] font-bold text-muted-foreground uppercase tracking-wider">
                Total Earned
              </span>
              <div className="p-2 rounded-xl bg-emerald-500/10 text-emerald-500">
                <TrendingUp className="size-4" />
              </div>
            </div>
            <div className="mt-3">
              <span className="text-xl sm:text-2xl font-extrabold font-heading text-emerald-500">
                {formatCurrency(totalEarned)}
              </span>
              <span className="text-[10px] text-muted-foreground block mt-0.5">
                From {approvedCount} completed tasks
              </span>
            </div>
          </Card>

          {/* In Progress */}
          <Card className="p-4 rounded-3xl bg-gradient-to-br from-card to-amber-500/5 border-amber-500/20 shadow-sm flex flex-col justify-between">
            <div className="flex items-center justify-between">
              <span className="text-[11px] font-bold text-muted-foreground uppercase tracking-wider">
                In Progress
              </span>
              <div className="p-2 rounded-xl bg-amber-500/10 text-amber-500">
                <Clock className="size-4" />
              </div>
            </div>
            <div className="mt-3">
              <span className="text-xl sm:text-2xl font-extrabold font-heading text-amber-500">
                {inProgressCount}
              </span>
              <span className="text-[10px] text-muted-foreground block mt-0.5">
                Active tasks to complete
              </span>
            </div>
          </Card>

          {/* Pending Review */}
          <Card className="p-4 rounded-3xl bg-gradient-to-br from-card to-sky-500/5 border-sky-500/20 shadow-sm flex flex-col justify-between">
            <div className="flex items-center justify-between">
              <span className="text-[11px] font-bold text-muted-foreground uppercase tracking-wider">
                Pending Review
              </span>
              <div className="p-2 rounded-xl bg-sky-500/10 text-sky-500">
                <Hourglass className="size-4" />
              </div>
            </div>
            <div className="mt-3">
              <span className="text-xl sm:text-2xl font-extrabold font-heading text-sky-500">
                {pendingReviewCount}
              </span>
              <span className="text-[10px] text-muted-foreground block mt-0.5">
                Awaiting advertiser approval
              </span>
            </div>
          </Card>

          {/* Approval Rate */}
          <Card className="p-4 rounded-3xl bg-gradient-to-br from-card to-purple-500/5 border-purple-500/20 shadow-sm flex flex-col justify-between">
            <div className="flex items-center justify-between">
              <span className="text-[11px] font-bold text-muted-foreground uppercase tracking-wider">
                Approval Rate
              </span>
              <div className="p-2 rounded-xl bg-purple-500/10 text-purple-500">
                <ShieldCheck className="size-4" />
              </div>
            </div>
            <div className="mt-3">
              <span className="text-xl sm:text-2xl font-extrabold font-heading text-purple-500">
                {approvalRate}%
              </span>
              <span className="text-[10px] text-muted-foreground block mt-0.5">
                Quality score based on submissions
              </span>
            </div>
          </Card>
        </div>
      </div>

      {/* 2. Filter & Controls Toolbar */}
      <Card className="p-4 sm:p-5 rounded-3xl border-border/50 shadow-sm space-y-4">
        <div className="flex flex-col md:flex-row items-stretch md:items-center justify-between gap-3">
          {/* Search Bar */}
          <div className="relative flex-1">
            <Search className="absolute left-3.5 top-1/2 -translate-y-1/2 size-4 text-muted-foreground pointer-events-none" />
            <Input
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder="Search my tasks by title, platform, or category..."
              className="pl-10 pr-9 h-11 rounded-2xl text-xs sm:text-sm bg-muted/40 border-border/60 focus:border-primary"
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

          <div className="flex items-center gap-2 sm:gap-3">
            {/* Platform Dropdown */}
            <Select value={selectedPlatform} onValueChange={(val) => setSelectedPlatform(val || "All Platforms")}>
              <SelectTrigger className="h-11 rounded-2xl text-xs sm:text-sm font-semibold w-[150px] sm:w-[170px] bg-muted/40 border-border/60">
                <SelectValue placeholder="Platform" />
              </SelectTrigger>
              <SelectContent className="rounded-2xl">
                {PLATFORM_OPTIONS.map((plat) => (
                  <SelectItem key={plat} value={plat} className="text-xs font-medium">
                    {plat}
                  </SelectItem>
                ))}
              </SelectContent>
            </Select>

            {/* View Mode Toggle */}
            <div className="hidden sm:flex items-center p-1 rounded-2xl bg-muted/50 border border-border/50 shrink-0">
              <button
                onClick={() => setViewMode("grid")}
                className={cn(
                  "p-2 rounded-xl text-xs font-bold transition-all cursor-pointer flex items-center gap-1.5",
                  viewMode === "grid"
                    ? "bg-background text-foreground shadow-sm"
                    : "text-muted-foreground hover:text-foreground"
                )}
                title="Grid Cards View"
              >
                <LayoutGrid className="size-4" />
                <span className="hidden md:inline text-xs">Grid</span>
              </button>
              <button
                onClick={() => setViewMode("table")}
                className={cn(
                  "p-2 rounded-xl text-xs font-bold transition-all cursor-pointer flex items-center gap-1.5",
                  viewMode === "table"
                    ? "bg-background text-foreground shadow-sm"
                    : "text-muted-foreground hover:text-foreground"
                )}
                title="Table View"
              >
                <List className="size-4" />
                <span className="hidden md:inline text-xs">Table</span>
              </button>
            </div>
          </div>
        </div>

        {/* 3. Status Filter Tabs */}
        <div className="flex items-center gap-1.5 sm:gap-2 overflow-x-auto scrollbar-none pt-2 pb-1 border-t border-border/40">
          {STATUS_TABS.map((tab) => {
            const count = getTabCount(tab)
            const isActive = activeTab === tab

            return (
              <button
                key={tab}
                onClick={() => setActiveTab(tab)}
                className={cn(
                  "relative px-3.5 py-2 rounded-2xl text-xs font-bold whitespace-nowrap transition-all cursor-pointer flex items-center gap-2 border-0 overflow-hidden",
                  isActive
                    ? "bg-primary text-primary-foreground shadow-md shadow-primary/20 font-extrabold"
                    : "bg-muted/40 text-muted-foreground hover:text-foreground hover:bg-muted/70"
                )}
              >
                <span>{tab}</span>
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
      </Card>

      {/* 4. Task Content (Grid vs Table vs Empty State) */}
      <AnimatePresence mode="wait">
        {filteredTasks.length === 0 ? (
          <motion.div
            key="empty-state"
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -12 }}
            className="py-16 px-4 text-center rounded-3xl border border-dashed border-border/80 bg-card/40 flex flex-col items-center justify-center space-y-4"
          >
            <div className="p-4 rounded-3xl bg-muted/50 text-muted-foreground border border-border/50">
              <FileCheck2 className="size-10 stroke-1 text-primary" />
            </div>
            <div className="max-w-md space-y-1">
              <h3 className="text-lg font-bold font-heading text-foreground">
                No tasks found
              </h3>
              <p className="text-xs sm:text-sm text-muted-foreground">
                {searchQuery || selectedPlatform !== "All Platforms"
                  ? "No tasks match your current filter or search query. Try resetting filters."
                  : `You currently have no tasks marked as "${activeTab}".`}
              </p>
            </div>
            <div className="flex items-center gap-3 pt-2">
              {(searchQuery || selectedPlatform !== "All Platforms" || activeTab !== "All") && (
                <Button
                  variant="outline"
                  onClick={() => {
                    setSearchQuery("")
                    setSelectedPlatform("All Platforms")
                    setActiveTab("All")
                  }}
                  className="rounded-2xl text-xs font-bold gap-1.5"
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
            className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4"
          >
            {filteredTasks.map((task) => (
              <motion.div key={task.id} variants={itemVariants}>
                <Card className="h-full p-4 sm:p-5 rounded-3xl border-border/50 hover:border-primary/40 hover:shadow-lg transition-all duration-300 flex flex-col justify-between bg-card group">
                  <div className="space-y-3">
                    {/* Header: Platform Badge + Status Badge */}
                    <div className="flex items-center justify-between gap-2">
                      <span className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-xl text-[11px] font-bold bg-muted/60 text-muted-foreground border border-border/40">
                        {task.platform}
                      </span>
                      <TaskStatusBadge status={task.status} />
                    </div>

                    {/* Task Title */}
                    <div>
                      <span className="text-[10px] font-bold uppercase tracking-wider text-primary">
                        {task.category}
                      </span>
                      <h3 className="font-heading text-base font-extrabold text-foreground group-hover:text-primary transition-colors line-clamp-2 mt-0.5">
                        {task.title}
                      </h3>
                    </div>

                    {/* Time Remaining or Proof Note */}
                    {task.timeRemaining && (
                      <div className="flex items-center gap-1.5 text-xs text-amber-600 dark:text-amber-400 font-medium bg-amber-500/10 px-2.5 py-1 rounded-xl w-fit">
                        <Clock className="size-3.5" />
                        <span>{task.timeRemaining}</span>
                      </div>
                    )}

                    {task.rejectionReason && (
                      <div className="flex items-start gap-1.5 text-xs text-rose-500 font-medium bg-rose-500/10 p-2.5 rounded-xl">
                        <AlertCircle className="size-3.5 shrink-0 mt-0.5" />
                        <span className="line-clamp-2">{task.rejectionReason}</span>
                      </div>
                    )}
                  </div>

                  {/* Card Footer: Reward + Action */}
                  <div className="mt-5 pt-3.5 border-t border-border/40 flex items-center justify-between gap-2">
                    <div>
                      <span className="text-[10px] text-muted-foreground block font-semibold uppercase">
                        Payout
                      </span>
                      <span className="text-lg font-extrabold font-heading text-emerald-500">
                        {formatCurrency(task.reward)}
                      </span>
                    </div>

                    <Button
                      onClick={() => handleOpenTaskDetails(task)}
                      size="sm"
                      variant={task.status === "In Progress" ? "default" : "secondary"}
                      className="rounded-2xl text-xs font-bold gap-1 cursor-pointer shadow-sm"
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
            <Card className="rounded-3xl border-border/50 overflow-hidden shadow-sm">
              <div className="overflow-x-auto">
                <Table>
                  <TableHeader>
                    <TableRow className="bg-muted/40 border-border/50">
                      <TableHead className="font-bold">Task Title</TableHead>
                      <TableHead className="font-bold">Platform</TableHead>
                      <TableHead className="font-bold">Category</TableHead>
                      <TableHead className="font-bold">Reward</TableHead>
                      <TableHead className="font-bold">Status</TableHead>
                      <TableHead className="font-bold">Date</TableHead>
                      <TableHead className="text-right font-bold">Action</TableHead>
                    </TableRow>
                  </TableHeader>
                  <TableBody>
                    {filteredTasks.map((task) => (
                      <TableRow
                        key={task.id}
                        className="hover:bg-muted/30 border-border/40 transition-colors"
                      >
                        <TableCell className="font-bold text-foreground max-w-[240px] truncate">
                          {task.title}
                        </TableCell>
                        <TableCell>
                          <span className="px-2.5 py-1 rounded-xl text-xs font-semibold bg-muted text-muted-foreground border border-border/40">
                            {task.platform}
                          </span>
                        </TableCell>
                        <TableCell className="text-xs text-muted-foreground font-medium">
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
                            className="rounded-xl text-xs font-bold gap-1 hover:bg-primary/10 hover:text-primary cursor-pointer"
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
          <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/60 backdrop-blur-sm">
            <motion.div
              initial={{ opacity: 0, scale: 0.95, y: 10 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.95, y: 10 }}
              className="bg-card border border-border/60 rounded-3xl p-6 max-w-lg w-full shadow-2xl space-y-5 relative"
            >
              {/* Modal Close Button */}
              <button
                onClick={() => setIsModalOpen(false)}
                className="absolute right-4 top-4 p-2 rounded-full hover:bg-muted text-muted-foreground transition-colors cursor-pointer"
              >
                <X className="size-4" />
              </button>

              {/* Modal Header */}
              <div className="space-y-2 pr-6">
                <div className="flex items-center gap-2">
                  <span className="px-2.5 py-0.5 rounded-xl text-xs font-bold bg-primary/10 text-primary">
                    {selectedTask.platform}
                  </span>
                  <TaskStatusBadge status={selectedTask.status} />
                </div>
                <h3 className="font-heading text-lg font-extrabold text-foreground">
                  {selectedTask.title}
                </h3>
              </div>

              {/* Reward & Advertiser Box */}
              <div className="p-4 rounded-2xl bg-muted/40 border border-border/50 flex items-center justify-between">
                <div>
                  <span className="text-[10px] text-muted-foreground font-bold uppercase block">
                    Advertiser
                  </span>
                  <span className="text-xs font-bold text-foreground">
                    {selectedTask.advertiser || "Verified Advertiser"}
                  </span>
                </div>
                <div className="text-right">
                  <span className="text-[10px] text-muted-foreground font-bold uppercase block">
                    Payout Reward
                  </span>
                  <span className="text-lg font-extrabold font-heading text-emerald-500">
                    {formatCurrency(selectedTask.reward)}
                  </span>
                </div>
              </div>

              {/* Task Info Sections */}
              <div className="space-y-3 text-xs">
                {selectedTask.instructions && (
                  <div className="p-3 rounded-2xl bg-muted/30 border border-border/40">
                    <span className="font-bold text-foreground block mb-1">Instructions:</span>
                    <p className="text-muted-foreground leading-relaxed">{selectedTask.instructions}</p>
                  </div>
                )}

                {selectedTask.proofSubmitted && (
                  <div className="p-3 rounded-2xl bg-emerald-500/10 border border-emerald-500/20 text-emerald-700 dark:text-emerald-300">
                    <span className="font-bold block mb-1">Proof Submitted:</span>
                    <p className="leading-relaxed">{selectedTask.proofSubmitted}</p>
                  </div>
                )}

                {selectedTask.rejectionReason && (
                  <div className="p-3 rounded-2xl bg-rose-500/10 border border-rose-500/20 text-rose-600 dark:text-rose-400">
                    <span className="font-bold block mb-1">Rejection Reason:</span>
                    <p className="leading-relaxed">{selectedTask.rejectionReason}</p>
                  </div>
                )}

                <div className="flex items-center justify-between text-muted-foreground pt-1">
                  <span>Started On: {selectedTask.date}</span>
                  {selectedTask.timeRemaining && (
                    <span className="text-amber-500 font-semibold">{selectedTask.timeRemaining}</span>
                  )}
                </div>
              </div>

              {/* Modal Actions */}
              <div className="pt-2 flex items-center justify-end gap-3 border-t border-border/40">
                <Button
                  variant="outline"
                  onClick={() => setIsModalOpen(false)}
                  className="rounded-2xl text-xs font-bold"
                >
                  Close
                </Button>
                {selectedTask.status === "In Progress" && (
                  <Button className="rounded-2xl text-xs font-bold gap-1.5 shadow-md shadow-primary/20">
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
