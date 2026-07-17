import { Flame } from "lucide-react"

import { Card } from "@/components/ui/Card"
import { Progress } from "@/components/ui/Progress"
import { DAILY_CHALLENGE } from "@/data/DashboardMock"
import { formatCurrency } from "@/lib/currency"

export function DailyChallengeCard() {
  const percent = Math.round((DAILY_CHALLENGE.progress / DAILY_CHALLENGE.goal) * 100)

  return (
    <Card className="rounded-2xl p-5">
      <div className="flex items-center gap-2">
        <div className="flex size-8 items-center justify-center rounded-full bg-primary/10 text-primary">
          <Flame className="size-4" />
        </div>
        <h2 className="font-heading text-base font-medium">Daily challenge</h2>
      </div>

      <p className="mt-3 text-sm text-muted-foreground">{DAILY_CHALLENGE.title}</p>

      <Progress value={percent} className="mt-3" />

      <div className="mt-2 flex items-center justify-between text-xs text-muted-foreground">
        <span>
          {DAILY_CHALLENGE.progress}/{DAILY_CHALLENGE.goal} tasks
        </span>
        <span>+{formatCurrency(DAILY_CHALLENGE.reward)} bonus</span>
      </div>
    </Card>
  )
}
