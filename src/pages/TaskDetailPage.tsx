import * as React from "react"
import { Link, useParams, useNavigate } from "react-router-dom"
import {
  ArrowLeft,
  ExternalLink,
  Flag,
  Upload,
  Clock,
  Globe,
  CheckCircle2,
  ShieldCheck,
  Sparkles,
  X,
  AlertCircle,
  Check,
  Timer,
  ThumbsUp,
} from "lucide-react"
import { motion, AnimatePresence, type Variants } from "framer-motion"

import { Badge } from "@/components/ui/Badge"
import { Button } from "@/components/ui/Button"
import { Card } from "@/components/ui/Card"
import { Textarea } from "@/components/ui/Textarea"
import { Input } from "@/components/ui/Input"
import { TASKS } from "@/data/Tasks"
import { formatCurrency } from "@/lib/currency"
import { cn } from "@/lib/utils"

function InstagramIcon({ className }: { className?: string }) {
  return (
    <svg
      xmlns="http://www.w3.org/2000/svg"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
      className={className}
    >
      <rect width="20" height="20" x="2" y="2" rx="5" ry="5" />
      <path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z" />
      <line x1="17.5" x2="17.51" y1="6.5" y2="6.5" />
    </svg>
  )
}

function YoutubeIcon({ className }: { className?: string }) {
  return (
    <svg
      xmlns="http://www.w3.org/2000/svg"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
      className={className}
    >
      <path d="M2.5 17a24.12 24.12 0 0 1 0-10 2 2 0 0 1 1.4-1.4 49.56 49.56 0 0 1 16.2 0A2 2 0 0 1 21.5 7a24.12 24.12 0 0 1 0 10 2 2 0 0 1-1.4 1.4 49.55 49.55 0 0 1-16.2 0A2 2 0 0 1 2.5 17z" />
      <polygon points="10 15 15 12 10 9" />
    </svg>
  )
}

function FacebookIcon({ className }: { className?: string }) {
  return (
    <svg
      xmlns="http://www.w3.org/2000/svg"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
      className={className}
    >
      <path d="M18 2h-3a5 5 0 0 0-5 5v3H7v4h3v8h4v-8h3l1-4h-4V7a1 1 0 0 1 1-1h3z" />
    </svg>
  )
}

function TwitterIcon({ className }: { className?: string }) {
  return (
    <svg
      xmlns="http://www.w3.org/2000/svg"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
      className={className}
    >
      <path d="M4 4l11.733 16h4.267l-11.733 -16z" />
      <path d="M4 20l6.768 -6.768m2.46 -2.46l6.772 -6.772" />
    </svg>
  )
}

function TelegramIcon({ className }: { className?: string }) {
  return (
    <svg
      xmlns="http://www.w3.org/2000/svg"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
      className={className}
    >
      <path d="m15 10-4 4 6 6 4-16-18 7 4 2 2 6 3-4" />
    </svg>
  )
}

const PLATFORM_ICONS: Record<
  string,
  React.ComponentType<{ className?: string }>
