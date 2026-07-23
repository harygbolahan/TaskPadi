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
  Upload,
} from "lucide-react"
import { motion, AnimatePresence, type Variants } from "framer-motion"
import { toast } from "@/lib/ToastManager"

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
import { assignmentsApi, type Assignment, type AssignmentStatus, type AssignmentsSummary, type ProofItemInput } from "@/lib/api/assignments"
import { tasksApi } from "@/lib/api/tasks"
import { getTaskTypeMeta, PLATFORM_LABELS } from "@/lib/taskTypeMeta"
import { mapAssignmentStatusToDisplay, type DisplayTaskStatus } from "@/lib/taskStatus"
import { cn } from "@/lib/utils"

const ALL_PLATFORMS = "All Platforms"

const STATUS_TABS: Array<"All" | DisplayTaskStatus> = [
  "All",
  "In Progress",
  "Submitted",
  "Approved",
  "Rejected",
  "Expired",
  "Abandoned",
]

const STATUS_TAB_TO_BACKEND: Record<Exclude<(typeof STATUS_TABS)[number], "All">, AssignmentStatus> = {
  "In Progress": "ACTIVE",
  Submitted: "SUBMITTED",
  Approved: "COMPLETED",
  Rejected: "REJECTED_FINAL",
  Expired: "EXPIRED",
  Abandoned: "ABANDONED",
}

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

function formatDate(iso: string | null): string {
  if (!iso) return "—"
  return new Intl.DateTimeFormat("en-GB", {
    day: "2-digit",
    month: "short",
    hour: "numeric",
    minute: "2-digit",
    hour12: true,
  }).format(new Date(iso))
}

function useCountdown(target: string | null): string | null {
  const [now, setNow] = React.useState(() => Date.now())

  React.useEffect(() => {
    if (!target) return
    const timer = setInterval(() => setNow(Date.now()), 1000)
    return () => clearInterval(timer)
  }, [target])

  if (!target) return null
  const remainingMs = new Date(target).getTime() - now
  if (remainingMs <= 0) return "Expired"

  const totalSeconds = Math.floor(remainingMs / 1000)
  const hours = Math.floor(totalSeconds / 3600)
  const minutes = Math.floor((totalSeconds % 3600) / 60)
  const seconds = totalSeconds % 60

  if (hours > 0) return `${hours}h ${minutes}m remaining`
  return `${minutes.toString().padStart(2, "0")}:${seconds.toString().padStart(2, "0")} remaining`
}

interface ProofFormValue {
  text_value?: string
  url_value?: string
  file?: File | null
}

