import { Flame, Sparkles } from "lucide-react"

interface StreakCardProps {
  streakDays: number
}

export function StreakCard({ streakDays }: StreakCardProps) {
  const isActive = streakDays > 0

  return (
    <div className="group relative flex items-center justify-between overflow-hidden rounded-2xl border-0 bg-card p-3.5 sm:p-4 shadow-[0_4px_20px_-4px_rgba(0,0,0,0.05)] transition-all duration-300 before:absolute before:top-0 before:right-0 before:left-0 before:h-[2.5px] before:rounded-t-2xl before:bg-linear-to-r before:from-primary/50 before:via-emerald-400/30 before:to-transparent hover:shadow-[0_8px_30px_-6px_rgba(0,0,0,0.08)]">
      {/* Soft background glow */}
      <div className="pointer-events-none absolute -top-10 -right-10 size-28 rounded-full bg-primary/5 blur-2xl transition-all duration-300 group-hover:bg-primary/10" />

      <div className="flex items-center gap-3">
        <div className="flex size-9 shrink-0 items-center justify-center rounded-xl bg-primary/10 text-primary shadow-2xs transition-transform duration-300 group-hover:scale-105">
          <Flame className={`size-4.5 fill-primary/10 ${isActive ? "animate-pulse" : ""}`} />
        </div>
        <div className="flex flex-col gap-0.5">
          <div className="flex items-center gap-2">
            <h2 className="font-heading text-xs font-bold text-foreground">
              Daily Challenge
            </h2>
            {isActive ? (
              <span className="inline-flex items-center gap-0.5 rounded-full bg-emerald-500/10 px-1.5 py-0.5 text-[9px] font-bold text-emerald-500">
                <Sparkles className="size-2.5" /> Active
              </span>
            ) : (
              <span className="rounded-full bg-muted px-1.5 py-0.5 text-[9px] font-bold text-muted-foreground">
                Not started
              </span>
            )}
          </div>
          <p className="text-[10px] font-medium text-muted-foreground">
            {isActive
              ? "Complete a task today to keep your streak alive"
              : "Complete a task today to start a new streak"}
          </p>
        </div>
      </div>

      <div className="flex shrink-0 items-baseline gap-1 rounded-xl bg-muted/40 px-3 py-1.5">
        <span className="font-heading text-xl font-extrabold tracking-tight text-foreground">
          {streakDays}
        </span>
        <span className="text-[10px] font-semibold text-muted-foreground">
          {streakDays === 1 ? "day" : "days"}
        </span>
      </div>
    </div>
  )
}
