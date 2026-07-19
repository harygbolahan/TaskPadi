import type { LucideIcon } from "lucide-react"
import { TrendingUp, TrendingDown } from "lucide-react"

import { Card } from "@/components/ui/Card"
import { cn } from "@/lib/utils"

type StatCardVariant = "default" | "primary" | "dark"

export function StatCard({
  label,
  value,
  icon: Icon,
  variant = "default",
  trend,
  trendLabel = "vs last period",
}: {
  label: string
  value: string
  icon: LucideIcon
  variant?: StatCardVariant
  trend?: number
  trendLabel?: string
}) {
  const isPositive = trend !== undefined && trend >= 0
  const trendFormatted =
    trend !== undefined ? `${isPositive ? "+" : ""}${trend}%` : null

  return (
    <Card
      className={cn(
        "relative overflow-hidden rounded-2xl border border-border/50 p-4 transition-all duration-300 hover:-translate-y-1 hover:border-primary/30 hover:shadow-lg sm:p-5",
        variant === "primary" &&
          "border-transparent bg-linear-to-br from-primary to-primary/80 text-primary-foreground hover:border-transparent hover:shadow-primary/20",
        variant === "dark" &&
          "border-white/5 bg-neutral-950 text-white hover:border-primary/40 hover:shadow-black/40"
      )}
    >
      <div className="flex items-center justify-between">
        <p
          className={cn(
            "text-xs font-semibold tracking-wider text-muted-foreground uppercase",
            variant === "primary" && "text-primary-foreground/80",
            variant === "dark" && "text-neutral-400"
          )}
        >
          {label}
        </p>
        <div
          className={cn(
            "flex size-9 items-center justify-center rounded-xl transition-transform duration-300 group-hover/card:scale-110",
            variant === "default" &&
              "bg-primary/10 text-primary shadow-xs shadow-primary/5",
            variant === "primary" &&
              "bg-primary-foreground/15 text-primary-foreground",
            variant === "dark" && "border border-white/10 bg-white/5 text-white"
          )}
        >
          <Icon className="size-4.5" />
        </div>
      </div>

      <div className="mt-4 flex flex-col gap-1">
        <p className="font-heading text-2xl font-bold tracking-tight">
          {value}
        </p>

        {trendFormatted && (
          <div className="mt-1 flex items-center gap-1.5">
            <span
              className={cn(
                "inline-flex items-center gap-0.5 rounded-full px-1.5 py-0.5 text-[10px] font-bold",
                isPositive
                  ? "bg-emerald-500/10 text-emerald-500 dark:bg-emerald-500/20"
                  : "bg-rose-500/10 text-rose-500 dark:bg-rose-500/20",
                variant === "primary" &&
                  (isPositive
                    ? "bg-white/25 text-white"
                    : "bg-white/20 text-white/90")
              )}
            >
              {isPositive ? (
                <TrendingUp className="size-3" />
              ) : (
                <TrendingDown className="size-3" />
              )}
              {trendFormatted}
            </span>
            <span
              className={cn(
                "text-[10px] text-muted-foreground",
                variant === "primary" && "text-primary-foreground/70",
                variant === "dark" && "text-neutral-500"
              )}
            >
              {trendLabel}
            </span>
          </div>
        )}
      </div>
    </Card>
  )
}
