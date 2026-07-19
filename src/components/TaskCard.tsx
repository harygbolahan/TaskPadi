import { Link } from "react-router-dom"
import { Clock, Globe, ArrowRight, Sparkles } from "lucide-react"
import { motion, type Variants } from "framer-motion"

import { Badge } from "@/components/ui/Badge"
import { Button } from "@/components/ui/Button"
import { Card } from "@/components/ui/Card"
import type { TaskListing } from "@/data/Tasks"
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
      <path d="M2.5 17a24.12 24.12 0 0 1 0-10 2 2 0 0 1 1.4-1.4 49.56 49.56 0 0 1 16.2 0A2 2 0 0 1 21.5 7a24.12 24.12 0 0 1 0 10 2 2 0 0 1-16.2 0A2 2 0 0 1 2.5 17z" />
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

const PLATFORM_STYLES: Record<
  string,
  { bg: string; text: string; border: string }
> = {
  Instagram: {
    bg: "bg-pink-500/10",
    text: "text-pink-600 dark:text-pink-400",
    border: "border-pink-500/20",
  },
  YouTube: {
    bg: "bg-red-500/10",
    text: "text-red-600 dark:text-red-400",
    border: "border-red-500/20",
  },
  Facebook: {
    bg: "bg-blue-600/10",
    text: "text-blue-600 dark:text-blue-400",
    border: "border-blue-600/20",
  },
  Twitter: {
    bg: "bg-neutral-800/10 dark:bg-white/10",
    text: "text-neutral-800 dark:text-neutral-200",
    border: "border-neutral-500/20",
  },
  Telegram: {
    bg: "bg-sky-500/10",
    text: "text-sky-600 dark:text-sky-400",
    border: "border-sky-500/20",
  },
  Website: {
    bg: "bg-teal-500/10",
    text: "text-teal-600 dark:text-teal-400",
    border: "border-teal-500/20",
  },
}

