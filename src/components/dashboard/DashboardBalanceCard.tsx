import * as React from "react"
import { Link } from "react-router-dom"
import {
  Eye,
  EyeOff,
  TrendingUp,
  Lock,
  CheckCircle2,
  ChevronLeft,
  ChevronRight,
} from "lucide-react"

import { Avatar, AvatarFallback } from "@/components/ui/Avatar"
import { Button } from "@/components/ui/Button"
import type { WalletSummary } from "@/lib/api/auth"

interface DashboardBalanceCardProps {
  wallet?: WalletSummary | null
  balanceFormatted?: string
  availableFormatted?: string
  pendingFormatted?: string
  bonusFormatted?: string
  trendPercent?: number
  username?: string
  initials?: string
}

export function DashboardBalanceCard({
  wallet,
  balanceFormatted,
  availableFormatted,
  pendingFormatted,
  bonusFormatted,
  trendPercent = 0,
  username = "you",
  initials = "?",
}: DashboardBalanceCardProps) {
  const [isBalanceVisible, setIsBalanceVisible] = React.useState(true)
  const [currentSlide, setCurrentSlide] = React.useState(0)

  const available = availableFormatted ?? wallet?.available?.formatted ?? "₦0.00"
  const pending = pendingFormatted ?? wallet?.pending?.formatted ?? "₦0.00"
  const bonus = bonusFormatted ?? wallet?.bonus?.formatted ?? "₦0.00"
  const total =
    balanceFormatted ??
    wallet?.lifetime_earned?.formatted ??
    (wallet
      ? `₦${((wallet.available.kobo + wallet.pending.kobo + wallet.bonus.kobo) / 100).toLocaleString("en-NG", { minimumFractionDigits: 2, maximumFractionDigits: 2 })}`
      : "—")

  const slides = React.useMemo(
    () => [
      {
        id: "total",
        label: "Total Balance",
        amount: total,
        badgeColor: "border-emerald-500/30 bg-emerald-500/10 text-emerald-400",
        subtitle: "Combined lifetime earnings & rewards",
        showTrend: true,
      },
      {
        id: "available",
        label: "Available Balance",
        amount: available,
        badgeColor: "border-emerald-500/30 bg-emerald-500/10 text-emerald-400",
        subtitle: "Ready for immediate payout",
        showTrend: false,
      },
      {
        id: "pending",
        label: "Pending Earnings",
        amount: pending,
        badgeColor: "border-amber-500/30 bg-amber-500/10 text-amber-400",
        subtitle: "Under advertiser verification",
        showTrend: false,
      },
      {
        id: "bonus",
        label: "Bonus Rewards",
        amount: bonus,
        badgeColor: "border-purple-500/30 bg-purple-500/10 text-purple-400",
        subtitle: "Streaks & referral bonuses",
        showTrend: false,
      },
    ],
    [total, available, pending, bonus]
  )

  const nextSlide = () => setCurrentSlide((prev) => (prev + 1) % slides.length)
  const prevSlide = () => setCurrentSlide((prev) => (prev - 1 + slides.length) % slides.length)
  const activeSlideData = slides[currentSlide]

  return (
    <div className="group relative flex flex-col justify-between overflow-hidden rounded-3xl border border-emerald-900/30 bg-linear-to-br from-[#0B130E] via-[#081710] to-[#040D08] p-5 sm:p-5.5 text-white shadow-xl transition-all duration-300 before:absolute before:top-0 before:right-0 before:left-0 before:h-0.75 before:rounded-t-3xl before:bg-linear-to-r before:from-emerald-500 before:via-emerald-400 before:to-emerald-600/30 hover:shadow-2xl hover:shadow-emerald-950/40">
      {/* Dark emerald ambient glows */}
      <div className="pointer-events-none absolute -top-12 -right-12 size-48 rounded-full bg-emerald-500/10 blur-3xl transition-all duration-300 group-hover:bg-emerald-500/15" />
      <div className="pointer-events-none absolute -bottom-10 -left-10 size-40 rounded-full bg-emerald-950/40 blur-2xl" />

      {/* Top Header: User Info & Balance Toggle */}
      <div className="relative z-10 flex items-center justify-between">
        <div className="flex items-center gap-2.5">
          <Avatar className="size-8 border border-emerald-500/30 bg-emerald-500/20 text-emerald-300 shadow-xs">
            <AvatarFallback className="text-xs font-bold text-emerald-300">
              {initials}
            </AvatarFallback>
          </Avatar>
          <span className="text-xs font-bold tracking-wide text-white">
            @{username}
          </span>
        </div>
        <button
          onClick={() => setIsBalanceVisible(!isBalanceVisible)}
          className="flex size-8 cursor-pointer items-center justify-center rounded-xl border border-emerald-500/30 bg-emerald-500/10 text-emerald-400 shadow-2xs backdrop-blur-md transition-all hover:bg-emerald-500/20 active:scale-95"
          title={isBalanceVisible ? "Hide balance" : "Show balance"}
        >
          {isBalanceVisible ? (
            <Eye className="size-4" />
          ) : (
            <EyeOff className="size-4" />
          )}
        </button>
      </div>

      {/* Middle Section: Balance Slider */}
      <div className="relative z-10 my-4 flex flex-col gap-2">
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-2">
            <span
              className={`w-fit rounded-full border px-2.5 py-0.5 text-[10px] font-bold tracking-wider uppercase shadow-2xs backdrop-blur-md transition-colors ${activeSlideData.badgeColor}`}
            >
              {activeSlideData.label}
            </span>
            {activeSlideData.showTrend && (
              <span className="inline-flex items-center gap-1 rounded-full border border-emerald-500/30 bg-emerald-500/15 px-2.5 py-0.5 text-[10px] font-bold text-emerald-400 shadow-2xs backdrop-blur-md">
                <TrendingUp className="size-3" />
                {trendPercent >= 0 ? "+" : ""}
                {trendPercent}%
              </span>
            )}
          </div>

          {/* Slider Navigation Dots & Controls */}
          <div className="flex items-center gap-1">
            <button
              onClick={prevSlide}
              className="flex size-6 cursor-pointer items-center justify-center rounded-lg border border-white/10 bg-white/5 text-white/70 transition-all hover:bg-white/15 hover:text-white active:scale-95"
              title="Previous balance"
            >
              <ChevronLeft className="size-3.5" />
            </button>

            <div className="flex items-center gap-1 px-1">
              {slides.map((slide, idx) => (
                <button
                  key={slide.id}
                  onClick={() => setCurrentSlide(idx)}
                  className={`cursor-pointer rounded-full transition-all ${
                    idx === currentSlide
                      ? "h-1.5 w-4 bg-emerald-400"
                      : "size-1.5 bg-white/20 hover:bg-white/40"
                  }`}
                  title={slide.label}
                />
              ))}
            </div>

            <button
              onClick={nextSlide}
              className="flex size-6 cursor-pointer items-center justify-center rounded-lg border border-white/10 bg-white/5 text-white/70 transition-all hover:bg-white/15 hover:text-white active:scale-95"
              title="Next balance"
            >
              <ChevronRight className="size-3.5" />
            </button>
          </div>
        </div>

        {/* Slide Display */}
        <div className="mt-1 flex flex-col gap-0.5">
          <p className="font-heading text-3xl font-extrabold tracking-tight text-white drop-shadow-xs sm:text-4xl">
            {isBalanceVisible ? activeSlideData.amount : "₦ ••••••"}
          </p>
          <p className="text-[11px] font-medium text-slate-400">
            {activeSlideData.subtitle}
          </p>
        </div>
      </div>

      {/* Bottom Quick Action Buttons: Only My Tasks and Withdraw */}
      <div className="relative z-10 mt-2 grid w-full grid-cols-2 gap-2.5">
        <Link to="/my-tasks" className="w-full">
          <Button
            variant="ghost"
            size="sm"
            className="h-10 w-full cursor-pointer gap-2 rounded-xl border border-white/10 bg-white/5 text-xs font-bold text-white shadow-2xs backdrop-blur-md transition-all hover:-translate-y-0.5 hover:border-white/20 hover:bg-white/10 hover:text-white"
          >
            <CheckCircle2 className="size-4 text-emerald-400" />
            My Tasks
          </Button>
        </Link>
        <Link to="/withdrawals" className="w-full">
          <Button
            variant="default"
            size="sm"
            className="h-10 w-full cursor-pointer gap-2 rounded-xl border-0 bg-emerald-500 text-xs font-extrabold text-neutral-950 shadow-md shadow-emerald-500/20 transition-all hover:-translate-y-0.5 hover:bg-emerald-400 hover:shadow-lg hover:shadow-emerald-500/30"
          >
            <Lock className="size-4" />
            Withdraw
          </Button>
        </Link>
      </div>
    </div>
  )
}


