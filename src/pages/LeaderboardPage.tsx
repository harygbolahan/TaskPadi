import * as React from "react"
import { Loader2, RefreshCw, Trophy } from "lucide-react"

import { Button } from "@/components/ui/Button"
import { Card } from "@/components/ui/Card"
import { LeaderboardRow } from "@/components/dashboard/LeaderboardRow"
import { rewardsApi, type Leaderboard } from "@/lib/api/rewards"
import { ApiError } from "@/lib/apiClient"

export function LeaderboardPage() {
  const [leaderboard, setLeaderboard] = React.useState<Leaderboard | null>(null)
  const [loading, setLoading] = React.useState(true)
  const [error, setError] = React.useState<string | null>(null)

  const load = React.useCallback(() => {
    setLoading(true)
    setError(null)
    rewardsApi
      .getLeaderboard()
      .then(setLeaderboard)
      .catch((err) =>
        setError(
          err instanceof ApiError
            ? err.message
            : "Couldn't load the leaderboard. Please try again."
        )
      )
      .finally(() => setLoading(false))
  }, [])

  React.useEffect(() => {
    load()
  }, [load])

  if (loading) {
    return (
      <div className="flex min-h-[60vh] items-center justify-center">
        <Loader2 className="size-6 animate-spin text-muted-foreground" />
      </div>
    )
  }

  if (error || !leaderboard) {
    return (
      <div className="mx-auto flex min-h-[60vh] w-full max-w-2xl flex-col items-center justify-center gap-3 p-4 text-center">
        <p className="text-sm text-muted-foreground">
          {error ?? "Leaderboard unavailable."}
        </p>
        <Button size="sm" onClick={load} className="gap-1.5 rounded-xl">
          <RefreshCw className="size-3.5" /> Retry
        </Button>
      </div>
    )
  }

  const { top, me } = leaderboard
  const userInList = top.some((w) => w.is_current_user)

  return (
    <div className="mx-auto flex w-full max-w-2xl flex-col gap-5 p-4 sm:p-6">
      <div className="flex items-center gap-3">
        <div className="flex size-11 items-center justify-center rounded-xl bg-primary/10 text-primary">
          <Trophy className="size-5" />
        </div>
        <div>
          <h1 className="font-heading text-lg font-extrabold text-foreground">
            Leaderboard
          </h1>
          <p className="text-xs text-muted-foreground">
            Top earners on Taskpadi
          </p>
        </div>
      </div>

      {/* Your standing */}
      <Card className="rounded-3xl border-0 bg-primary/10 p-5 shadow-none">
        <div className="flex items-center justify-between">
          <div>
            <p className="text-[10px] font-semibold tracking-wider text-muted-foreground uppercase">
              Your rank
            </p>
            <p className="font-heading text-2xl font-extrabold text-primary">
              #{me.rank}
            </p>
          </div>
          <div className="text-right">
            <p className="text-[10px] font-semibold tracking-wider text-muted-foreground uppercase">
              Your earnings
            </p>
            <p className="font-heading text-lg font-bold text-foreground">
              {me.earnings.formatted}
            </p>
          </div>
        </div>
        <p className="mt-3 text-xs text-muted-foreground">
          You are in the{" "}
          <strong className="font-bold text-primary">top {me.percentile}%</strong>{" "}
          of {me.total_workers.toLocaleString()} workers.
        </p>
      </Card>

      <Card className="rounded-3xl border-0 p-3 shadow-[0_4px_20px_-4px_rgba(0,0,0,0.05)] sm:p-4">
        {top.length === 0 ? (
          <p className="py-8 text-center text-sm text-muted-foreground">
            No rankings yet. Complete tasks to get on the board.
          </p>
        ) : (
          <div className="flex flex-col gap-1.5">
            {top.map((worker) => (
              <LeaderboardRow key={worker.rank} worker={worker} />
            ))}
          </div>
        )}

        {!userInList && top.length > 0 && (
          <div className="mt-3 border-t border-muted/30 pt-3">
            <LeaderboardRow
              worker={{
                rank: me.rank,
                username: "You",
                avatar_url: null,
                level: 0,
                earnings: me.earnings,
                is_current_user: true,
              }}
            />
          </div>
        )}
      </Card>
    </div>
  )
}
