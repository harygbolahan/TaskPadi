import { Trophy } from "lucide-react"

import { Card } from "@/components/ui/Card"
import { LEADERBOARD_POSITION } from "@/data/DashboardMock"

export function LeaderboardCard() {
  return (
    <Card className="rounded-2xl p-5">
      <div className="flex items-center gap-2">
        <div className="flex size-8 items-center justify-center rounded-full bg-primary/10 text-primary">
          <Trophy className="size-4" />
        </div>
        <h2 className="font-heading text-base font-medium">Leaderboard position</h2>
      </div>

      <p className="mt-4 text-3xl font-semibold">#{LEADERBOARD_POSITION.rank}</p>
      <p className="mt-1 text-sm text-muted-foreground">
        Top {LEADERBOARD_POSITION.percentile}% of {LEADERBOARD_POSITION.totalWorkers.toLocaleString()}{" "}
        workers
      </p>
    </Card>
  )
}
