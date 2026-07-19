import { Link } from "react-router-dom"
import { Gift, ArrowRight, Sparkles } from "lucide-react"

import { Button } from "@/components/ui/Button"
import { Card } from "@/components/ui/Card"

export function PromoBanner() {
  return (
    <Card className="relative overflow-hidden flex flex-col items-start gap-4 rounded-2xl bg-gradient-to-r from-neutral-900 via-neutral-950 to-neutral-900 border border-white/5 p-6 text-white sm:flex-row sm:items-center sm:justify-between shadow-xl shadow-black/20">
      {/* Decorative glass glow overlay */}
      <div className="absolute right-0 top-0 -translate-y-1/2 translate-x-1/4 size-72 rounded-full bg-primary/10 blur-3xl pointer-events-none" />
      <div className="absolute left-1/3 bottom-0 translate-y-1/2 size-40 rounded-full bg-emerald-500/5 blur-2xl pointer-events-none" />

      <div className="relative flex items-start gap-4 z-10">
        <div className="flex size-12 shrink-0 items-center justify-center rounded-xl bg-gradient-to-tr from-primary/30 to-primary/10 border border-primary/20 text-primary shadow-lg shadow-primary/10">
          <Gift className="size-5.5 animate-pulse" />
        </div>
        <div>
          <div className="flex items-center gap-2 flex-wrap">
            <h2 className="font-heading text-base font-bold tracking-tight text-white sm:text-lg">
              Invite friends &amp; earn commissions!
            </h2>
            <span className="inline-flex items-center gap-0.5 rounded-full bg-emerald-500/10 px-2 py-0.5 text-[10px] font-bold text-emerald-400 border border-emerald-500/20">
              <Sparkles className="size-2.5" /> Hot
            </span>
          </div>
          <p className="mt-1.5 max-w-xl text-xs sm:text-sm text-neutral-400 leading-relaxed">
            Get a share of the earnings of every worker you refer to Task Farm. Share your link and start tracking your referral commissions in real time.
          </p>
        </div>
      </div>
      
      <Button
        className="relative shrink-0 w-full sm:w-auto z-10 font-bold bg-primary text-white border border-primary/30 shadow-lg shadow-primary/20 hover:bg-primary/95 transition-all duration-300 hover:shadow-primary/30 group/btn"
        nativeButton={false}
        render={<Link to="/referrals" />}
      >
        <span>Start earning</span>
        <ArrowRight className="size-3.5 transition-transform duration-300 group-hover/btn:translate-x-1" />
      </Button>
    </Card>
  )
}
