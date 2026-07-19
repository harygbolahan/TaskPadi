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
    <div className="group relative overflow-hidden rounded-3xl bg-card border-0 p-5.5 shadow-[0_4px_20px_-4px_rgba(0,0,0,0.05)] hover:shadow-[0_8px_30px_-6px_rgba(0,0,0,0.08)] transition-all duration-300 h-full flex flex-col justify-between before:absolute before:top-0 before:left-0 before:right-0 before:h-[2.5px] before:bg-gradient-to-r before:from-primary/50 before:via-emerald-400/30 before:to-transparent before:rounded-t-3xl">
      <div className="flex flex-col gap-0.5 border-b border-muted/30 pb-2">
        <h3 className="font-heading text-xs font-extrabold text-foreground">Your Referral Link</h3>
        <p className="text-[9px] text-muted-foreground uppercase font-semibold">Share and earn 10% commission on every task</p>
      </div>
      <div className="flex items-center gap-2 bg-muted/40 p-2.5 rounded-2xl mt-3 shadow-2xs border-0">
        <span className="text-[10px] sm:text-xs font-mono text-foreground/85 select-all truncate flex-1 pl-1.5 font-medium">
          {referralLink}
        </span>
        <button
          onClick={copyLink}
          className={cn(
            "size-8.5 flex items-center justify-center rounded-xl transition-all cursor-pointer shrink-0 font-bold border-0 shadow-sm active:scale-95",
            copied
              ? "bg-emerald-500 text-white shadow-emerald-500/20"
              : "bg-primary text-primary-foreground hover:bg-primary/90 shadow-primary/20 hover:shadow-md hover:shadow-primary/30"
          )}
          title={copied ? "Copied!" : "Copy link"}
        >
          {copied ? <Check className="size-4" /> : <Copy className="size-4" />}
        </button>
      </div>
    </div>
  )
}
