import { Flame, Sparkles } from "lucide-react"

import { Card } from "@/components/ui/Card"
import { DAILY_CHALLENGE } from "@/data/DashboardMock"
import { formatCurrency } from "@/lib/currency"

export function DailyChallengeCard() {
  const percent = Math.round(
    (DAILY_CHALLENGE.progress / DAILY_CHALLENGE.goal) * 100
  )
  const isCompleted = DAILY_CHALLENGE.progress >= DAILY_CHALLENGE.goal

  return (
    <Card className="group relative flex h-full flex-col justify-between overflow-hidden rounded-3xl border-0 p-5.5 shadow-[0_4px_20px_-4px_rgba(0,0,0,0.05)] transition-all duration-300 before:absolute before:top-0 before:right-0 before:left-0 before:h-[2.5px] before:rounded-t-3xl before:bg-linear-to-r before:from-primary/50 before:via-emerald-400/30 before:to-transparent hover:shadow-[0_8px_30px_-6px_rgba(0,0,0,0.08)]">
      {/* Soft background glow */}
      <div className="pointer-events-none absolute -top-10 -right-10 size-36 rounded-full bg-primary/5 blur-2xl transition-all duration-300 group-hover:bg-primary/10" />

      <div>
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-3">
            <div className="flex size-10 items-center justify-center rounded-xl border-0 bg-primary/10 text-primary shadow-2xs transition-transform duration-300 group-hover:scale-105">
              <Flame className="size-5 animate-pulse fill-primary/10" />
            </div>
            <div>
              <h2 className="font-heading text-sm font-bold text-foreground">
                Daily Challenge
              </h2>
              <p className="text-[10px] font-semibold tracking-wider text-muted-foreground uppercase">
                Active quest
              </p>
            </div>
          </div>
          {isCompleted ? (
            <span className="inline-flex items-center gap-1 rounded-full border-0 bg-emerald-500/10 px-2.5 py-1 text-[10px] font-bold text-emerald-500 shadow-2xs">
              <Sparkles className="size-3" /> Completed
            </span>
          ) : (
            <span className="rounded-full border-0 bg-primary/10 px-2.5 py-1 text-[10px] font-bold text-primary shadow-2xs">
              In progress
            </span>
          )}
        </div>

        <div className="mt-4">
          <p className="text-sm font-semibold text-foreground/90">
            {DAILY_CHALLENGE.title}
          </p>
          <p className="mt-1 text-xs leading-relaxed text-muted-foreground">
            Complete tasks to unlock your daily bonus reward.
          </p>
        </div>

        {/* Modern glowing progress bar */}
        <div className="mt-4">
          <div className="relative h-2.5 w-full overflow-hidden rounded-full border-0 bg-muted/60 p-0.5">
            <div
              className="h-full rounded-full bg-linear-to-r from-primary via-emerald-400 to-teal-400 shadow-[0_0_10px_rgba(16,185,129,0.35)] transition-all duration-500"
              style={{ width: `${percent}%` }}
            />
          </div>
        </div>
      </div>

      <div className="mt-4 flex items-center justify-between border-t border-muted/30 pt-3 text-xs font-medium">
        <span className="text-muted-foreground">
          Progress:{" "}
          <strong className="text-foreground">
            {DAILY_CHALLENGE.progress}
          </strong>{" "}
          / {DAILY_CHALLENGE.goal} tasks ({percent}%)
        </span>
        <span className="flex items-center gap-1 rounded-lg border-0 bg-primary/10 px-2 py-0.5 font-bold text-primary">
          +{formatCurrency(DAILY_CHALLENGE.reward)} bonus
        </span>
      </div>
    </Card>
  )
}
