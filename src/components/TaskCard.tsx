import { Sparkles, ArrowRight } from "lucide-react"
import { motion, type Variants } from "framer-motion"

import { Badge } from "@/components/ui/Badge"
import { Button } from "@/components/ui/Button"
import { Card } from "@/components/ui/Card"
import type { TaskListing } from "@/lib/api/tasks"
import { getEffectiveInstructions, getTaskTypeMeta } from "@/lib/taskTypeMeta"
import { cn } from "@/lib/utils"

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
  onStart?: (task: TaskListing) => void
}

export function TaskCard({ task, viewMode = "grid", onStart }: TaskCardProps) {
  const meta = getTaskTypeMeta(task.type)
  const IconComp = meta.icon

  const percentTaken = task.total_slots > 0
    ? Math.round(((task.total_slots - task.slots_remaining) / task.total_slots) * 100)
    : 0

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
                meta.tagStyle
              )}
            >
              <IconComp className="size-5" />
            </span>
            <div className="flex min-w-0 flex-1 flex-col">
              <div className="flex flex-wrap items-center gap-2">
                <h3 className="truncate font-heading text-sm font-bold text-foreground transition-colors group-hover:text-primary">
                  {task.title}
                </h3>
                {task.category && (
                  <Badge
                    variant="secondary"
                    className="shrink-0 rounded-md border-0 bg-muted/60 px-2 py-0.5 text-[9px] font-semibold text-muted-foreground"
                  >
                    {task.category.name}
                  </Badge>
                )}
              </div>
              <p className="mt-0.5 truncate text-xs text-muted-foreground">
                {getEffectiveInstructions(task)}
              </p>
            </div>
          </div>

          <div className="flex shrink-0 items-center justify-between gap-4 border-t border-muted/30 pt-2 sm:justify-end sm:border-t-0 sm:pt-0">
            <span className="flex items-center gap-1 text-xs text-muted-foreground">
              <Sparkles className="size-3.5 text-amber-500" />
              {task.slots_remaining} spots left
            </span>

            <div className="flex items-center gap-3">
              <span className="font-heading text-base font-extrabold text-primary">
                {task.reward.formatted}
              </span>
              <Button
                size="sm"
                onClick={() => onStart?.(task)}
                className="h-8.5 gap-1 rounded-xl bg-primary text-xs font-bold text-primary-foreground shadow-sm shadow-primary/20 transition-all hover:-translate-y-0.5 hover:bg-primary/90 hover:shadow-md active:scale-95"
              >
                <span>Start</span>
                <ArrowRight className="size-3.5" />
              </Button>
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
                  meta.tagStyle
                )}
              >
                <IconComp className="size-4" />
              </span>
              <div className="flex min-w-0 items-center gap-1.5 truncate">
                <span className="truncate text-xs font-bold text-foreground">
                  {meta.label}
                </span>
                {task.category && (
                  <>
                    <span className="shrink-0 text-muted-foreground/40">•</span>
                    <Badge
                      variant="secondary"
                      className="shrink-0 truncate rounded-md border-0 bg-muted/60 px-2 py-0.5 text-[10px] font-semibold text-muted-foreground"
                    >
                      {task.category.name}
                    </Badge>
                  </>
                )}
              </div>
            </div>
            <div className="shrink-0 text-right">
              <span className="font-heading text-base font-extrabold tracking-tight text-primary">
                {task.reward.formatted}
              </span>
            </div>
          </div>

          {/* Title & Instructions */}
          <div className="mt-3.5">
            <h3 className="line-clamp-1 font-heading text-sm font-bold text-foreground transition-colors group-hover:text-primary">
              {task.title}
            </h3>
            <p className="mt-1 line-clamp-2 text-xs leading-relaxed text-muted-foreground">
              {getEffectiveInstructions(task)}
            </p>
          </div>

          {/* Spots progress bar */}
          <div className="mt-4">
            <div className="mb-1 flex items-center justify-between text-[10px] font-semibold">
              <span className="flex items-center gap-1 text-muted-foreground">
                <Sparkles className="size-2.5 text-amber-500" /> {task.slots_remaining}{" "}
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

        {/* Card Footer: Action */}
        <div className="mt-5 flex items-center border-t border-muted/30 pt-3.5">
          <Button
            size="sm"
            onClick={() => onStart?.(task)}
            className="h-9 w-full cursor-pointer justify-center gap-1.5rounded-xl bg-primary text-xs font-bold text-primary-foreground shadow-md shadow-primary/20 transition-all hover:-translate-y-0.5 hover:bg-primary/90 hover:shadow-lg hover:shadow-primary/30 active:scale-95"
          >
            <span>Start task</span>
            <ArrowRight className="size-3.5" />
          </Button>
        </div>
      </Card>
    </motion.div>
  )
}