> = {
  Instagram: InstagramIcon,
  YouTube: YoutubeIcon,
  Facebook: FacebookIcon,
  Twitter: TwitterIcon,
  Telegram: TelegramIcon,
  Website: Globe,
}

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
  const task = TASKS.find((t) => t.id === taskId)

  // Interactive Checklist State
  const [completedSteps, setCompletedSteps] = React.useState<
    Record<number, boolean>
  >({})

  // Form State
  const [proofUsername, setProofUsername] = React.useState("")
  const [proofFile, setProofFile] = React.useState<File | null>(null)
  const [filePreviewUrl, setFilePreviewUrl] = React.useState<string | null>(
    null
  )
  const [isSubmitting, setIsSubmitting] = React.useState(false)
  const [isSubmitted, setIsSubmitted] = React.useState(false)

  // Report State
  const [reportOpen, setReportOpen] = React.useState(false)
  const [reportText, setReportText] = React.useState("")
  const [reportSubmitted, setReportSubmitted] = React.useState(false)

  // Timer state (15 mins countdown)
  const [timeLeft, setTimeLeft] = React.useState(15 * 60)

  React.useEffect(() => {
    if (!task) return
    const timer = setInterval(() => {
      setTimeLeft((prev) => (prev > 0 ? prev - 1 : 0))
    }, 1000)
    return () => clearInterval(timer)
  }, [task])

  const formatTimer = (seconds: number) => {
    const m = Math.floor(seconds / 60)
    const s = seconds % 60
    return `${m.toString().padStart(2, "0")}:${s.toString().padStart(2, "0")}`
  }

  // Handle File Selection & Live Preview
  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0]
    if (file) {
      setProofFile(file)
      const url = URL.createObjectURL(file)
      setFilePreviewUrl(url)
    }
  }

  const removeFile = () => {
    setProofFile(null)
    if (filePreviewUrl) {
      URL.revokeObjectURL(filePreviewUrl)
      setFilePreviewUrl(null)
    }
  }

  const toggleStep = (index: number) => {
    setCompletedSteps((prev) => ({ ...prev, [index]: !prev[index] }))
  }

  const handleSubmitProof = (e: React.FormEvent) => {
    e.preventDefault()
    setIsSubmitting(true)
    setTimeout(() => {
      setIsSubmitting(false)
      setIsSubmitted(true)
    }, 1200)
  }

  const handleReportSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    setReportSubmitted(true)
    setTimeout(() => {
      setReportOpen(false)
      setReportSubmitted(false)
      setReportText("")
    }, 2000)
  }

  if (!task) {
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

  const IconComp = PLATFORM_ICONS[task.platform] || Globe

  return (
    <motion.div
      variants={containerVariants}
      initial="hidden"
      animate="show"
      className="mx-auto flex w-full max-w-4xl flex-col gap-6 p-4 sm:p-6"
    >
      {/* Top Navigation & Breadcrumb */}
      <motion.div
        variants={itemVariants}
        className="flex items-center justify-between"
      >
        <button
          onClick={() => navigate("/tasks")}
          className="inline-flex cursor-pointer items-center gap-1.5 text-xs font-bold text-muted-foreground transition-colors hover:text-foreground"
        >
          <ArrowLeft className="size-4" />
          Back to Marketplace
        </button>

        {/* Live Completion Timer */}
        <div className="flex items-center gap-2 rounded-2xl border-0 bg-card px-3 py-1.5 shadow-2xs">
          <Timer className="size-3.5 animate-pulse text-amber-500" />
          <span className="text-xs font-semibold text-muted-foreground">
            Time Remaining:{" "}
            <strong className="font-mono font-bold text-foreground">
              {formatTimer(timeLeft)}
            </strong>
          </span>
        </div>
      </motion.div>

      {/* 1. Task Hero Header Card */}
      <motion.div
        variants={itemVariants}
        className="group relative overflow-hidden rounded-3xl border-0 bg-card p-6 shadow-[0_4px_20px_-4px_rgba(0,0,0,0.05)] transition-all duration-300 before:absolute before:top-0 before:right-0 before:left-0 before:h-[3px] before:bg-linear-to-r before:from-primary before:via-emerald-400 before:to-teal-400"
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
                  {task.platform}
                </Badge>
                <Badge
                  variant="outline"
                  className="rounded-full border-border/60 px-2.5 py-0.5 text-[10px] font-semibold"
                >
                  {task.category}
                </Badge>
                <span className="text-xs text-muted-foreground/40">•</span>
                <span className="flex items-center gap-1 text-xs font-semibold text-muted-foreground">
                  <Clock className="size-3.5" /> {task.estimatedMinutes} mins
                </span>
                <span className="flex items-center gap-1 text-xs font-semibold text-muted-foreground">
                  <Globe className="size-3.5" /> {task.country}
                </span>
              </div>
              <h1 className="mt-1 font-heading text-xl font-extrabold tracking-tight text-foreground sm:text-2xl">
                {task.title}
              </h1>
              <p className="text-xs leading-relaxed text-muted-foreground sm:text-sm">
                {task.description}
              </p>
            </div>
          </div>

          {/* Reward Badge */}
          <div className="flex shrink-0 items-center justify-between gap-1 rounded-2xl border border-emerald-500/20 bg-emerald-500/10 p-3.5 sm:flex-col sm:items-end sm:justify-start">
            <span className="text-[10px] font-bold tracking-wider text-emerald-600 uppercase dark:text-emerald-400">
              Reward Payout
            </span>
            <span className="font-heading text-xl font-extrabold text-emerald-600 sm:text-2xl dark:text-emerald-400">
              {formatCurrency(task.reward)}
            </span>
          </div>
        </div>

        {/* Advertiser Trust Metrics Row */}
        <div className="mt-6 grid grid-cols-2 gap-3 border-t border-muted/30 pt-4 sm:grid-cols-4">
          <div className="flex items-center gap-2">
            <ShieldCheck className="size-4 shrink-0 text-emerald-500" />
            <div className="flex flex-col">
              <span className="text-[10px] font-semibold text-muted-foreground uppercase">
                Advertiser
              </span>
              <span className="text-xs font-bold text-foreground">
                Verified Brand
              </span>
            </div>
          </div>
          <div className="flex items-center gap-2">
            <ThumbsUp className="size-4 shrink-0 text-primary" />
            <div className="flex flex-col">
              <span className="text-[10px] font-semibold text-muted-foreground uppercase">
                Approval Rate
              </span>
              <span className="text-xs font-bold text-foreground">
                99.4% Approved
              </span>
            </div>
          </div>
          <div className="flex items-center gap-2">
            <Clock className="size-4 shrink-0 text-sky-500" />
            <div className="flex flex-col">
              <span className="text-[10px] font-semibold text-muted-foreground uppercase">
                Avg Review
              </span>
              <span className="text-xs font-bold text-foreground">
                15 Minutes
              </span>
            </div>
          </div>
          <div className="flex items-center gap-2">
            <Sparkles className="size-4 shrink-0 text-amber-500" />
            <div className="flex flex-col">
              <span className="text-[10px] font-semibold text-muted-foreground uppercase">
                Guarantee
              </span>
              <span className="text-xs font-bold text-foreground">
                Instant Payout
              </span>
            </div>
          </div>
        </div>
      </motion.div>

      {/* 2. Instructions & Interactive Steps */}
      <motion.div variants={itemVariants}>
        <Card className="relative overflow-hidden rounded-3xl border-0 p-6 shadow-[0_4px_20px_-4px_rgba(0,0,0,0.05)] transition-all duration-300 before:absolute before:top-0 before:right-0 before:left-0 before:h-[2.5px] before:rounded-t-3xl before:bg-linear-to-r before:from-primary/50 before:via-emerald-400/30 before:to-transparent">
          <div className="flex items-center justify-between border-b border-muted/30 pb-3">
            <div>
              <h2 className="font-heading text-base font-extrabold text-foreground">
                Step-by-Step Instructions
              </h2>
              <p className="text-[10px] font-semibold text-muted-foreground uppercase">
                Follow instructions carefully to get approved
              </p>
            </div>
            <a
              href={task.link}
              target="_blank"
              rel="noreferrer"
              className="inline-flex cursor-pointer items-center gap-1.5 rounded-xl bg-primary/10 px-3 py-1.5 text-xs font-bold text-primary transition-all hover:bg-primary/20"
            >
              <span>Open Task Link</span>
              <ExternalLink className="size-3.5" />
            </a>
          </div>

          <div className="mt-4 flex flex-col gap-3">
            {task.instructions.map((step, index) => {
              const isDone = !!completedSteps[index]
              return (
                <motion.div
                  key={index}
                  whileTap={{ scale: 0.98 }}
                  onClick={() => toggleStep(index)}
                  className={cn(
                    "flex cursor-pointer items-start gap-3 rounded-2xl border-0 p-3.5 transition-all",
                    isDone
                      ? "bg-primary/10 text-foreground"
                      : "bg-muted/25 text-foreground/90 hover:bg-muted/50"
                  )}
                >
                  <div
                    className={cn(
                      "mt-0.5 flex size-6 shrink-0 items-center justify-center rounded-full text-xs font-bold transition-all",
                      isDone
                        ? "bg-primary text-primary-foreground shadow-xs"
                        : "bg-muted text-muted-foreground"
                    )}
                  >
                    {isDone ? <Check className="size-3.5" /> : index + 1}
                  </div>
                  <p
                    className={cn(
                      "flex-1 text-xs leading-relaxed font-medium sm:text-sm",
                      isDone && "text-muted-foreground line-through"
                    )}
                  >
                    {step}
                  </p>
                </motion.div>
              )
            })}
          </div>
        </Card>
      </motion.div>

      {/* 3. Proof Submission Section */}
      <motion.div variants={itemVariants}>
        <Card className="relative overflow-hidden rounded-3xl border-0 p-6 shadow-[0_4px_20px_-4px_rgba(0,0,0,0.05)] transition-all duration-300 before:absolute before:top-0 before:right-0 before:left-0 before:h-[2.5px] before:rounded-t-3xl before:bg-linear-to-r before:from-primary/50 before:via-emerald-400/30 before:to-transparent">
          <div className="flex flex-col gap-0.5 border-b border-muted/30 pb-3">
            <h2 className="font-heading text-base font-extrabold text-foreground">
              Submit Proof
            </h2>
            <p className="text-[9px] font-semibold text-muted-foreground uppercase">
              Upload screenshot or proof details to claim reward
            </p>
          </div>

          <AnimatePresence mode="wait">
            {isSubmitted ? (
              /* Submitted State Confirmation Alert */
              <motion.div
                key="submitted"
                initial={{ opacity: 0, scale: 0.9 }}
                animate={{ opacity: 1, scale: 1 }}
                className="mt-5 flex flex-col items-center justify-center rounded-2xl border border-emerald-500/20 bg-emerald-500/10 p-8 text-center"
              >
                <div className="mb-3 flex size-12 items-center justify-center rounded-full bg-emerald-500 text-white shadow-md shadow-emerald-500/20">
                  <CheckCircle2 className="size-6" />
                </div>
                <h3 className="font-heading text-lg font-extrabold text-foreground">
                  Proof Submitted Successfully!
                </h3>
                <p className="mt-1 max-w-md text-xs leading-relaxed text-muted-foreground">
                  Your submission for{" "}
                  <strong className="text-foreground">{task.title}</strong> is
                  currently{" "}
                  <span className="font-bold text-emerald-600 dark:text-emerald-400">
                    Pending Verification
                  </span>
                  . Funds will be released to your wallet as soon as the
                  advertiser reviews your proof (~15 mins).
                </p>
                <div className="mt-6 flex flex-wrap justify-center gap-3">
                  <Link to="/my-tasks">
                    <Button
                      size="sm"
                      className="rounded-xl bg-primary font-bold text-primary-foreground"
                    >
                      View in My Tasks
                    </Button>
                  </Link>
                  <Link to="/tasks">
                    <Button
                      size="sm"
                      variant="outline"
                      className="rounded-xl font-bold"
                    >
                      Browse More Tasks
                    </Button>
                  </Link>
                </div>
              </motion.div>
            ) : (
              <motion.form
                key="form"
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                onSubmit={handleSubmitProof}
                className="mt-5 flex flex-col gap-4"
              >
                {/* Proof Text Input (e.g. Username) */}
                <div className="flex flex-col gap-1.5">
                  <label className="flex items-center justify-between text-xs font-bold text-foreground">
                    <span>Username or Account Link Used (Optional)</span>
                    <span className="text-[10px] font-normal text-muted-foreground">
                      e.g. @your_username
                    </span>
                  </label>
                  <Input
                    placeholder="e.g. @jamie_doe"
                    value={proofUsername}
                    onChange={(e) => setProofUsername(e.target.value)}
                    className="h-10 rounded-2xl border-0 bg-muted/40 text-xs"
                  />
                </div>

                {/* Drag & Drop File Upload Area */}
                <div className="flex flex-col gap-1.5">
                  <label className="text-xs font-bold text-foreground">
                    Proof Screenshot (Required)
                  </label>

                  <AnimatePresence mode="wait">
                    {proofFile && filePreviewUrl ? (
                      /* File Selected Preview Box */
                      <motion.div
                        key="preview"
                        initial={{ opacity: 0, y: 10 }}
                        animate={{ opacity: 1, y: 0 }}
                        exit={{ opacity: 0, scale: 0.95 }}
                        className="relative flex items-center justify-between rounded-2xl border-0 bg-muted/40 p-3"
                      >
                        <div className="flex min-w-0 items-center gap-3">
                          <img
                            src={filePreviewUrl}
                            alt="Proof preview"
                            className="size-12 shrink-0 rounded-xl border border-border/40 object-cover"
                          />
                          <div className="flex min-w-0 flex-col">
                            <span className="truncate text-xs font-bold text-foreground">
                              {proofFile.name}
                            </span>
                            <span className="text-[10px] text-muted-foreground">
                              {(proofFile.size / (1024 * 1024)).toFixed(2)} MB ·
                              Ready to upload
                            </span>
                          </div>
                        </div>
                        <button
                          type="button"
                          onClick={removeFile}
                          className="flex size-7 cursor-pointer items-center justify-center rounded-lg bg-muted text-muted-foreground transition-all hover:bg-rose-500/10 hover:text-rose-500"
                        >
                          <X className="size-4" />
                        </button>
                      </motion.div>
                    ) : (
                      /* File Dropzone Input */
                      <motion.label
                        key="dropzone"
                        initial={{ opacity: 0 }}
                        animate={{ opacity: 1 }}
                        className="group relative flex cursor-pointer flex-col items-center justify-center gap-2.5 rounded-2xl border-2 border-dashed border-muted-foreground/30 p-8 text-center transition-all hover:border-primary/40 hover:bg-muted/30"
                      >
                        <div className="flex size-11 items-center justify-center rounded-2xl bg-primary/10 text-primary transition-transform group-hover:scale-110">
                          <Upload className="size-5" />
                        </div>
                        <div>
                          <p className="text-xs font-bold text-foreground">
                            Click to upload screenshot or drag &amp; drop
                          </p>
                          <p className="mt-0.5 text-[10px] text-muted-foreground">
                            PNG, JPG, or WEBP up to 10MB
                          </p>
                        </div>
                        <input
                          type="file"
                          accept="image/*"
                          onChange={handleFileChange}
                          className="hidden"
                          required
                        />
                      </motion.label>
                    )}
                  </AnimatePresence>
                </div>

                {/* Action Buttons */}
                <div className="mt-3 flex flex-col gap-3 sm:flex-row">
                  <Button
                    type="submit"
                    disabled={isSubmitting || !proofFile}
                    className="h-11 min-w-[160px] rounded-2xl bg-primary font-bold text-primary-foreground shadow-md shadow-primary/20 transition-all hover:-translate-y-0.5 hover:shadow-lg active:scale-95 disabled:opacity-50 sm:min-w-[180px]"
                  >
                    {isSubmitting ? (
                      <span className="flex items-center gap-2">
                        <span className="size-4 animate-spin rounded-full border-2 border-white border-t-transparent" />
                        Submitting Proof...
                      </span>
                    ) : (
                      <span>Submit Proof for Review</span>
                    )}
                  </Button>
                  <Button
                    type="button"
                    variant="outline"
                    onClick={() => navigate("/tasks")}
                    className="h-11 min-w-[160px] rounded-2xl border-border/60 font-bold text-muted-foreground hover:text-foreground sm:min-w-[180px]"
                  >
                    Skip Task
                  </Button>
                </div>
              </motion.form>
            )}
          </AnimatePresence>
        </Card>
      </motion.div>

      {/* 4. Report Issue Section */}
      <motion.div variants={itemVariants} className="mt-2">
        <button
          type="button"
          onClick={() => setReportOpen((v) => !v)}
          className="inline-flex cursor-pointer items-center gap-1.5 text-xs font-bold text-muted-foreground transition-colors hover:text-rose-500"
        >
          <Flag className="size-3.5" />
          Report an issue with this task
        </button>

        <AnimatePresence>
          {reportOpen && (
            <motion.div
              initial={{ opacity: 0, height: 0 }}
              animate={{ opacity: 1, height: "auto" }}
              exit={{ opacity: 0, height: 0 }}
              transition={{ duration: 0.2 }}
            >
              <Card className="mt-3 rounded-3xl border-0 bg-card p-5 shadow-md">
                {reportSubmitted ? (
                  <div className="flex items-center gap-2 p-2 text-xs font-bold text-emerald-500">
                    <Check className="size-4" /> Issue reported! Thank you for
                    helping keep Task Farm safe.
                  </div>
                ) : (
                  <form
                    onSubmit={handleReportSubmit}
                    className="flex flex-col gap-3"
                  >
                    <p className="text-xs font-bold text-foreground">
                      What is wrong with this task?
                    </p>
                    <Textarea
                      placeholder="e.g. Broken link, advertiser requiring personal credit card, incorrect payout..."
                      value={reportText}
                      onChange={(e) => setReportText(e.target.value)}
                      rows={3}
                      className="rounded-2xl border-0 bg-muted/40 text-xs"
                      required
                    />
                    <div className="flex justify-end gap-2">
                      <Button
                        type="button"
                        variant="ghost"
                        size="sm"
                        onClick={() => setReportOpen(false)}
                        className="rounded-xl text-xs font-bold"
                      >
                        Cancel
                      </Button>
                      <Button
                        type="submit"
                        size="sm"
                        className="rounded-xl bg-rose-500 text-xs font-bold text-white hover:bg-rose-600"
                      >
                        Submit Report
                      </Button>
                    </div>
                  </form>
                )}
              </Card>
            </motion.div>
          )}
        </AnimatePresence>
      </motion.div>
    </motion.div>
  )
}