function TaskDetailModal({
  uuid,
  onClose,
  onChanged,
}: {
  uuid: string
  onClose: () => void
  onChanged: () => void
}) {
  const [assignment, setAssignment] = React.useState<Assignment | null>(null)
  const [isLoading, setIsLoading] = React.useState(true)
  const [proofValues, setProofValues] = React.useState<Record<number, ProofFormValue>>({})
  const [isSubmitting, setIsSubmitting] = React.useState(false)
  const [isAbandoning, setIsAbandoning] = React.useState(false)
  const [confirmingAbandon, setConfirmingAbandon] = React.useState(false)

  React.useEffect(() => {
    let cancelled = false
    assignmentsApi
      .getAssignment(uuid)
      .then((data) => {
        if (!cancelled) setAssignment(data)
      })
      .catch(() => {
        if (!cancelled) toast.error("Couldn't load task details.")
      })
      .finally(() => {
        if (!cancelled) setIsLoading(false)
      })
    return () => {
      cancelled = true
    }
  }, [uuid])

  const countdown = useCountdown(assignment?.status === "ACTIVE" ? assignment.expires_at : null)

  const proofRequirements = assignment?.task?.proof_requirements?.length
    ? assignment.task.proof_requirements
    : [{ kind: "SCREENSHOT" as const, required: true, label: "Screenshot", hint: null }]

  const canSubmit = proofRequirements.every((req, index) => {
    if (!req.required) return true
    const value = proofValues[index]
    if (req.kind === "SCREENSHOT") return !!value?.file
    if (req.kind === "TEXT") return !!value?.text_value
    if (req.kind === "URL") return !!value?.url_value
    return true
  })

  const handleSubmitProof = async () => {
    if (!assignment?.task) return
    setIsSubmitting(true)

    try {
      const items: ProofItemInput[] = []

      for (let index = 0; index < proofRequirements.length; index++) {
        const req = proofRequirements[index]
        const value = proofValues[index]

        if (req.kind === "SCREENSHOT") {
          if (!value?.file) continue
          const ticket = await tasksApi.requestProofUploadUrl(assignment.task.uuid)
          await tasksApi.uploadProofFile(ticket, value.file)
          items.push({ kind: "SCREENSHOT", s3_key: ticket.s3_key })
        } else if (req.kind === "TEXT" && value?.text_value) {
          items.push({ kind: "TEXT", text_value: value.text_value })
        } else if (req.kind === "URL" && value?.url_value) {
          items.push({ kind: "URL", url_value: value.url_value })
        }
      }

      await assignmentsApi.submitProof(assignment.uuid, items)
      toast.success("Proof submitted for review.")
      onChanged()
      onClose()
    } catch {
      toast.error("Couldn't submit proof. Please try again.")
    } finally {
      setIsSubmitting(false)
    }
  }

  const handleAbandon = async () => {
    if (!assignment) return
    if (!confirmingAbandon) {
      setConfirmingAbandon(true)
      return
    }

    setIsAbandoning(true)
    try {
      await assignmentsApi.abandonAssignment(assignment.uuid)
      toast.success("Task abandoned.")
      onChanged()
      onClose()
    } catch {
      toast.error("Couldn't abandon this task.")
    } finally {
      setIsAbandoning(false)
    }
  }

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/60 p-4 backdrop-blur-sm">
      <motion.div
        initial={{ opacity: 0, scale: 0.95, y: 10 }}
        animate={{ opacity: 1, scale: 1, y: 0 }}
        exit={{ opacity: 0, scale: 0.95, y: 10 }}
        className="relative w-full max-w-lg space-y-5 rounded-3xl border border-border/60 bg-card p-6 shadow-2xl"
      >
        <button
          onClick={onClose}
          className="absolute top-4 right-4 cursor-pointer rounded-full p-2 text-muted-foreground transition-colors hover:bg-muted"
        >
          <X className="size-4" />
        </button>

        {isLoading || !assignment ? (
          <div className="flex min-h-40 items-center justify-center">
            <span className="text-xs font-semibold text-muted-foreground">Loading…</span>
          </div>
        ) : (
          <>
            <div className="space-y-2 pr-6">
              <div className="flex items-center gap-2">
                {assignment.task && (
                  <span className="rounded-xl bg-primary/10 px-2.5 py-0.5 text-xs font-bold text-primary">
                    {getTaskTypeMeta(assignment.task.type).label}
                  </span>
                )}
                <TaskStatusBadge status={mapAssignmentStatusToDisplay(assignment.status)} />
              </div>
              <h3 className="font-heading text-lg font-extrabold text-foreground">
                {assignment.task?.title ?? "Untitled task"}
              </h3>
            </div>

            <div className="flex items-center justify-between rounded-2xl border border-border/50 bg-muted/40 p-4">
              <div>
                <span className="block text-[10px] font-bold text-muted-foreground uppercase">
                  Started
                </span>
                <span className="text-xs font-bold text-foreground">
                  {formatDate(assignment.accepted_at)}
                </span>
              </div>
              <div className="text-right">
                <span className="block text-[10px] font-bold text-muted-foreground uppercase">
                  Payout Reward
                </span>
                <span className="font-heading text-lg font-extrabold text-emerald-500">
                  {assignment.task?.reward.formatted ?? "—"}
                </span>
              </div>
            </div>

            <div className="space-y-3 text-xs">
              {assignment.task?.instructions && (
                <div className="rounded-2xl border border-border/40 bg-muted/30 p-3">
                  <span className="mb-1 block font-bold text-foreground">Instructions:</span>
                  <p className="leading-relaxed text-muted-foreground">{assignment.task.instructions}</p>
                </div>
              )}

              {assignment.task?.target_url && (
                <a
                  href={assignment.task.target_url}
                  target="_blank"
                  rel="noreferrer"
                  className="inline-flex items-center gap-1.5 text-xs font-bold text-primary hover:underline"
                >
                  Open task link <ExternalLink className="size-3.5" />
                </a>
              )}

              {countdown && (
                <div className="flex items-center gap-1.5 rounded-xl bg-amber-500/10 px-2.5 py-1.5 text-xs font-medium text-amber-600 dark:text-amber-400">
                  <Clock className="size-3.5" />
                  <span>{countdown}</span>
                </div>
              )}

              {assignment.status === "SUBMITTED" && (
                <div className="rounded-2xl border border-sky-500/20 bg-sky-500/10 p-3 text-sky-700 dark:text-sky-300">
                  <span className="mb-1 block font-bold">Awaiting review</span>
                  <p className="leading-relaxed">
                    Your proof was submitted{" "}
                    {assignment.latest_submission?.submitted_at
                      ? `on ${formatDate(assignment.latest_submission.submitted_at)}`
                      : "recently"}
                    . You'll be notified once it's reviewed.
                  </p>
                </div>
              )}

              {assignment.status === "COMPLETED" && (
                <div className="rounded-2xl border border-emerald-500/20 bg-emerald-500/10 p-3 text-emerald-700 dark:text-emerald-300">
                  <span className="mb-1 block font-bold">Approved!</span>
                  <p className="leading-relaxed">
                    Your reward has been credited to your wallet.
                  </p>
                </div>
              )}

              {assignment.status === "REJECTED_FINAL" && (
                <div className="rounded-2xl border border-rose-500/20 bg-rose-500/10 p-3 text-rose-600 dark:text-rose-400">
                  <span className="mb-1 block font-bold">Rejection Reason:</span>
                  <p className="leading-relaxed">
                    {assignment.latest_submission?.rejection_note ??
                      assignment.latest_submission?.rejection_reason_code ??
                      "No reason provided."}
                  </p>
                </div>
              )}

              {(assignment.status === "EXPIRED" || assignment.status === "ABANDONED") && (
                <div className="rounded-2xl border border-border/40 bg-muted/30 p-3 text-muted-foreground">
                  This task is no longer active.
                </div>
              )}

              {assignment.status === "ACTIVE" && (
                <div className="space-y-3 rounded-2xl border border-border/40 bg-muted/20 p-3.5">
                  <span className="block text-xs font-bold text-foreground">Submit your proof</span>
                  {proofRequirements.map((req, index) => (
                    <div key={index} className="space-y-1">
                      <label className="text-[11px] font-semibold text-foreground">
                        {req.label ?? req.kind}
                        {req.hint && <span className="ml-1 font-normal text-muted-foreground">— {req.hint}</span>}
                      </label>
                      {req.kind === "SCREENSHOT" ? (
                        <label className="flex cursor-pointer items-center gap-2 rounded-xl border border-dashed border-border bg-card px-3 py-2 text-[11px] font-medium text-muted-foreground hover:border-primary/40">
                          <Upload className="size-3.5" />
                          {proofValues[index]?.file?.name ?? "Choose screenshot…"}
                          <input
                            type="file"
                            accept="image/*"
                            className="hidden"
                            onChange={(e) => {
                              const file = e.target.files?.[0] ?? null
                              setProofValues((prev) => ({ ...prev, [index]: { ...prev[index], file } }))
                            }}
                          />
                        </label>
                      ) : req.kind === "URL" ? (
                        <Input
                          placeholder="https://…"
                          value={proofValues[index]?.url_value ?? ""}
                          onChange={(e) =>
                            setProofValues((prev) => ({ ...prev, [index]: { ...prev[index], url_value: e.target.value } }))
                          }
                          className="h-9 rounded-xl border-0 bg-card text-xs"
                        />
                      ) : (
                        <Input
                          placeholder="Enter details…"
                          value={proofValues[index]?.text_value ?? ""}
                          onChange={(e) =>
                            setProofValues((prev) => ({ ...prev, [index]: { ...prev[index], text_value: e.target.value } }))
                          }
                          className="h-9 rounded-xl border-0 bg-card text-xs"
                        />
                      )}
                    </div>
                  ))}
                </div>
              )}
            </div>

            <div className="flex items-center justify-end gap-3 border-t border-border/40 pt-2">
              <Button variant="outline" onClick={onClose} className="rounded-2xl text-xs font-bold">
                Close
              </Button>
              {assignment.status === "ACTIVE" && (
                <>
                  <Button
                    variant={confirmingAbandon ? "destructive" : "ghost"}
                    onClick={handleAbandon}
                    disabled={isAbandoning}
                    className="rounded-2xl text-xs font-bold"
                  >
                    {confirmingAbandon ? "Confirm Abandon?" : "Abandon Task"}
                  </Button>
                  <Button
                    onClick={handleSubmitProof}
                    disabled={!canSubmit || isSubmitting}
                    className="gap-1.5 rounded-2xl text-xs font-bold shadow-md shadow-primary/20 disabled:opacity-50"
                  >
                    <CheckCircle2 className="size-4" />
                    {isSubmitting ? "Submitting…" : "Submit Proof Now"}
                  </Button>
                </>
              )}
            </div>
          </>
        )}
      </motion.div>
    </div>
  )
}

