import type { LucideIcon } from "lucide-react"

import { Card } from "@/components/ui/Card"
import { cn } from "@/lib/utils"

export function OverviewCard({
  label,
  value,
  description,
  icon: Icon,
  tone = "success",
}: {
  label: string
  value: string
  description: string
  icon: LucideIcon
  tone?: "success" | "destructive"
}) {
  return (
    <Card className="rounded-2xl p-5">
      <div className="flex items-center justify-between">
        <p className="text-sm text-muted-foreground">{label}</p>
        <div
          className={cn(
            "flex size-8 items-center justify-center rounded-full",
            tone === "success" && "bg-success/10 text-success",
            tone === "destructive" && "bg-destructive/10 text-destructive"
          )}
        >
          <Icon className="size-4" />
        </div>
      </div>
      <p className="mt-3 text-2xl font-semibold">{value}</p>
      <p className="mt-1 text-xs text-muted-foreground">{description}</p>
    </Card>
  )
}
