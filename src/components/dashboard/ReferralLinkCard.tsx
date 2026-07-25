import * as React from "react"
import { Check, Copy } from "lucide-react"

import { cn } from "@/lib/utils"

interface ReferralLinkCardProps {
  referralLink?: string
}

export function ReferralLinkCard({
  referralLink = "taskfarm.com/signup?ref=jamie_doe",
}: ReferralLinkCardProps) {
  const [copied, setCopied] = React.useState(false)

  const copyLink = () => {
    navigator.clipboard.writeText(referralLink)
    setCopied(true)
    setTimeout(() => setCopied(false), 2000)
  }

  return (
    <div className="group relative flex flex-col overflow-hidden rounded-2xl sm:rounded-3xl border-0 bg-card p-4 sm:p-5 shadow-[0_4px_20px_-4px_rgba(0,0,0,0.05)] transition-all duration-300 before:absolute before:top-0 before:right-0 before:left-0 before:h-[2.5px] before:rounded-t-2xl sm:before:rounded-t-3xl before:bg-linear-to-r before:from-primary/50 before:via-emerald-400/30 before:to-transparent hover:shadow-[0_8px_30px_-6px_rgba(0,0,0,0.08)]">
      <div className="flex flex-col gap-0.5 border-b border-muted/30 pb-2">
        <h3 className="font-heading text-xs font-extrabold text-foreground">
          Your Referral Link
        </h3>
        <p className="text-[9px] font-semibold text-muted-foreground uppercase">
          Share and earn 10% commission on every task
        </p>
      </div>
      <div className="mt-3 flex items-center gap-2 rounded-2xl border-0 bg-muted/40 p-2.5 shadow-2xs">
        <span className="flex-1 truncate pl-1.5 font-mono text-[10px] font-medium text-foreground/85 select-all sm:text-xs">
          {referralLink}
        </span>
        <button
          onClick={copyLink}
          className={cn(
            "flex size-8.5 shrink-0 cursor-pointer items-center justify-center rounded-xl border-0 font-bold shadow-sm transition-all active:scale-95",
            copied
              ? "bg-emerald-500 text-white shadow-emerald-500/20"
              : "bg-primary text-primary-foreground shadow-primary/20 hover:bg-primary/90 hover:shadow-md hover:shadow-primary/30"
          )}
          title={copied ? "Copied!" : "Copy link"}
        >
          {copied ? <Check className="size-4" /> : <Copy className="size-4" />}
        </button>
      </div>
    </div>
  )
}
