import { Avatar, AvatarFallback } from "@/components/ui/Avatar"
import type { LeaderboardEntry } from "@/lib/api/rewards"
import { cn } from "@/lib/utils"

function initialsFor(username: string | null): string {
  if (!username) return "?"
  return username.slice(0, 2).toUpperCase()
}

export function LeaderboardRow({ worker }: { worker: LeaderboardEntry }) {
  const isUser = worker.is_current_user

  return (
    <div
      className={cn(
        "flex items-center justify-between rounded-2xl border-0 p-2.5 transition-all duration-200",
        isUser ? "bg-primary/10 shadow-2xs" : "hover:bg-muted/40"
      )}
    >
      <div className="flex min-w-0 items-center gap-3">
        {/* Rank indicator */}
        <div className="flex size-6 shrink-0 items-center justify-center text-xs font-bold text-muted-foreground">
          {worker.rank === 1 && (
            <span className="text-base text-amber-500 drop-shadow-xs">🥇</span>
          )}
          {worker.rank === 2 && (
            <span className="text-base text-slate-400 drop-shadow-xs">🥈</span>
          )}
          {worker.rank === 3 && (
            <span className="text-base text-amber-700 drop-shadow-xs">🥉</span>
          )}
          {worker.rank > 3 && (
            <span className="text-[10px] font-bold">#{worker.rank}</span>
          )}
        </div>

        <Avatar size="sm" className="size-8 shrink-0 shadow-2xs">
          <AvatarFallback
            className={cn(
              "text-[10px] font-bold text-white",
              worker.rank === 1 && "bg-linear-to-tr from-amber-600 to-amber-400",
              worker.rank === 2 && "bg-linear-to-tr from-slate-500 to-slate-300",
              worker.rank === 3 && "bg-linear-to-tr from-amber-800 to-amber-600",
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
}