const taskCardVariants: Variants = {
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

interface TaskCardProps {
  task: TaskListing
  viewMode?: "grid" | "list"
}

export function TaskCard({ task, viewMode = "grid" }: TaskCardProps) {
  const IconComp = PLATFORM_ICONS[task.platform] || Globe
  const style = PLATFORM_STYLES[task.platform] || {
    bg: "bg-primary/10",
    text: "text-primary",
    border: "border-primary/20",
  }

  // Spots remaining calculation
  const totalSpots = 50
  const takenSpots = ((parseInt(task.id, 10) * 7 + 13) % 42) + 5
  const remaining = Math.max(totalSpots - takenSpots, 3)
  const percentTaken = Math.round((takenSpots / totalSpots) * 100)

  if (viewMode === "list") {
    return (
      <motion.div
        layout
        variants={taskCardVariants}
        exit={{ opacity: 0, scale: 0.95 }}
        whileHover={{ y: -3, scale: 1.005 }}
      >
        <Card className="group relative flex flex-col gap-4 overflow-hidden rounded-2xl border-0 p-4 shadow-[0_2px_12px_-2px_rgba(0,0,0,0.04)] transition-all duration-300 before:absolute before:top-0 before:bottom-0 before:left-0 before:w-[3px] before:bg-gradient-to-b before:from-primary/60 before:to-emerald-400/40 hover:shadow-[0_8px_25px_-5px_rgba(0,0,0,0.08)] sm:flex-row sm:items-center sm:justify-between">
          <div className="flex min-w-0 flex-1 items-center gap-3">
            <span
              className={cn(
                "flex size-10 shrink-0 items-center justify-center rounded-xl border shadow-2xs",
                style.bg,
                style.text,
                style.border
              )}
            >
              <IconComp className="size-5" />
            </span>
            <div className="flex min-w-0 flex-1 flex-col">
              <div className="flex flex-wrap items-center gap-2">
                <h3 className="truncate font-heading text-sm font-bold text-foreground transition-colors group-hover:text-primary">
                  {task.title}
                </h3>
                <Badge
                  variant="secondary"
                  className="shrink-0 rounded-md border-0 bg-muted/60 px-2 py-0.5 text-[9px] font-semibold text-muted-foreground"
                >
                  {task.category}
                </Badge>
              </div>
              <p className="mt-0.5 truncate text-xs text-muted-foreground">
                {task.description}
              </p>
            </div>
          </div>

          <div className="flex shrink-0 items-center justify-between gap-4 border-t border-muted/30 pt-2 sm:justify-end sm:border-t-0 sm:pt-0">
            <div className="flex items-center gap-3 text-xs text-muted-foreground">
              <span className="flex items-center gap-1">
                <Clock className="size-3.5" />
                {task.estimatedMinutes}m
              </span>
              <span className="flex items-center gap-1">
                <Globe className="size-3.5" />
                {task.country}
              </span>
            </div>

            <div className="flex items-center gap-3">
              <span className="font-heading text-base font-extrabold text-primary">
                {formatCurrency(task.reward)}
              </span>
              <Link to={`/tasks/${task.id}`}>
                <Button
                  size="sm"
                  className="h-8.5 gap-1 rounded-xl bg-primary text-xs font-bold text-primary-foreground shadow-sm shadow-primary/20 transition-all hover:-translate-y-0.5 hover:bg-primary/90 hover:shadow-md active:scale-95"
                >
                  <span>Start</span>
                  <ArrowRight className="size-3.5" />
                </Button>
              </Link>
            </div>
          </div>
        </Card>
      </motion.div>
    )
  }

  return (
    <motion.div
      layout
      variants={taskCardVariants}
      exit={{ opacity: 0, scale: 0.95 }}
      whileHover={{ y: -5, scale: 1.01 }}
      className="h-full"
    >
      <Card className="group relative flex h-full flex-col justify-between overflow-hidden rounded-3xl border-0 p-5 shadow-[0_4px_20px_-4px_rgba(0,0,0,0.05)] transition-all duration-300 before:absolute before:top-0 before:right-0 before:left-0 before:h-[2.5px] before:rounded-t-3xl before:bg-linear-to-r before:from-primary/50 before:via-emerald-400/30 before:to-transparent hover:shadow-[0_12px_32px_-6px_rgba(0,0,0,0.09)]">
        <div>
          {/* Card Header: Platform badge & Reward */}
          <div className="flex items-center justify-between gap-2">
            <div className="flex min-w-0 items-center gap-2">
              <span
                className={cn(
                  "flex size-8 shrink-0 items-center justify-center rounded-xl border shadow-2xs",
                  style.bg,
                  style.text,
                  style.border
                )}
              >
                <IconComp className="size-4" />
              </span>
              <div className="flex min-w-0 items-center gap-1.5 truncate">
                <span className="truncate text-xs font-bold text-foreground">
                  {task.platform}
                </span>
                <span className="shrink-0 text-muted-foreground/40">•</span>
                <Badge
                  variant="secondary"
                  className="shrink-0 truncate rounded-md border-0 bg-muted/60 px-2 py-0.5 text-[10px] font-semibold text-muted-foreground"
                >
                  {task.category}
                </Badge>
              </div>
            </div>
            <div className="shrink-0 text-right">
              <span className="font-heading text-base font-extrabold tracking-tight text-primary">
                {formatCurrency(task.reward)}
              </span>
            </div>
          </div>

          {/* Title & Description */}
          <div className="mt-3.5">
            <h3 className="line-clamp-1 font-heading text-sm font-bold text-foreground transition-colors group-hover:text-primary">
              {task.title}
            </h3>
            <p className="mt-1 line-clamp-2 text-xs leading-relaxed text-muted-foreground">
              {task.description}
            </p>
          </div>

          {/* Spots progress bar */}
          <div className="mt-4">
            <div className="mb-1 flex items-center justify-between text-[10px] font-semibold">
              <span className="flex items-center gap-1 text-muted-foreground">
                <Sparkles className="size-2.5 text-amber-500" /> {remaining}{" "}
                spots left
              </span>
              <span className="text-muted-foreground">
                {percentTaken}% filled
              </span>
            </div>
            <div className="h-1.5 w-full overflow-hidden rounded-full bg-muted/60">
              <div
                className="h-full rounded-full bg-linear-to-r from-primary to-emerald-400 transition-all duration-300"
                style={{ width: `${percentTaken}%` }}
              />
            </div>
          </div>
        </div>

        {/* Card Footer: Meta & Action */}
        <div className="mt-5 flex items-center justify-between border-t border-muted/30 pt-3.5">
          <div className="flex items-center gap-3 text-xs font-medium text-muted-foreground">
            <span className="flex items-center gap-1">
              <Clock className="size-3.5 text-muted-foreground/70" />
              {task.estimatedMinutes}m
            </span>
            <span className="flex items-center gap-1">
              <Globe className="size-3.5 text-muted-foreground/70" />
              {task.country}
            </span>
          </div>

          <Link to={`/tasks/${task.id}`}>
            <Button
              size="sm"
              className="h-8.5 cursor-pointer gap-1 rounded-xl bg-primary text-xs font-bold text-primary-foreground shadow-md shadow-primary/20 transition-all hover:-translate-y-0.5 hover:bg-primary/90 hover:shadow-lg hover:shadow-primary/30 active:scale-95"
            >
              <span>Start task</span>
              <ArrowRight className="size-3.5" />
            </Button>
          </Link>
        </div>
      </Card>
    </motion.div>
  )
}
