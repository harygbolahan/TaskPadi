import * as React from "react"
import { Link, useNavigate } from "react-router-dom"
import { Dialog as DialogPrimitive } from "@base-ui/react/dialog"
import {
  AlertCircle,
  AlertTriangle,
  ArrowUpRight,
  CheckCircle2,
  Clock,
  ExternalLink,
  Sparkles,
  XIcon,
} from "lucide-react"
import { AnimatePresence, motion } from "framer-motion"
import { toast } from "@/lib/ToastManager"

import { Dialog, DialogBackdrop, DialogClose, DialogPortal, DialogTitle } from "@/components/ui/Dialog"
import { Button } from "@/components/ui/Button"
import { ProofRequirementFields } from "@/components/proof/ProofRequirementFields"
import { tasksApi, type TaskListing } from "@/lib/api/tasks"
import { assignmentsApi, type Assignment } from "@/lib/api/assignments"
import { ApiError } from "@/lib/apiClient"
import { getEffectiveInstructions, getTaskTypeMeta } from "@/lib/taskTypeMeta"
import { useAuth } from "@/context/AuthContext"
import { useCountdown } from "@/hooks/useCountdown"
import { useProofSubmission } from "@/hooks/useProofSubmission"
import { cn } from "@/lib/utils"

interface TaskDrawerProps {
  taskUuid: string | null
  onClose: () => void
  /** Called after a claim, cancel, or successful submission so the marketplace list can refresh slot counts. */
  onChanged?: () => void
}

type ClaimOutcome = "already-attempted" | null

function describeAcceptError(error: unknown): { message: string; outcome: ClaimOutcome } {
  if (error instanceof ApiError) {
    if (error.code === "TASK_ALREADY_ATTEMPTED") {
      return { message: error.message, outcome: "already-attempted" }
    }
    if (error.code === "RATE_LIMITED") {
      return { message: "You're claiming tasks a little too quickly. Please wait a moment and try again.", outcome: null }
    }
    if (error.code === "ASSIGNMENT_LIMIT_REACHED") {
      return { message: "You have too many active tasks already. Finish or cancel one before claiming another.", outcome: null }
    }
    return { message: error.message, outcome: null }
  }
  return { message: "Something went wrong. Please try again.", outcome: null }
}

const popupClassName = cn(
  "fixed inset-x-0 bottom-0 z-50 flex max-h-[92vh] w-full flex-col overflow-hidden rounded-t-3xl border-t border-border bg-popover text-popover-foreground shadow-xl outline-none transition-all duration-200",
  "data-starting-style:translate-y-full data-ending-style:translate-y-full",
  "sm:inset-x-auto sm:top-1/2 sm:left-1/2 sm:bottom-auto sm:w-full sm:max-w-lg sm:max-h-[85vh] sm:-translate-x-1/2 sm:-translate-y-1/2 sm:rounded-3xl sm:border",
  "sm:data-starting-style:translate-x-[-50%] sm:data-starting-style:translate-y-[-45%] sm:data-starting-style:scale-95 sm:data-starting-style:opacity-0",
  "sm:data-ending-style:translate-x-[-50%] sm:data-ending-style:translate-y-[-45%] sm:data-ending-style:scale-95 sm:data-ending-style:opacity-0"
)

/**
 * Shell only — stays mounted so open/close transitions animate. Its content
 * is keyed by taskUuid (in TaskDrawer below) so switching tasks resets all
 * state via remount instead of an explicit reset-then-fetch effect.
 */
export function TaskDrawer({ taskUuid, onClose, onChanged }: TaskDrawerProps) {
  return (
    <Dialog
      open={taskUuid !== null}
      onOpenChange={(next) => {
        if (!next) onClose()
      }}
    >
      <DialogPortal>
        <DialogBackdrop />
        <DialogPrimitive.Popup data-slot="task-drawer-content" className={popupClassName}>
          {taskUuid && (
            <TaskDrawerContent key={taskUuid} taskUuid={taskUuid} onClose={onClose} onChanged={onChanged} />
          )}
        </DialogPrimitive.Popup>
      </DialogPortal>
    </Dialog>
  )
}

