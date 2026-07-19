import { Trophy } from "lucide-react"

import { Card } from "@/components/ui/Card"
import { Avatar, AvatarFallback } from "@/components/ui/Avatar"
import { LEADERBOARD_POSITION, LEADERBOARD_TOP_WORKERS } from "@/data/DashboardMock"
import { formatCurrency } from "@/lib/currency"
import { cn } from "@/lib/utils"

export function LeaderboardCard() {
  return (
    <Card className="group relative overflow-hidden rounded-3xl border-0 p-5.5 shadow-[0_4px_20px_-4px_rgba(0,0,0,0.05)] hover:shadow-[0_8px_30px_-6px_rgba(0,0,0,0.08)] transition-all duration-300 h-full flex flex-col justify-between before:absolute before:top-0 before:left-0 before:right-0 before:h-[2.5px] before:bg-gradient-to-r before:from-primary/50 before:via-emerald-400/30 before:to-transparent before:rounded-t-3xl">
      {/* Soft ambient background glow */}
      <div className="absolute -right-10 -top-10 size-36 rounded-full bg-primary/5 blur-2xl transition-all duration-300 group-hover:bg-primary/10 pointer-events-none" />

      <div>
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-3">
            <div className="flex size-10 items-center justify-center rounded-xl bg-primary/10 text-primary border-0 shadow-2xs transition-transform duration-300 group-hover:scale-105">
              <Trophy className="size-5 fill-primary/10 animate-pulse" />
            </div>
            <div>
              <h2 className="font-heading text-sm font-bold text-foreground">Leaderboard</h2>
              <p className="text-[10px] text-muted-foreground uppercase tracking-wider font-semibold">Top performers</p>
            </div>
          </div>
          <span className="text-[10px] font-bold text-primary bg-primary/10 px-2.5 py-1 rounded-full border-0 shadow-2xs">
            Rank #{LEADERBOARD_POSITION.rank}
          </span>
        </div>

        {/* Top 3 + current user list */}
        <div className="mt-4 flex flex-col gap-2">
          {LEADERBOARD_TOP_WORKERS.map((worker) => {
            const isUser = worker.isCurrentUser

            return (
              <div
                key={worker.rank}
                className={cn(
                  "flex items-center justify-between rounded-2xl p-2.5 transition-all duration-200 border-0",
                  isUser
                    ? "bg-primary/10 shadow-2xs"
                    : "hover:bg-muted/40"
                )}
              >
                <div className="flex items-center gap-3">
                  {/* Rank indicator */}
                  <div className="flex size-6 items-center justify-center text-xs font-bold text-muted-foreground shrink-0">
                    {worker.rank === 1 && <span className="text-amber-500 text-base drop-shadow-xs">🥇</span>}
                    {worker.rank === 2 && <span className="text-slate-400 text-base drop-shadow-xs">🥈</span>}
                    {worker.rank === 3 && <span className="text-amber-700 text-base drop-shadow-xs">🥉</span>}
                    {worker.rank > 3 && <span className="text-[10px] font-bold">#{worker.rank}</span>}
                  </div>

                  <Avatar size="sm" className="size-8 shrink-0 shadow-2xs">
                    <AvatarFallback
                      className={cn(
                        "font-bold text-[10px] text-white",
                        worker.rank === 1 && "bg-gradient-to-tr from-amber-600 to-amber-400",
                        worker.rank === 2 && "bg-gradient-to-tr from-slate-500 to-slate-300",
                        worker.rank === 3 && "bg-gradient-to-tr from-amber-800 to-amber-600",
                        worker.rank > 3 && "bg-primary/70"
                      )}
                    >
                      {worker.avatar}
                    </AvatarFallback>
                  </Avatar>

                  <div className="flex flex-col min-w-0">
                    <span className={cn("text-xs font-semibold text-foreground/90 truncate", isUser && "text-primary font-extrabold")}>
                      {worker.name} {isUser && "(You)"}
                    </span>
                    <span className="text-[9px] text-muted-foreground font-medium">
                      {worker.rank <= 3 ? "Pro Contributor" : "Active Worker"}
                    </span>
                  </div>
                </div>

                <div className="text-right shrink-0">
                  <span className="text-xs font-bold text-foreground font-heading">
                    {formatCurrency(worker.earnings)}
                  </span>
                </div>
              </div>
            )
          })}
        </div>
      </div>

      <div className="mt-4 text-center pt-3 border-t border-muted/30">
        <p className="text-[10px] text-muted-foreground">
          You are in the <strong className="text-primary font-bold">top {LEADERBOARD_POSITION.percentile}%</strong> of {LEADERBOARD_POSITION.totalWorkers.toLocaleString()} workers.
        </p>
      </div>
    </Card>
  )
}
