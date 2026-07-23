import * as React from "react"
import { Link } from "react-router-dom"
import {
  Eye,
  EyeOff,
  TrendingUp,
  Lock,
  Sparkles,
  ClipboardList,
  CheckCircle2,
} from "lucide-react"

import { Avatar, AvatarFallback } from "@/components/ui/Avatar"
import { Button } from "@/components/ui/Button"

interface DashboardBalanceCardProps {
  balanceFormatted: string
  trendPercent?: number
  username?: string
  initials?: string
}

export function DashboardBalanceCard({
  balanceFormatted,
  trendPercent = 0,
  username = "you",
  initials = "?",
}: DashboardBalanceCardProps) {
  const [isBalanceVisible, setIsBalanceVisible] = React.useState(true)

  return (
    <div className="group relative flex h-full flex-col justify-between overflow-hidden rounded-3xl border-0 bg-card p-5.5 shadow-[0_4px_20px_-4px_rgba(0,0,0,0.05)] transition-all duration-300 before:absolute before:top-0 before:right-0 before:left-0 before:h-[2.5px] before:rounded-t-3xl before:bg-linear-to-r before:from-primary/50 before:via-emerald-400/30 before:to-transparent hover:shadow-[0_8px_30px_-6px_rgba(0,0,0,0.08)]">
      <div className="flex flex-col gap-4">
        {/* Balance Display Box */}
        <div className="relative flex min-h-[150px] flex-col justify-between overflow-hidden rounded-2xl border-0 bg-linear-to-br from-primary via-primary/95 to-primary/85 p-5 text-primary-foreground shadow-md shadow-primary/25">
          {/* Ambient glass glows */}
          <div className="pointer-events-none absolute -top-6 -right-6 size-36 rounded-full bg-white/15 blur-xl" />
          <div className="pointer-events-none absolute -bottom-10 -left-10 size-32 rounded-full bg-black/10 blur-xl" />

          <div className="z-10 flex items-center justify-between">
            <div className="flex items-center gap-2.5">
              <Avatar className="size-7 border-0 bg-white/20 text-white shadow-xs">
                <AvatarFallback className="text-[10px] font-bold">
                  {initials}
                </AvatarFallback>
              </Avatar>
              <span className="text-xs font-bold tracking-wide text-white">
                @{username}
              </span>
            </div>
            <button
              onClick={() => setIsBalanceVisible(!isBalanceVisible)}
              className="flex size-7 cursor-pointer items-center justify-center rounded-lg border-0 bg-white/15 text-white shadow-2xs backdrop-blur-md transition-all hover:bg-white/25 active:scale-95"
              title={isBalanceVisible ? "Hide balance" : "Show balance"}
            >
              {isBalanceVisible ? (
                <Eye className="size-3.5" />
              ) : (
                <EyeOff className="size-3.5" />
              )}
            </button>
          </div>

          <div className="z-10 my-2">
            <div className="flex items-center justify-between">
              <span className="w-fit rounded-full border-0 bg-white/15 px-2.5 py-0.5 text-[10px] font-bold tracking-wider text-white/90 uppercase shadow-2xs backdrop-blur-md">
                Total Balance
              </span>
              <span className="inline-flex items-center gap-1 rounded-full border-0 bg-white/20 px-2.5 py-0.5 text-[10px] font-bold text-white shadow-2xs backdrop-blur-md">
                <TrendingUp className="size-3" />
                {trendPercent >= 0 ? "+" : ""}
                {trendPercent}%
              </span>
            </div>
            <p className="mt-2.5 font-heading text-2xl font-extrabold tracking-tight text-white drop-shadow-xs sm:text-3xl">
              {isBalanceVisible ? balanceFormatted : "₦ ••••••"}
            </p>
          </div>
        </div>

        {/* Unified Quick Actions */}
        <div className="mt-0.5 grid w-full grid-cols-2 gap-2.5 sm:grid-cols-4">
          <Link to="/tasks" className="w-full">
            <Button
              variant="ghost"
              size="sm"
              className="h-9.5 w-full gap-1.5 rounded-xl border-0 bg-muted/40 text-xs font-bold text-foreground shadow-2xs transition-all hover:-translate-y-0.5 hover:bg-muted hover:shadow-xs"
            >
              <ClipboardList className="size-3.5 text-muted-foreground" />
              Tasks
            </Button>
          </Link>
          <Link to="/my-tasks" className="w-full">
            <Button
              variant="ghost"
              size="sm"
              className="h-9.5 w-full gap-1.5 rounded-xl border-0 bg-muted/40 text-xs font-bold text-foreground shadow-2xs transition-all hover:-translate-y-0.5 hover:bg-muted hover:shadow-xs"
            >
              <CheckCircle2 className="size-3.5 text-muted-foreground" />
              My Tasks
            </Button>
          </Link>
          <Link to="/wallet" className="w-full">
            <Button
              variant="ghost"
              size="sm"
              className="h-9.5 w-full gap-1.5 rounded-xl border-0 bg-muted/40 text-xs font-bold text-foreground shadow-2xs transition-all hover:-translate-y-0.5 hover:bg-muted hover:shadow-xs"
            >
              <Lock className="size-3.5 text-muted-foreground" />
              Withdraw
            </Button>
          </Link>
          <Link to="/profile" className="w-full">
            <Button
              variant="default"
              size="sm"
              className="h-9.5 w-full gap-1.5 rounded-xl border-0 bg-primary text-xs font-bold text-primary-foreground shadow-md shadow-primary/20 transition-all hover:-translate-y-0.5 hover:bg-primary/90 hover:shadow-lg hover:shadow-primary/30"
            >
              <Sparkles className="size-3.5" />
              Upgrade
            </Button>
          </Link>
        </div>
      </div>
    </div>
  )
}
