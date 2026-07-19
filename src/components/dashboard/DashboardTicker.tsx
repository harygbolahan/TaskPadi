export function DashboardTicker() {
  return (
    <div className="w-full overflow-x-auto scrollbar-none py-2 px-4 bg-white dark:bg-card border border-border/50 rounded-2xl shadow-2xs">
      <div className="flex items-center gap-6 shrink-0 text-[10px] sm:text-xs font-semibold text-muted-foreground whitespace-nowrap">
        <span className="flex items-center gap-1.5">
          <span className="size-2 rounded-full bg-emerald-500 animate-pulse" />
          Completed <strong className="text-foreground">1,459,650</strong>
        </span>
        <span className="text-muted-foreground/30">•</span>
        <span className="flex items-center gap-1.5">
          <span className="size-2 rounded-full bg-blue-500" />
          Global Workers <strong className="text-foreground">490,553</strong>
        </span>
        <span className="text-muted-foreground/30">•</span>
        <span className="flex items-center gap-1.5">
          <span className="size-2 rounded-full bg-primary" />
          Total Payouts <strong className="text-foreground">₦389,760,173</strong>
        </span>
        <span className="text-muted-foreground/30">•</span>
        <span className="flex items-center gap-1.5">
          <span className="size-2 rounded-full bg-purple-500 animate-pulse" />
          Tasks Completed <strong className="text-foreground">1,459,650</strong>
        </span>
        <span className="text-muted-foreground/30">•</span>
        <span className="flex items-center gap-1.5">
          <span className="size-2 rounded-full bg-amber-500" />
          Active Pool <strong className="text-foreground">₦12,500,000</strong>
        </span>
      </div>
    </div>
  )
}