function TaskDrawerContent({
  taskUuid,
  onClose,
  onChanged,
}: {
  taskUuid: string
  onClose: () => void
  onChanged?: () => void
}) {
  const { profile } = useAuth()
  const navigate = useNavigate()

  const [task, setTask] = React.useState<TaskListing | null>(null)
  const [isLoading, setIsLoading] = React.useState(true)
  const [loadError, setLoadError] = React.useState(false)

  const [assignment, setAssignment] = React.useState<Assignment | null>(null)
  const [isAccepting, setIsAccepting] = React.useState(false)
  const [acceptError, setAcceptError] = React.useState<string | null>(null)
  const [claimOutcome, setClaimOutcome] = React.useState<ClaimOutcome>(null)

  const [isAbandoning, setIsAbandoning] = React.useState(false)
  const [confirmingAbandon, setConfirmingAbandon] = React.useState(false)
  const [cancelled, setCancelled] = React.useState(false)
  const [submitted, setSubmitted] = React.useState(false)

  const countdown = useCountdown(assignment?.status === "ACTIVE" ? assignment.expires_at : null)
  const proof = useProofSubmission(assignment)

  React.useEffect(() => {
    let cancelledEffect = false
    tasksApi
      .getTask(taskUuid)
      .then((data) => {
        if (!cancelledEffect) setTask(data)
      })
      .catch(() => {
        if (!cancelledEffect) setLoadError(true)
      })
      .finally(() => {
        if (!cancelledEffect) setIsLoading(false)
      })

    return () => {
      cancelledEffect = true
    }
  }, [taskUuid])

  const handleClaim = async () => {
    if (!task) return

    if (profile?.onboarding_required && !profile.onboarded) {
      onClose()
      navigate(`/onboarding?redirect=${encodeURIComponent("/tasks")}`)
      return
    }

    setIsAccepting(true)
    setAcceptError(null)

    try {
      const created = await tasksApi.acceptTask(task.uuid)
      setAssignment(created)
      onChanged?.()
    } catch (error) {
      if (error instanceof ApiError && error.code === "WORKER_NOT_ELIGIBLE" && error.message.includes("onboarding")) {
        onClose()
        navigate(`/onboarding?redirect=${encodeURIComponent("/tasks")}`)
        return
      }
      const { message, outcome } = describeAcceptError(error)
      if (outcome === "already-attempted") {
        setClaimOutcome(outcome)
      } else {
        setAcceptError(message)
      }
    } finally {
      setIsAccepting(false)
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
      setCancelled(true)
      onChanged?.()
    } catch {
      toast.error("Couldn't cancel this task. Please try again.")
    } finally {
      setIsAbandoning(false)
    }
  }

  const handleSubmitProof = async () => {
    try {
      await proof.submitProof()
      setSubmitted(true)
      onChanged?.()
    } catch {
      toast.error("Couldn't submit proof. Please try again.")
    }
  }

  const meta = task ? getTaskTypeMeta(task.type) : null
  const IconComp = meta?.icon

  return (
    <>
      <div className="flex shrink-0 items-center justify-between border-b border-border/50 px-5 py-4">
        <DialogTitle className="truncate pr-4 text-sm">
          {task?.title ?? "Task"}
        </DialogTitle>
        <DialogClose className="shrink-0 rounded-md p-1 text-muted-foreground opacity-70 outline-none transition-opacity hover:bg-muted hover:opacity-100">
          <XIcon className="size-4" />
          <span className="sr-only">Close</span>
        </DialogClose>
      </div>

      <div className="min-h-0 flex-1 overflow-y-auto p-5">
        <AnimatePresence mode="wait">
          {isLoading ? (
            <motion.div key="loading" initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="flex items-center justify-center py-16">
              <span className="text-xs font-semibold text-muted-foreground">Loading task…</span>
            </motion.div>
          ) : loadError || !task ? (
            <motion.div key="not-found" initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="flex flex-col items-center py-10 text-center">
              <AlertCircle className="mb-3 size-8 text-muted-foreground" />
              <p className="text-xs text-muted-foreground">This task is no longer available.</p>
            </motion.div>
          ) : cancelled ? (
            <motion.div
              key="cancelled"
              initial={{ opacity: 0, scale: 0.95 }}
              animate={{ opacity: 1, scale: 1 }}
              className="flex flex-col items-center justify-center rounded-2xl border border-border/60 bg-muted/30 p-8 text-center"
            >
              <AlertCircle className="mb-3 size-8 text-muted-foreground" />
              <h3 className="font-heading text-base font-extrabold text-foreground">Task cancelled</h3>
              <p className="mt-1 text-xs leading-relaxed text-muted-foreground">
                Your spot has been released back to the pool.
              </p>
              <Button size="sm" className="mt-5 rounded-xl bg-primary font-bold text-primary-foreground" onClick={onClose}>
                Done
              </Button>
            </motion.div>
          ) : submitted ? (
            <motion.div
              key="submitted"
              initial={{ opacity: 0, scale: 0.95 }}
              animate={{ opacity: 1, scale: 1 }}
              className="flex flex-col items-center justify-center rounded-2xl border border-emerald-500/20 bg-emerald-500/10 p-8 text-center"
            >
              <div className="mb-3 flex size-12 items-center justify-center rounded-full bg-emerald-500 text-primary-foreground shadow-md shadow-emerald-500/20">
                <CheckCircle2 className="size-6" />
              </div>
              <h3 className="font-heading text-base font-extrabold text-foreground">Proof submitted!</h3>
              <p className="mt-1 max-w-xs text-xs leading-relaxed text-muted-foreground">
                We'll review it and credit your reward once approved.
              </p>
              <div className="mt-5 flex flex-wrap justify-center gap-3">
                <Link to="/my-tasks">
                  <Button size="sm" className="rounded-xl bg-primary font-bold text-primary-foreground">
                    Go to My Tasks
                  </Button>
                </Link>
                <Button size="sm" variant="outline" className="rounded-xl font-bold" onClick={onClose}>
                  Close
                </Button>
              </div>
            </motion.div>
          ) : claimOutcome === "already-attempted" ? (
            <motion.div
              key="already-attempted"
              initial={{ opacity: 0, scale: 0.95 }}
              animate={{ opacity: 1, scale: 1 }}
              className="flex flex-col items-center justify-center rounded-2xl border border-amber-500/20 bg-amber-500/10 p-8 text-center"
            >
              <AlertCircle className="mb-3 size-8 text-amber-500" />
              <h3 className="font-heading text-base font-extrabold text-foreground">
                You've already claimed this task
              </h3>
              <p className="mt-1 max-w-xs text-xs leading-relaxed text-muted-foreground">
                Check My Tasks to see its status and finish any next steps.
              </p>
              <Link to="/my-tasks" className="mt-5">
                <Button size="sm" className="rounded-xl bg-primary font-bold text-primary-foreground">
                  Go to My Tasks
                </Button>
              </Link>
            </motion.div>
          ) : assignment ? (
            <motion.div key="active" initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="flex flex-col gap-4">
              <div className="space-y-2 rounded-2xl border border-border/50 bg-muted/30 p-4">
                <span className="text-xs font-bold text-foreground">Task Instructions</span>
                <p className="text-xs leading-relaxed whitespace-pre-line text-muted-foreground">
                  {getEffectiveInstructions(task)}
                </p>
              </div>

              {task.target_url && (
                <a
                  href={task.target_url}
                  target="_blank"
                  rel="noreferrer"
                  className="group relative flex items-center justify-between overflow-hidden rounded-2xl border border-emerald-500/40 bg-linear-to-r from-emerald-600 via-emerald-500 to-teal-500 p-4 text-white shadow-md shadow-emerald-500/25 transition-transform hover:scale-[1.01]"
                >
                  <div className="flex items-center gap-3">
                    <div className="flex size-10 shrink-0 items-center justify-center rounded-xl bg-white/20 backdrop-blur-md">
                      <ExternalLink className="size-5 text-white" />
                    </div>
                    <span className="font-heading text-sm font-extrabold text-white">Open Task Link</span>
                  </div>
                  <ArrowUpRight className="size-4 shrink-0 text-white" />
                </a>
              )}

              {countdown && (
                <div className="flex w-fit items-center gap-1.5 self-start rounded-xl bg-amber-500/10 px-3 py-1.5 text-xs font-semibold text-amber-600 dark:text-amber-400">
                  <Clock className="size-3.5 animate-pulse" />
                  <span>{countdown}</span>
                </div>
              )}

              <div className="border-t border-border/40 pt-4">
                <h3 className="mb-3 text-xs font-bold text-foreground">Submit your proof</h3>
                <ProofRequirementFields
                  requirements={proof.proofRequirements}
                  values={proof.proofValues}
                  onChange={proof.setProofValue}
                />
              </div>

              <div className="mt-1 flex flex-col gap-2 border-t border-border/40 pt-4 sm:flex-row sm:items-center sm:justify-between">
                <Button
                  variant={confirmingAbandon ? "destructive" : "ghost"}
                  onClick={handleAbandon}
                  disabled={isAbandoning}
                  className="rounded-xl text-xs font-bold"
                >
                  {confirmingAbandon ? "Confirm Cancel?" : "Cancel Task"}
                </Button>
                <Button
                  onClick={handleSubmitProof}
                  disabled={!proof.canSubmit || proof.isSubmitting}
                  className="h-10 gap-2 rounded-xl text-xs font-extrabold shadow-md shadow-primary/20 disabled:opacity-50"
                >
                  <CheckCircle2 className="size-4" />
                  {proof.isSubmitting ? "Submitting…" : "Submit Proof"}
                </Button>
              </div>
            </motion.div>
          ) : (
            <motion.div key="preview" initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="flex flex-col gap-4">
              <div className="flex items-center gap-3">
                {IconComp && meta && (
                  <span className={cn("flex size-10 shrink-0 items-center justify-center rounded-xl border", meta.tagStyle)}>
                    <IconComp className="size-5" />
                  </span>
                )}
                <div className="flex flex-col">
                  <span className="flex items-center gap-1 text-[11px] font-semibold text-muted-foreground">
                    <Sparkles className="size-3 text-amber-500" /> {task.slots_remaining} spots left
                  </span>
                  <span className="font-heading text-lg font-extrabold text-primary">
                    {task.reward.formatted}
                  </span>
                </div>
              </div>

              <p className="text-xs leading-relaxed whitespace-pre-line text-muted-foreground">
                {getEffectiveInstructions(task)}
              </p>

              <div className="flex items-start gap-2.5 rounded-2xl border border-amber-500/20 bg-amber-500/10 p-3.5 text-amber-800 dark:text-amber-200">
                <AlertTriangle className="mt-0.5 size-4 shrink-0 text-amber-500" />
                <p className="text-[11px] leading-relaxed">
                  Only continue if you have an active {meta?.label ?? "platform"} account and the task link works for
                  you. Attempting a task without an account, or submitting proof for an invalid link, can get your
                  account permanently banned and your earnings withheld.
                </p>
              </div>

              {acceptError && (
                <div className="rounded-xl border border-rose-500/20 bg-rose-500/10 p-3 text-xs font-medium text-rose-600 dark:text-rose-400">
                  {acceptError}
                </div>
              )}

              <Button
                onClick={handleClaim}
                disabled={isAccepting || task.slots_remaining === 0}
                className="h-11 w-full rounded-2xl bg-primary font-bold text-primary-foreground shadow-md shadow-primary/20 transition-all hover:-translate-y-0.5 hover:shadow-lg active:scale-95 disabled:opacity-50"
              >
                {isAccepting ? (
                  <span className="flex items-center gap-2">
                    <span className="size-4 animate-spin rounded-full border-2 border-white border-t-transparent" />
                    Claiming Task…
                  </span>
                ) : task.slots_remaining === 0 ? (
                  <span>No spots remaining</span>
                ) : (
                  <span>Claim &amp; Start</span>
                )}
              </Button>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </>
  )
}
