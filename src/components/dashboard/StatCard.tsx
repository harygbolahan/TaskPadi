import type { LucideIcon } from "lucide-react"

import { Card } from "@/components/ui/Card"
import { cn } from "@/lib/utils"

export function StatCard({
  label,
  value,
  icon: Icon,
  highlighted,
}: {
  label: string
  value: string
  icon: LucideIcon
  highlighted?: boolean
}) {
  return (
    <Card
      className={cn(
        "rounded-2xl p-5",
        highlighted && "bg-primary text-primary-foreground"
      )}
    >
      <div className="flex items-center justify-between">
        <p
          className={cn(
            "text-sm text-muted-foreground",
            highlighted && "text-primary-foreground/80"
          )}
        >
          {label}
        </p>
        <div
          className={cn(
            "flex size-8 items-center justify-center rounded-full bg-primary/10 text-primary",
            highlighted && "bg-primary-foreground/15 text-primary-foreground"
          )}
        >
          <Icon className="size-4" />
        </div>
      </div>
      <p className="mt-3 text-2xl font-semibold">{value}</p>
    </Card>
  )
}
