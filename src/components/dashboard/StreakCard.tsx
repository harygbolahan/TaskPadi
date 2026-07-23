import { Flame, Sparkles } from "lucide-react"

import { Card } from "@/components/ui/Card"

interface StreakCardProps {
  streakDays: number
}

export function StreakCard({ streakDays }: StreakCardProps) {
  const isActive = streakDays > 0

  return (
    <Card className="group relative flex h-full flex-col justify-between overflow-hidden rounded-3xl border-0 p-5.5 shadow-[0_4px_20px_-4px_rgba(0,0,0,0.05)] transition-all duration-300 before:absolute before:top-0 before:right-0 before:left-0 before:h-[2.5px] before:rounded-t-3xl before:bg-linear-to-r before:from-primary/50 before:via-emerald-400/30 before:to-transparent hover:shadow-[0_8px_30px_-6px_rgba(0,0,0,0.08)]">
      {/* Soft background glow */}
      <div className="pointer-events-none absolute -top-10 -right-10 size-36 rounded-full bg-primary/5 blur-2xl transition-all duration-300 group-hover:bg-primary/10" />

      <div>
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-3">
            <div className="flex size-10 items-center justify-center rounded-xl border-0 bg-primary/10 text-primary shadow-2xs transition-transform duration-300 group-hover:scale-105">
              <Flame className={`size-5 fill-primary/10 ${isActive ? "animate-pulse" : ""}`} />
            </div>
            <div>
              <h2 className="font-heading text-sm font-bold text-foreground">
                Daily Streak
              </h2>
              <p className="text-[10px] font-semibold tracking-wider text-muted-foreground uppercase">
                Consistency bonus
              </p>
            </div>
          </div>
          {isActive ? (
            <span className="inline-flex items-center gap-1 rounded-full border-0 bg-emerald-500/10 px-2.5 py-1 text-[10px] font-bold text-emerald-500 shadow-2xs">
              <Sparkles className="size-3" /> Active
            </span>
          ) : (
            <span className="rounded-full border-0 bg-muted px-2.5 py-1 text-[10px] font-bold text-muted-foreground shadow-2xs">
              Not started
            </span>
          )}
        </div>

        <div className="mt-5 flex items-baseline gap-2">
          <span className="font-heading text-4xl font-extrabold tracking-tight text-foreground">
            {streakDays}
          </span>
          <span className="text-sm font-semibold text-muted-foreground">
            day streak
          </span>
        </div>
      </div>

      <div className="mt-4 border-t border-muted/30 pt-3 text-xs font-medium text-muted-foreground">
        {isActive
          ? "Complete a task today to keep your streak alive."
          : "Complete a task today to start a new streak."}
      </div>
    </Card>
  )
}
