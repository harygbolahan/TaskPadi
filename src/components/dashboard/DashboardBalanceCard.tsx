import * as React from "react"
import { Link } from "react-router-dom"
import { Eye, EyeOff, TrendingUp, Lock, Sparkles, ClipboardList, CheckCircle2 } from "lucide-react"

import { Avatar, AvatarFallback } from "@/components/ui/Avatar"
import { Button } from "@/components/ui/Button"
import { formatCurrency } from "@/lib/currency"

interface DashboardBalanceCardProps {
  balance: number
  trendPercent?: number
  username?: string
}

export function DashboardBalanceCard({
  balance,
  trendPercent = 12.5,
  username = "jamie_doe",
}: DashboardBalanceCardProps) {
  const [isBalanceVisible, setIsBalanceVisible] = React.useState(true)

  return (
    <div className="group relative overflow-hidden flex flex-col justify-between rounded-3xl bg-card border-0 p-5.5 shadow-[0_4px_20px_-4px_rgba(0,0,0,0.05)] hover:shadow-[0_8px_30px_-6px_rgba(0,0,0,0.08)] transition-all duration-300 h-full before:absolute before:top-0 before:left-0 before:right-0 before:h-[2.5px] before:bg-gradient-to-r before:from-primary/50 before:via-emerald-400/30 before:to-transparent before:rounded-t-3xl">
      <div className="flex flex-col gap-4">
        {/* Balance Display Box */}
        <div className="relative overflow-hidden bg-gradient-to-br from-primary via-primary/95 to-primary/85 text-primary-foreground p-5 rounded-2xl min-h-[150px] flex flex-col justify-between shadow-md shadow-primary/25 border-0">
          {/* Ambient glass glows */}
          <div className="absolute -right-6 -top-6 size-36 rounded-full bg-white/15 blur-xl pointer-events-none" />
          <div className="absolute -left-10 -bottom-10 size-32 rounded-full bg-black/10 blur-xl pointer-events-none" />

          <div className="flex items-center justify-between z-10">
            <div className="flex items-center gap-2.5">
              <Avatar className="size-7 bg-white/20 border-0 text-white shadow-xs">
                <AvatarFallback className="text-[10px] font-bold">JD</AvatarFallback>
              </Avatar>
              <span className="text-xs font-bold text-white tracking-wide">@{username}</span>
            </div>
            <button
              onClick={() => setIsBalanceVisible(!isBalanceVisible)}
              className="size-7 flex items-center justify-center rounded-lg bg-white/15 backdrop-blur-md border-0 text-white hover:bg-white/25 active:scale-95 transition-all cursor-pointer shadow-2xs"
              title={isBalanceVisible ? "Hide balance" : "Show balance"}
            >
              {isBalanceVisible ? <Eye className="size-3.5" /> : <EyeOff className="size-3.5" />}
            </button>
          </div>

          <div className="my-2 z-10">
            <div className="flex items-center justify-between">
              <span className="text-[10px] font-bold uppercase tracking-wider text-white/90 bg-white/15 backdrop-blur-md border-0 px-2.5 py-0.5 rounded-full w-fit shadow-2xs">
                Total Balance
              </span>
              <span className="inline-flex items-center gap-1 text-[10px] font-bold px-2.5 py-0.5 rounded-full bg-white/20 backdrop-blur-md text-white border-0 shadow-2xs">
                <TrendingUp className="size-3" />
                +{trendPercent}%
              </span>
            </div>
            <p className="text-2xl sm:text-3xl font-extrabold tracking-tight font-heading text-white mt-2.5 drop-shadow-xs">
              {isBalanceVisible ? formatCurrency(balance) : "₦ ••••••"}
            </p>
          </div>
        </div>

        {/* Unified Quick Actions */}
        <div className="grid grid-cols-2 sm:grid-cols-4 gap-2.5 w-full mt-0.5">
          <Link to="/tasks" className="w-full">
            <Button variant="ghost" size="sm" className="w-full h-9.5 rounded-xl border-0 bg-muted/40 hover:bg-muted text-foreground text-xs font-bold gap-1.5 shadow-2xs hover:shadow-xs hover:-translate-y-0.5 transition-all">
              <ClipboardList className="size-3.5 text-muted-foreground" />
              Tasks
            </Button>
          </Link>
          <Link to="/my-tasks" className="w-full">
            <Button variant="ghost" size="sm" className="w-full h-9.5 rounded-xl border-0 bg-muted/40 hover:bg-muted text-foreground text-xs font-bold gap-1.5 shadow-2xs hover:shadow-xs hover:-translate-y-0.5 transition-all">
              <CheckCircle2 className="size-3.5 text-muted-foreground" />
              My Tasks
            </Button>
          </Link>
          <Link to="/wallet" className="w-full">
            <Button variant="ghost" size="sm" className="w-full h-9.5 rounded-xl border-0 bg-muted/40 hover:bg-muted text-foreground text-xs font-bold gap-1.5 shadow-2xs hover:shadow-xs hover:-translate-y-0.5 transition-all">
              <Lock className="size-3.5 text-muted-foreground" />
              Withdraw
            </Button>
          </Link>
          <Link to="/profile" className="w-full">
            <Button variant="default" size="sm" className="w-full h-9.5 rounded-xl bg-primary text-primary-foreground hover:bg-primary/90 text-xs font-bold gap-1.5 shadow-md shadow-primary/20 hover:shadow-lg hover:shadow-primary/30 hover:-translate-y-0.5 border-0 transition-all">
              <Sparkles className="size-3.5" />
              Upgrade
            </Button>
          </Link>
        </div>
      </div>
    </div>
  )
}
