import type { PlatformStats } from "@/lib/api/rewards"

function formatCount(value: number): string {
  return value.toLocaleString("en-US")
}

export function DashboardTicker({ stats }: { stats: PlatformStats }) {
  return (
    <div className="w-full overflow-x-auto scrollbar-none py-2 px-4 bg-white dark:bg-card border border-border/50 rounded-2xl shadow-2xs">
      <div className="flex items-center gap-6 shrink-0 text-[10px] sm:text-xs font-semibold text-muted-foreground whitespace-nowrap">
        <span className="flex items-center gap-1.5">
          <span className="size-2 rounded-full bg-emerald-500 animate-pulse" />
          Completed <strong className="text-foreground">{formatCount(stats.payouts_completed)}</strong>
        </span>
        <span className="text-muted-foreground/30">•</span>
        <span className="flex items-center gap-1.5">
          <span className="size-2 rounded-full bg-blue-500" />
          Global Workers <strong className="text-foreground">{formatCount(stats.global_workers)}</strong>
        </span>
        <span className="text-muted-foreground/30">•</span>
        <span className="flex items-center gap-1.5">
          <span className="size-2 rounded-full bg-primary" />
          Total Payouts <strong className="text-foreground">{stats.total_payouts.formatted}</strong>
        </span>
        <span className="text-muted-foreground/30">•</span>
        <span className="flex items-center gap-1.5">
          <span className="size-2 rounded-full bg-purple-500 animate-pulse" />
          Tasks Completed <strong className="text-foreground">{formatCount(stats.tasks_completed)}</strong>
        </span>
        <span className="text-muted-foreground/30">•</span>
        <span className="flex items-center gap-1.5">
          <span className="size-2 rounded-full bg-amber-500" />
          Active Pool <strong className="text-foreground">{stats.active_pool.formatted}</strong>
        </span>
      </div>
    </div>
  )
}
