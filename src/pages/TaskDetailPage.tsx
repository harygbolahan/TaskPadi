import * as React from "react"
import { Link, useParams, useNavigate } from "react-router-dom"
import { ArrowLeft, ExternalLink, Globe, CheckCircle2, AlertCircle, Sparkles } from "lucide-react"
import { motion, AnimatePresence, type Variants } from "framer-motion"

import { Badge } from "@/components/ui/Badge"
import { Button } from "@/components/ui/Button"
import { Card } from "@/components/ui/Card"
import { tasksApi, type TaskListing } from "@/lib/api/tasks"
import { getEffectiveInstructions, getTaskTypeMeta } from "@/lib/taskTypeMeta"
import { ApiError } from "@/lib/apiClient"
import { useAuth } from "@/context/AuthContext"

const containerVariants: Variants = {
  hidden: { opacity: 0 },
  show: {
    opacity: 1,
    transition: {
      staggerChildren: 0.08,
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

export function TaskDetailPage() {
  const { taskId } = useParams<{ taskId: string }>()
  const navigate = useNavigate()
  const { profile } = useAuth()

  const [task, setTask] = React.useState<TaskListing | null>(null)
  const [isLoading, setIsLoading] = React.useState(true)
  const [notFound, setNotFound] = React.useState(false)

  const [isAccepting, setIsAccepting] = React.useState(false)
  const [accepted, setAccepted] = React.useState(false)
  const [alreadyAttempted, setAlreadyAttempted] = React.useState(false)
  const [acceptError, setAcceptError] = React.useState<string | null>(null)

  React.useEffect(() => {
    if (!taskId) return
    let cancelled = false

    tasksApi
      .getTask(taskId)
      .then((data) => {
        if (!cancelled) {
          setTask(data)
          setNotFound(false)
        }
      })
      .catch(() => {
        if (!cancelled) setNotFound(true)
      })
      .finally(() => {
        if (!cancelled) setIsLoading(false)
      })

    return () => {
      cancelled = true
    }
  }, [taskId])

  const handleAccept = async () => {
    if (!task) return

    if (profile?.onboarding_required && !profile.onboarded) {
      navigate(`/onboarding?redirect=${encodeURIComponent(`/tasks/${task.uuid}`)}`)
      return
    }

    setIsAccepting(true)
    setAcceptError(null)

    try {
      await tasksApi.acceptTask(task.uuid)
      setAccepted(true)
    } catch (error) {
      if (error instanceof ApiError && error.code === "TASK_ALREADY_ATTEMPTED") {
        setAlreadyAttempted(true)
      } else if (error instanceof ApiError && error.code === "WORKER_NOT_ELIGIBLE" && error.message.includes("onboarding")) {
        navigate(`/onboarding?redirect=${encodeURIComponent(`/tasks/${task.uuid}`)}`)
      } else if (error instanceof ApiError) {
        setAcceptError(error.message)
      } else {
        setAcceptError("Something went wrong. Please try again.")
      }
    } finally {
      setIsAccepting(false)
    }
  }

  if (isLoading) {
    return (
      <div className="mx-auto flex min-h-[60vh] max-w-md flex-col items-center justify-center p-6 text-center">
        <span className="text-xs font-semibold text-muted-foreground">Loading task…</span>
      </div>
    )
  }

  if (notFound || !task) {
    return (
      <div className="mx-auto flex min-h-[60vh] max-w-md flex-col items-center justify-center p-6 text-center">
        <div className="mb-4 flex size-14 items-center justify-center rounded-2xl bg-muted/50 text-muted-foreground">
          <AlertCircle className="size-7" />
        </div>
        <h1 className="font-heading text-xl font-extrabold text-foreground">
          Task Not Found
        </h1>
        <p className="mt-1 text-xs leading-relaxed text-muted-foreground">
          This task may have expired, reached its capacity, or been removed by
          the advertiser.
        </p>
        <Link to="/tasks" className="mt-5 w-full">
          <Button className="w-full rounded-xl bg-primary font-bold text-primary-foreground">
            Back to Marketplace
          </Button>
        </Link>
      </div>
    )
  }

  const meta = getTaskTypeMeta(task.type)
  const IconComp = meta.icon

  return (
    <motion.div
      variants={containerVariants}
      initial="hidden"
      animate="show"
      className="mx-auto flex w-full max-w-4xl flex-col gap-6 p-4 sm:p-6"
    >
      {/* Top Navigation */}
      <motion.div variants={itemVariants}>
        <button
          onClick={() => navigate("/tasks")}
          className="inline-flex cursor-pointer items-center gap-1.5 text-xs font-bold text-muted-foreground transition-colors hover:text-foreground"
        >
          <ArrowLeft className="size-4" />
          Back to Marketplace
        </button>
      </motion.div>

      {/* 1. Task Hero Header Card */}
      <motion.div
        variants={itemVariants}
        className="group relative overflow-hidden rounded-3xl border-0 bg-card p-6 shadow-[0_4px_20px_-4px_rgba(0,0,0,0.05)] transition-all duration-300 before:absolute before:top-0 before:right-0 before:left-0 before:h-0.75 before:bg-linear-to-r before:from-primary before:via-emerald-400 before:to-teal-400"
      >
        <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-start">
          <div className="flex items-start gap-3.5">
            <span className="flex size-12 shrink-0 items-center justify-center rounded-2xl border border-primary/20 bg-primary/10 text-primary shadow-2xs">
              <IconComp className="size-6" />
            </span>
            <div className="flex flex-col gap-1">
              <div className="flex flex-wrap items-center gap-2">
                <Badge
                  variant="secondary"
                  className="rounded-full border-0 bg-primary/10 px-2.5 py-0.5 text-[10px] font-bold text-primary"
                >
                  {meta.label}
                </Badge>
                {task.category && (
                  <Badge
                    variant="outline"
                    className="rounded-full border-border/60 px-2.5 py-0.5 text-[10px] font-semibold"
                  >
                    {task.category.name}
                  </Badge>
                )}
                <span className="flex items-center gap-1 text-xs font-semibold text-muted-foreground">
                  <Sparkles className="size-3.5" /> {task.slots_remaining} spots left
                </span>
              </div>
              <h1 className="mt-1 font-heading text-xl font-extrabold tracking-tight text-foreground sm:text-2xl">
                {task.title}
              </h1>
              <p className="text-xs leading-relaxed whitespace-pre-line text-muted-foreground sm:text-sm">
                {getEffectiveInstructions(task)}
              </p>
            </div>
          </div>

          {/* Reward Badge */}
          <div className="flex shrink-0 items-center justify-between gap-1 rounded-2xl border border-emerald-500/20 bg-emerald-500/10 p-3.5 sm:flex-col sm:items-end sm:justify-start">
            <span className="text-[10px] font-bold tracking-wider text-emerald-600 uppercase dark:text-emerald-400">
              Reward Payout
            </span>
            <span className="font-heading text-xl font-extrabold text-emerald-600 sm:text-2xl dark:text-emerald-400">
              {task.reward.formatted}
            </span>
          </div>
        </div>

        {task.target_url && (
          <div className="mt-6 border-t border-muted/30 pt-4">
            <a
              href={task.target_url}
              target="_blank"
              rel="noreferrer"
              className="inline-flex cursor-pointer items-center gap-1.5 rounded-xl bg-primary/10 px-3 py-1.5 text-xs font-bold text-primary transition-all hover:bg-primary/20"
            >
              <Globe className="size-3.5" />
              <span>Open Task Link</span>
              <ExternalLink className="size-3.5" />
            </a>
          </div>
        )}
      </motion.div>

      {/* 2. Claim Section */}
      <motion.div variants={itemVariants}>
        <Card className="relative overflow-hidden rounded-3xl border-0 p-6 shadow-[0_4px_20px_-4px_rgba(0,0,0,0.05)] transition-all duration-300 before:absolute before:top-0 before:right-0 before:left-0 before:h-[2.5px] before:rounded-t-3xl before:bg-linear-to-r before:from-primary/50 before:via-emerald-400/30 before:to-transparent">
          <AnimatePresence mode="wait">
            {accepted ? (
              <motion.div
                key="accepted"
                initial={{ opacity: 0, scale: 0.9 }}
                animate={{ opacity: 1, scale: 1 }}
                className="flex flex-col items-center justify-center rounded-2xl border border-emerald-500/20 bg-emerald-500/10 p-8 text-center"
              >
                <div className="mb-3 flex size-12 items-center justify-center rounded-full bg-emerald-500 text-primary-foreground shadow-md shadow-emerald-500/20">
                  <CheckCircle2 className="size-6" />
                </div>
                <h3 className="font-heading text-lg font-extrabold text-foreground">
                  Task Claimed!
                </h3>
                <p className="mt-1 max-w-md text-xs leading-relaxed text-muted-foreground">
                  <strong className="text-foreground">{task.title}</strong> is
                  now in your My Tasks list. Complete it and submit your proof
                  before it expires.
                </p>
                <div className="mt-6 flex flex-wrap justify-center gap-3">
                  <Link to="/my-tasks">
                    <Button size="sm" className="rounded-xl bg-primary font-bold text-primary-foreground">
                      Go to My Tasks
                    </Button>
                  </Link>
                  <Link to="/tasks">
                    <Button size="sm" variant="outline" className="rounded-xl font-bold">
                      Browse More Tasks
                    </Button>
                  </Link>
                </div>
              </motion.div>
            ) : alreadyAttempted ? (
              <motion.div
                key="already-attempted"
                initial={{ opacity: 0, scale: 0.9 }}
                animate={{ opacity: 1, scale: 1 }}
                className="flex flex-col items-center justify-center rounded-2xl border border-amber-500/20 bg-amber-500/10 p-8 text-center"
              >
                <AlertCircle className="mb-3 size-8 text-amber-500" />
                <h3 className="font-heading text-lg font-extrabold text-foreground">
                  You've already claimed this task
                </h3>
                <p className="mt-1 max-w-md text-xs leading-relaxed text-muted-foreground">
                  Check My Tasks to see its status and finish any next steps.
                </p>
                <Link to="/my-tasks" className="mt-6">
                  <Button size="sm" className="rounded-xl bg-primary font-bold text-primary-foreground">
                    Go to My Tasks
                  </Button>
                </Link>
              </motion.div>
            ) : (
              <motion.div key="claim" initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="flex flex-col gap-4">
                <div>
                  <h2 className="font-heading text-base font-extrabold text-foreground">
                    Ready to start?
                  </h2>
                  <p className="text-xs text-muted-foreground">
                    Claiming this task reserves your spot and starts your completion window.
                  </p>
                </div>

                {acceptError && (
                  <div className="rounded-xl border border-rose-500/20 bg-rose-500/10 p-3 text-xs font-medium text-rose-600 dark:text-rose-400">
                    {acceptError}
                  </div>
                )}

                <Button
                  onClick={handleAccept}
                  disabled={isAccepting || task.slots_remaining === 0}
                  className="h-11 w-full rounded-2xl bg-primary font-bold text-primary-foreground shadow-md shadow-primary/20 transition-all hover:-translate-y-0.5 hover:shadow-lg active:scale-95 disabled:opacity-50 sm:w-auto sm:min-w-55"
                >
                  {isAccepting ? (
                    <span className="flex items-center gap-2">
                      <span className="size-4 animate-spin rounded-full border-2 border-white border-t-transparent" />
                      Claiming Task...
                    </span>
                  ) : task.slots_remaining === 0 ? (
                    <span>No spots remaining</span>
                  ) : (
                    <span>Claim This Task</span>
                  )}
                </Button>
              </motion.div>
            )}
          </AnimatePresence>
        </Card>
      </motion.div>
    </motion.div>
  )
}
