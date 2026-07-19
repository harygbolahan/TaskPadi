import type { LucideIcon } from "lucide-react"
import { TrendingUp, TrendingDown } from "lucide-react"

import { Card } from "@/components/ui/Card"
import { cn } from "@/lib/utils"

export function OverviewCard({
  label,
  value,
  description,
  icon: Icon,
  tone = "success",
  trend,
}: {
  label: string
  value: string
  description: string
  icon: LucideIcon
  tone?: "success" | "destructive" | "warning" | "info"
  trend?: number
}) {
  const isPositive = trend !== undefined && trend >= 0
  const trendFormatted = trend !== undefined ? `${isPositive ? "+" : ""}${trend}%` : null

  return (
    <Card className="group/card relative overflow-hidden rounded-2xl border border-border/50 p-4 sm:p-5 transition-all duration-300 hover:-translate-y-1 hover:shadow-lg hover:border-primary/20">
      <div className="flex items-center justify-between">
        <p className="text-xs font-semibold uppercase tracking-wider text-muted-foreground">{label}</p>
        <div
          className={cn(
            "flex size-9 items-center justify-center rounded-xl transition-all duration-300 group-hover/card:scale-110",
            tone === "success" && "bg-success/10 text-success shadow-xs shadow-success/10",
            tone === "destructive" && "bg-destructive/10 text-destructive shadow-xs shadow-destructive/10",
            tone === "warning" && "bg-warning/10 text-warning shadow-xs shadow-warning/10",
            tone === "info" && "bg-info/10 text-info shadow-xs shadow-info/10"
          )}
        >
          <Icon className="size-4.5" />
        </div>
      </div>
      <p className="mt-4 text-2xl font-bold tracking-tight font-heading">{value}</p>
      
      <div className="mt-1.5 flex items-center justify-between gap-2">
        <p className="text-xs text-muted-foreground truncate">{description}</p>
        {trendFormatted && (
          <span
            className={cn(
              "inline-flex items-center gap-0.5 rounded-full px-1.5 py-0.5 text-[9px] font-bold shrink-0",
              isPositive
                ? "bg-emerald-500/10 text-emerald-500 dark:bg-emerald-500/20"
                : "bg-rose-500/10 text-rose-500 dark:bg-rose-500/20"
            )}
          >
            {isPositive ? (
              <TrendingUp className="size-2.5" />
            ) : (
              <TrendingDown className="size-2.5" />
            )}
            {trendFormatted}
          </span>
        )}
      </div>
    </Card>
  )
}
