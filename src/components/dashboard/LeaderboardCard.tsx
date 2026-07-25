import { Trophy } from "lucide-react"

import { Card } from "@/components/ui/Card"
import { Avatar, AvatarFallback } from "@/components/ui/Avatar"
import type { Leaderboard } from "@/lib/api/rewards"
import { cn } from "@/lib/utils"

function initialsFor(username: string | null): string {
  if (!username) return "?"
  return username.slice(0, 2).toUpperCase()
}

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
          {topFive.map((worker) => {
            const isUser = worker.is_current_user

            return (
              <div
                key={worker.rank}
                className={cn(
                  "flex items-center justify-between rounded-2xl border-0 p-2.5 transition-all duration-200",
                  isUser ? "bg-primary/10 shadow-2xs" : "hover:bg-muted/40"
                )}
              >
                <div className="flex items-center gap-3">
                  {/* Rank indicator */}
                  <div className="flex size-6 shrink-0 items-center justify-center text-xs font-bold text-muted-foreground">
                    {worker.rank === 1 && (
                      <span className="text-base text-amber-500 drop-shadow-xs">
                        🥇
                      </span>
                    )}
                    {worker.rank === 2 && (
                      <span className="text-base text-slate-400 drop-shadow-xs">
                        🥈
                      </span>
                    )}
                    {worker.rank === 3 && (
                      <span className="text-base text-amber-700 drop-shadow-xs">
                        🥉
                      </span>
                    )}
                    {worker.rank > 3 && (
                      <span className="text-[10px] font-bold">
                        #{worker.rank}
                      </span>
                    )}
                  </div>

                  <Avatar size="sm" className="size-8 shrink-0 shadow-2xs">
                    <AvatarFallback
                      className={cn(
                        "text-[10px] font-bold text-white",
                        worker.rank === 1 &&
                          "bg-linear-to-tr from-amber-600 to-amber-400",
                        worker.rank === 2 &&
                          "bg-linear-to-tr from-slate-500 to-slate-300",
                        worker.rank === 3 &&
                          "bg-linear-to-tr from-amber-800 to-amber-600",
                        worker.rank > 3 && "bg-primary/70"
                      )}
                    >
                      {initialsFor(worker.username)}
                    </AvatarFallback>
                  </Avatar>

                  <div className="flex min-w-0 flex-col">
                    <span
                      className={cn(
                        "truncate text-xs font-semibold text-foreground/90",
                        isUser && "font-extrabold text-primary"
                      )}
                    >
                      {worker.username ?? "Anonymous"} {isUser && "(You)"}
                    </span>
                    <span className="text-[9px] font-medium text-muted-foreground">
                      {worker.rank <= 3 ? "Pro Contributor" : "Active Worker"}
                    </span>
                  </div>
                </div>

                <div className="shrink-0 text-right">
                  <span className="font-heading text-xs font-bold text-foreground">
                    {worker.earnings.formatted}
                  </span>
                </div>
              </div>
            )
          })}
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
      </div>
    </Card>
  )
}
