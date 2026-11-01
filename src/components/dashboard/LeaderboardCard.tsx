import { ArrowRight, Trophy } from "lucide-react"
import { Link } from "react-router-dom"

import { Card } from "@/components/ui/Card"
import { LeaderboardRow } from "@/components/dashboard/LeaderboardRow"
import type { Leaderboard } from "@/lib/api/rewards"

interface LeaderboardCardProps {
  leaderboard: Leaderboard
}

export function LeaderboardCard({ leaderboard }: LeaderboardCardProps) {
  const { top, me } = leaderboard
  const topFive = top.slice(0, 5)

  return (
    <Card className="group relative flex h-full flex-col justify-between overflow-hidden rounded-3xl border-0 p-5.5 shadow-[0_4px_20px_-4px_rgba(0,0,0,0.05)] transition-all duration-300 before:absolute before:top-0 before:right-0 before:left-0 before:h-[2.5px] before:rounded-t-3xl before:bg-linear-to-r before:from-primary/50 before:via-emerald-400/30 before:to-transparent hover:shadow-[0_8px_30px_-6px_rgba(0,0,0,0.08)]">
      {/* Soft ambient background glow */}
      <div className="pointer-events-none absolute -top-10 -right-10 size-36 rounded-full bg-primary/5 blur-2xl transition-all duration-300 group-hover:bg-primary/10" />

      <div>
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-3">
            <div className="flex size-10 items-center justify-center rounded-xl border-0 bg-primary/10 text-primary shadow-2xs transition-transform duration-300 group-hover:scale-105">
              <Trophy className="size-5 animate-pulse fill-primary/10" />
            </div>
            <div>
              <h2 className="font-heading text-sm font-bold text-foreground">
                Leaderboard
              </h2>
              <p className="text-[10px] font-semibold tracking-wider text-muted-foreground uppercase">
                Top performers
              </p>
            </div>
          </div>
          <span className="rounded-full border-0 bg-primary/10 px-2.5 py-1 text-[10px] font-bold text-primary shadow-2xs">
            Rank #{me.rank}
          </span>
        </div>

        {/* Top workers list (Top 5) */}
        <div className="mt-4 flex flex-col gap-2">
          {topFive.map((worker) => (
            <LeaderboardRow key={worker.rank} worker={worker} />
          ))}
        </div>
      </div>

      <div className="mt-4 border-t border-muted/30 pt-3 text-center">
        <p className="text-[10px] text-muted-foreground">
          You are in the{" "}
          <strong className="font-bold text-primary">
            top {me.percentile}%
          </strong>{" "}
          of {me.total_workers.toLocaleString()} workers.
        </p>
        <Link
          to="/leaderboard"
          className="mt-2 inline-flex items-center gap-1 text-[11px] font-bold text-primary hover:underline"
        >
          View full leaderboard <ArrowRight className="size-3" />
        </Link>
      </div>
    </Card>
  )
}
