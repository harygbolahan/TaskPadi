import type { LucideIcon } from "lucide-react"

import { Card } from "@/components/ui/Card"
import { cn } from "@/lib/utils"

type StatCardVariant = "default" | "primary" | "dark"

export function StatCard({
  label,
  value,
  icon: Icon,
  variant = "default",
}: {
  label: string
  value: string
  icon: LucideIcon
  variant?: StatCardVariant
}) {
  return (
    <Card
      className={cn(
        "rounded-2xl p-5",
        variant === "primary" && "bg-primary text-primary-foreground",
        variant === "dark" && "bg-neutral-950 text-white"
      )}
    >
      <div className="flex items-center justify-between">
        <p
          className={cn(
            "text-sm text-muted-foreground",
            variant === "primary" && "text-primary-foreground/80",
            variant === "dark" && "text-neutral-400"
          )}
        >
          {label}
        </p>
        <div
          className={cn(
            "flex size-8 items-center justify-center rounded-full bg-primary/10 text-primary",
            variant === "primary" && "bg-primary-foreground/15 text-primary-foreground",
            variant === "dark" && "bg-primary/20 text-primary"
          )}
        >
          <Icon className="size-4" />
        </div>
      </div>
      <p className="mt-3 text-2xl font-semibold">{value}</p>
    </Card>
  )
}
