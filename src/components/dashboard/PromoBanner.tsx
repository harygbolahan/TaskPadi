import { Link } from "react-router-dom"
import { Gift, ArrowRight, Sparkles } from "lucide-react"

import { Button } from "@/components/ui/Button"
import { Card } from "@/components/ui/Card"

export function PromoBanner() {
  return (
    <Card className="relative flex flex-col items-start gap-4 overflow-hidden rounded-2xl border border-white/5 bg-linear-to-r from-neutral-900 via-neutral-950 to-neutral-900 p-6 text-white shadow-xl shadow-black/20 sm:flex-row sm:items-center sm:justify-between">
      {/* Decorative glass glow overlay */}
      <div className="pointer-events-none absolute top-0 right-0 size-72 translate-x-1/4 -translate-y-1/2 rounded-full bg-primary/10 blur-3xl" />
      <div className="pointer-events-none absolute bottom-0 left-1/3 size-40 translate-y-1/2 rounded-full bg-emerald-500/5 blur-2xl" />

      <div className="relative z-10 flex items-start gap-4">
        <div className="flex size-12 shrink-0 items-center justify-center rounded-xl border border-primary/20 bg-linear-to-tr from-primary/30 to-primary/10 text-primary shadow-lg shadow-primary/10">
          <Gift className="size-5.5 animate-pulse" />
        </div>
        <div>
          <div className="flex flex-wrap items-center gap-2">
            <h2 className="font-heading text-base font-bold tracking-tight text-white sm:text-lg">
              Invite friends &amp; earn commissions!
            </h2>
            <span className="inline-flex items-center gap-0.5 rounded-full border border-emerald-500/20 bg-emerald-500/10 px-2 py-0.5 text-[10px] font-bold text-emerald-400">
              <Sparkles className="size-2.5" /> Hot
            </span>
          </div>
          <p className="mt-1.5 max-w-xl text-xs leading-relaxed text-neutral-400 sm:text-sm">
            Get a share of the earnings of every worker you refer to Taskpadi.
            Share your link and start tracking your referral commissions in real
            time.
          </p>
        </div>
      </div>

      <Button
        className="group/btn relative z-10 w-full shrink-0 border border-primary/30 bg-primary font-bold text-primary-foreground shadow-lg shadow-primary/20 transition-all duration-300 hover:bg-primary/95 hover:shadow-primary/30 sm:w-auto"
        nativeButton={false}
        render={<Link to="/referrals" />}
      >
        <span>Start earning</span>
        <ArrowRight className="size-3.5 transition-transform duration-300 group-hover/btn:translate-x-1" />
      </Button>
    </Card>
  )
}
