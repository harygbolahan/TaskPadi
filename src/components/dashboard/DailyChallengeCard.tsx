import { Flame, Sparkles } from "lucide-react"

import { Card } from "@/components/ui/Card"
import { DAILY_CHALLENGE } from "@/data/DashboardMock"
import { formatCurrency } from "@/lib/currency"

export function DailyChallengeCard() {
  const percent = Math.round((DAILY_CHALLENGE.progress / DAILY_CHALLENGE.goal) * 100)
  const isCompleted = DAILY_CHALLENGE.progress >= DAILY_CHALLENGE.goal

  return (
    <Card className="group relative overflow-hidden rounded-3xl border-0 p-5.5 shadow-[0_4px_20px_-4px_rgba(0,0,0,0.05)] hover:shadow-[0_8px_30px_-6px_rgba(0,0,0,0.08)] transition-all duration-300 h-full flex flex-col justify-between before:absolute before:top-0 before:left-0 before:right-0 before:h-[2.5px] before:bg-gradient-to-r before:from-primary/50 before:via-emerald-400/30 before:to-transparent before:rounded-t-3xl">
      {/* Soft background glow */}
      <div className="absolute -right-10 -top-10 size-36 rounded-full bg-primary/5 blur-2xl transition-all duration-300 group-hover:bg-primary/10 pointer-events-none" />

      <div>
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-3">
            <div className="flex size-10 items-center justify-center rounded-xl bg-primary/10 text-primary border-0 shadow-2xs transition-transform duration-300 group-hover:scale-105">
              <Flame className="size-5 fill-primary/10 animate-pulse" />
            </div>
            <div>
              <h2 className="font-heading text-sm font-bold text-foreground">Daily Challenge</h2>
              <p className="text-[10px] text-muted-foreground uppercase tracking-wider font-semibold">Active quest</p>
            </div>
          </div>
          {isCompleted ? (
            <span className="inline-flex items-center gap-1 rounded-full bg-emerald-500/10 px-2.5 py-1 text-[10px] font-bold text-emerald-500 border-0 shadow-2xs">
              <Sparkles className="size-3" /> Completed
            </span>
          ) : (
            <span className="text-[10px] font-bold text-primary bg-primary/10 px-2.5 py-1 rounded-full border-0 shadow-2xs">
              In progress
            </span>
          )}
        </div>

        <div className="mt-4">
          <p className="text-sm font-semibold text-foreground/90">{DAILY_CHALLENGE.title}</p>
          <p className="mt-1 text-xs text-muted-foreground leading-relaxed">
            Complete tasks to unlock your daily bonus reward.
          </p>
        </div>

        {/* Modern glowing progress bar */}
        <div className="mt-4">
          <div className="relative h-2.5 w-full rounded-full bg-muted/60 overflow-hidden border-0 p-0.5">
            <div
              className="h-full bg-gradient-to-r from-primary via-emerald-400 to-teal-400 rounded-full transition-all duration-500 shadow-[0_0_10px_rgba(16,185,129,0.35)]"
              style={{ width: `${percent}%` }}
            />
          </div>
        </div>
      </div>

      <div className="mt-4 flex items-center justify-between text-xs font-medium pt-3 border-t border-muted/30">
        <span className="text-muted-foreground">
          Progress: <strong className="text-foreground">{DAILY_CHALLENGE.progress}</strong> / {DAILY_CHALLENGE.goal} tasks ({percent}%)
        </span>
        <span className="text-primary font-bold flex items-center gap-1 bg-primary/10 px-2 py-0.5 rounded-lg border-0">
          +{formatCurrency(DAILY_CHALLENGE.reward)} bonus
        </span>
      </div>
    </Card>
  )
}