export function MyTasksPage() {
  const [activeTab, setActiveTab] = React.useState<"All" | DisplayTaskStatus>("All")
  const [searchQuery, setSearchQuery] = React.useState("")
  const [selectedPlatform, setSelectedPlatform] = React.useState(ALL_PLATFORMS)
  const [viewMode, setViewMode] = React.useState<"grid" | "table">("grid")
  const [selectedUuid, setSelectedUuid] = React.useState<string | null>(null)

  const [summary, setSummary] = React.useState<AssignmentsSummary | null>(null)
  const [assignments, setAssignments] = React.useState<Assignment[]>([])
  const [nextCursor, setNextCursor] = React.useState<string | null>(null)
  const [isLoading, setIsLoading] = React.useState(true)
  const [isLoadingMore, setIsLoadingMore] = React.useState(false)

  const refreshSummary = React.useCallback(() => {
    assignmentsApi.getAssignmentsSummary().then(setSummary).catch(() => {})
  }, [])

  // `isLoading` is set to true by the status-select handler (see below), not
  // here — this also runs as a background refresh after abandon/submit,
  // where flashing the whole list back to a loading state would be jarring.
  const refreshList = React.useCallback(() => {
    const status = activeTab === "All" ? undefined : STATUS_TAB_TO_BACKEND[activeTab]

    assignmentsApi
      .listAssignments({ status, limit: 20 })
      .then((page) => {
        setAssignments(page.data)
        setNextCursor(page.nextCursor)
      })
      .catch(() => toast.error("Couldn't load your tasks. Please refresh."))
      .finally(() => setIsLoading(false))
  }, [activeTab])

  React.useEffect(() => {
    refreshSummary()
  }, [refreshSummary])

  React.useEffect(() => {
    refreshList()
  }, [refreshList])

  const loadMore = () => {
    if (!nextCursor || isLoadingMore) return
    setIsLoadingMore(true)
    const status = activeTab === "All" ? undefined : STATUS_TAB_TO_BACKEND[activeTab]

    assignmentsApi
      .listAssignments({ status, cursor: nextCursor, limit: 20 })
      .then((page) => {
        setAssignments((prev) => [...prev, ...page.data])
        setNextCursor(page.nextCursor)
      })
      .catch(() => toast.error("Couldn't load more tasks."))
      .finally(() => setIsLoadingMore(false))
  }

  const handleModalChanged = () => {
    refreshSummary()
    refreshList()
  }

  const handleStatusTabChange = (value: "All" | DisplayTaskStatus) => {
    if (value !== activeTab) setIsLoading(true)
    setActiveTab(value)
  }

  // Platform and free-text search have no backend param on this endpoint —
  // applied client-side over the currently-loaded page(s).
  const filteredAssignments = assignments.filter((assignment) => {
    const meta = getTaskTypeMeta(assignment.task?.type ?? "")
    if (selectedPlatform !== ALL_PLATFORMS && meta.label !== selectedPlatform) return false
    if (searchQuery) {
      const haystack = `${assignment.task?.title ?? ""} ${meta.label} ${assignment.task?.category?.name ?? ""}`.toLowerCase()
      if (!haystack.includes(searchQuery.toLowerCase())) return false
    }
    return true
  })

  const handleOpenTaskDetails = (assignment: Assignment) => {
    setSelectedUuid(assignment.uuid)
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

          <Link to="/tasks">
            <Button className="w-full cursor-pointer gap-1.5 rounded-xl px-3 py-2 text-xs font-bold shadow-lg shadow-primary/20 sm:w-auto sm:rounded-2xl sm:px-4 sm:py-2.5 sm:text-sm">
              <Zap className="size-3 fill-primary-foreground sm:size-4" /> Explore Tasks
            </Button>
          </Link>
        </div>

        {/* Metric Cards Grid */}
        <div className="grid grid-cols-2 gap-2 sm:gap-3 lg:grid-cols-4">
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
                {summary?.total_earned.formatted ?? "—"}
              </span>
              <span className="mt-0.5 block text-[9px] text-muted-foreground sm:text-[10px]">
                Lifetime earnings
              </span>
            </div>
          </Card>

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
                {summary?.in_progress_count ?? "—"}
              </span>
              <span className="mt-0.5 block text-[9px] text-muted-foreground sm:text-[10px]">
                Active tasks to complete
              </span>
            </div>
          </Card>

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
                {summary?.pending_review_count ?? "—"}
              </span>
              <span className="mt-0.5 block text-[9px] text-muted-foreground sm:text-[10px]">
                Awaiting advertiser approval
              </span>
            </div>
          </Card>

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
                {summary ? `${summary.approval_rate}%` : "—"}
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
            <Select value={selectedPlatform} onValueChange={(val) => setSelectedPlatform(val || ALL_PLATFORMS)}>
              <SelectTrigger className="h-9 w-27.5 rounded-xl border-border/60 bg-muted/40 text-[10px] font-semibold sm:h-11 sm:w-37.5 sm:rounded-2xl sm:text-xs sm:font-semibold">
                <SelectValue placeholder="Platform" />
              </SelectTrigger>
              <SelectContent className="rounded-xl sm:rounded-2xl">
                <SelectItem value={ALL_PLATFORMS} className="text-[10px] font-medium sm:text-xs">
                  {ALL_PLATFORMS}
                </SelectItem>
                {PLATFORM_LABELS.map((plat) => (
                  <SelectItem key={plat} value={plat} className="text-[10px] font-medium sm:text-xs">
                    {plat}
                  </SelectItem>
                ))}
              </SelectContent>
            </Select>

            <Select value={activeTab} onValueChange={(val) => handleStatusTabChange(val as "All" | DisplayTaskStatus)}>
              <SelectTrigger className="h-9 w-27.5 rounded-xl border-border/60 bg-muted/40 text-[10px] font-semibold sm:h-11 sm:w-37.5 sm:rounded-2xl sm:text-xs sm:font-semibold">
                <SelectValue placeholder="Status" />
              </SelectTrigger>
              <SelectContent className="rounded-xl sm:rounded-2xl">
                {STATUS_TABS.map((tab) => (
                  <SelectItem key={tab} value={tab} className="text-[10px] font-medium sm:text-xs">
                    {tab}
                  </SelectItem>
                ))}
              </SelectContent>
            </Select>

            <div className="hidden shrink-0 items-center rounded-xl border border-border/50 bg-muted/50 p-1 sm:rounded-2xl sm:flex">
              <button
                onClick={() => setViewMode("grid")}
                className={cn(
                  "flex cursor-pointer items-center gap-1.5 rounded-lg p-1.5 text-[10px] font-bold transition-all sm:rounded-xl sm:p-2 sm:text-xs",
                  viewMode === "grid" ? "bg-background text-foreground shadow-sm" : "text-muted-foreground hover:text-foreground"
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
                  viewMode === "table" ? "bg-background text-foreground shadow-sm" : "text-muted-foreground hover:text-foreground"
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

      {/* 3. Task Content */}
      {isLoading ? (
        <div className="flex items-center justify-center rounded-3xl border border-dashed border-border/80 bg-card/40 px-4 py-16 text-center">
          <span className="text-xs font-semibold text-muted-foreground">Loading your tasks…</span>
        </div>
      ) : (
        <AnimatePresence mode="wait">
          {filteredAssignments.length === 0 ? (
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
                <h3 className="font-heading text-lg font-bold text-foreground">No tasks found</h3>
                <p className="text-xs text-muted-foreground sm:text-sm">
                  {searchQuery || selectedPlatform !== ALL_PLATFORMS
                    ? "No tasks match your current filter or search query. Try resetting filters."
                    : `You currently have no tasks marked as "${activeTab}".`}
                </p>
              </div>
              <div className="flex items-center gap-3 pt-2">
                {(searchQuery || selectedPlatform !== ALL_PLATFORMS || activeTab !== "All") && (
                  <Button
                    variant="outline"
                    onClick={() => {
                      setSearchQuery("")
                      setSelectedPlatform(ALL_PLATFORMS)
                      handleStatusTabChange("All")
                    }}
                    className="gap-1.5 rounded-2xl text-xs font-bold"
                  >
                    <RefreshCw className="size-3.5" /> Reset Filters
                  </Button>
                )}
                <Link to="/tasks">
                  <Button className="rounded-2xl text-xs font-bold shadow-md shadow-primary/20">Find New Tasks</Button>
                </Link>
              </div>
            </motion.div>
          ) : viewMode === "grid" ? (
            <motion.div
              key="grid-view"
              variants={containerVariants}
              initial="hidden"
              animate="show"
              className="grid grid-cols-1 gap-4 md:grid-cols-2 lg:grid-cols-3"
            >
              {filteredAssignments.map((assignment) => {
                const meta = getTaskTypeMeta(assignment.task?.type ?? "")
                const displayStatus = mapAssignmentStatusToDisplay(assignment.status)
                return (
                  <motion.div key={assignment.uuid} variants={itemVariants}>
                    <Card className="group flex h-full flex-col justify-between rounded-3xl border-border/50 bg-card p-4 transition-all duration-300 hover:border-primary/40 hover:shadow-lg sm:p-5">
                      <div className="space-y-3">
                        <div className="flex items-center justify-between gap-2">
                          <span className="inline-flex items-center gap-1.5 rounded-xl border border-border/40 bg-muted/60 px-2.5 py-1 text-[11px] font-bold text-muted-foreground">
                            {meta.label}
                          </span>
                          <TaskStatusBadge status={displayStatus} />
                        </div>

                        <div>
                          {assignment.task?.category && (
                            <span className="text-[10px] font-bold tracking-wider text-primary uppercase">
                              {assignment.task.category.name}
                            </span>
                          )}
                          <h3 className="mt-0.5 line-clamp-2 font-heading text-base font-extrabold text-foreground transition-colors group-hover:text-primary">
                            {assignment.task?.title ?? "Untitled task"}
                          </h3>
                        </div>

                        {assignment.status === "ACTIVE" && assignment.expires_at && (
                          <div className="flex w-fit items-center gap-1.5 rounded-xl bg-amber-500/10 px-2.5 py-1 text-xs font-medium text-amber-600 dark:text-amber-400">
                            <Clock className="size-3.5" />
                            <span>Expires {formatDate(assignment.expires_at)}</span>
                          </div>
                        )}

                        {assignment.status === "REJECTED_FINAL" && assignment.latest_submission?.rejection_note && (
                          <div className="flex items-start gap-1.5 rounded-xl bg-rose-500/10 p-2.5 text-xs font-medium text-rose-500">
                            <AlertCircle className="mt-0.5 size-3.5 shrink-0" />
                            <span className="line-clamp-2">{assignment.latest_submission.rejection_note}</span>
                          </div>
                        )}
                      </div>

                      <div className="mt-5 flex items-center justify-between gap-2 border-t border-border/40 pt-3.5">
                        <div>
                          <span className="block text-[10px] font-semibold text-muted-foreground uppercase">
                            Payout
                          </span>
                          <span className="font-heading text-lg font-extrabold text-emerald-500">
                            {assignment.task?.reward.formatted ?? "—"}
                          </span>
                        </div>

                        <Button
                          onClick={() => handleOpenTaskDetails(assignment)}
                          size="sm"
                          variant={assignment.status === "ACTIVE" ? "default" : "secondary"}
                          className="cursor-pointer gap-1 rounded-2xl text-xs font-bold shadow-sm"
                        >
                          <span>
                            {assignment.status === "ACTIVE"
                              ? "Submit Proof"
                              : assignment.status === "REJECTED_FINAL"
                                ? "View Reason"
                                : "Details"}
                          </span>
                          <ArrowUpRight className="size-3.5" />
                        </Button>
                      </div>
                    </Card>
                  </motion.div>
                )
              })}
            </motion.div>
          ) : (
            <motion.div key="table-view" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}>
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
                        <TableHead className="text-right font-bold">Action</TableHead>
                      </TableRow>
                    </TableHeader>
                    <TableBody>
                      {filteredAssignments.map((assignment) => {
                        const meta = getTaskTypeMeta(assignment.task?.type ?? "")
                        return (
                          <TableRow key={assignment.uuid} className="border-border/40 transition-colors hover:bg-muted/30">
                            <TableCell className="max-w-60 truncate font-bold text-foreground">
                              {assignment.task?.title ?? "Untitled task"}
                            </TableCell>
                            <TableCell>
                              <span className="rounded-xl border border-border/40 bg-muted px-2.5 py-1 text-xs font-semibold text-muted-foreground">
                                {meta.label}
                              </span>
                            </TableCell>
                            <TableCell className="text-xs font-medium text-muted-foreground">
                              {assignment.task?.category?.name ?? "—"}
                            </TableCell>
                            <TableCell className="font-heading font-extrabold text-emerald-500">
                              {assignment.task?.reward.formatted ?? "—"}
                            </TableCell>
                            <TableCell>
                              <TaskStatusBadge status={mapAssignmentStatusToDisplay(assignment.status)} />
                            </TableCell>
                            <TableCell className="text-xs text-muted-foreground">
                              {formatDate(assignment.accepted_at)}
                            </TableCell>
                            <TableCell className="text-right">
                              <Button
                                onClick={() => handleOpenTaskDetails(assignment)}
                                size="sm"
                                variant="ghost"
                                className="cursor-pointer gap-1 rounded-xl text-xs font-bold hover:bg-primary/10 hover:text-primary"
                              >
                                <span>Details</span>
                                <ExternalLink className="size-3.5" />
                              </Button>
                            </TableCell>
                          </TableRow>
                        )
                      })}
                    </TableBody>
                  </Table>
                </div>
              </Card>
            </motion.div>
          )}
        </AnimatePresence>
      )}

      {nextCursor && !isLoading && filteredAssignments.length > 0 && (
        <div className="flex justify-center pt-2">
          <Button onClick={loadMore} disabled={isLoadingMore} variant="outline" className="gap-1.5 rounded-2xl text-xs font-bold">
            {isLoadingMore ? "Loading…" : "Load more"}
          </Button>
        </div>
      )}

      <AnimatePresence>
        {selectedUuid && (
          <TaskDetailModal
            uuid={selectedUuid}
            onClose={() => setSelectedUuid(null)}
            onChanged={handleModalChanged}
          />
        )}
      </AnimatePresence>
    </div>
  )
}
