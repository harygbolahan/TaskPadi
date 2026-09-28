import { CheckCircle2, Zap, Headphones, Users, ArrowRight } from "lucide-react"

const OFFER_FEATURES = [
  {
    step: "1. Verified & High-Paying Tasks",
    description:
      "Access genuine, ready-to-do micro-tasks across Instagram, TikTok, Twitter (X), YouTube, and mobile apps — all security-checked and vetted with guaranteed payouts.",
    icon: CheckCircle2,
  },
  {
    step: "2. Instant Daily Withdrawals",
    description:
      "Get your earnings securely and immediately after task verification. Withdraw directly to your local bank account or crypto wallet with zero delays and no hidden deductions.",
    icon: Zap,
  },
  {
    step: "3. Secure & Reliable 24/7 Support",
    description:
      "With 24/7 support available via website tickets, live chat, WhatsApp, and our active Telegram community, your task disputes and payout questions are always resolved quickly.",
    icon: Headphones,
  },
  {
    step: "4. Referral System – Start with Zero Capital",
    description:
      "Join our referral and affiliate program to build consistent passive income without any upfront investment. We supply the daily tasks, your invitees complete them, and you keep lifetime commissions.",
    icon: Users,
  },
]

export function WhatWeOfferSection() {
  return (
    <section id="what-we-offer" className="relative w-full overflow-hidden bg-white py-8 md:py-16 px-4 md:px-8 lg:px-16 2xl:px-[10%] dark:bg-slate-950">
      {/* Top 40% soft tinted background connecting to hero */}
      <div className="pointer-events-none absolute top-0 left-0 z-0 h-[40%] w-full bg-[#E8EEFF99] dark:bg-slate-900/40" />

      <div className="relative z-10 w-full rounded-3xl border border-gray-100 bg-white p-6 sm:p-10 md:p-14 shadow-xl dark:border-slate-800 dark:bg-slate-900">
        {/* Top Features Badge */}
        <div className="mb-4 flex items-center">
          <span className="inline-flex items-center gap-1 rounded-full bg-blue-50 px-4 py-1 text-sm font-semibold text-[#3d4ef3] dark:bg-blue-950 dark:text-blue-300">
            <span>Features</span>
            <ArrowRight className="size-4" />
          </span>
        </div>

        {/* Title Bar with Left Title & Right Description */}
        <div className="flex flex-col justify-between gap-4 md:flex-row md:items-end">
          <h2 className="font-heading text-3xl font-extrabold text-[#232434] sm:text-4xl md:text-5xl dark:text-white">
            What We Offer
          </h2>
          <p className="max-w-xl text-base font-semibold text-[#5B5E86] md:text-right md:text-lg dark:text-slate-300">
            Because Task Farm provides you with everything you need to have a seamless, lucrative micro-task earning experience.
          </p>
        </div>

        {/* 2x2 Feature Items Grid with soft light blue icon boxes */}
        <div className="mt-12 grid grid-cols-1 gap-8 sm:grid-cols-2 md:mt-16 md:gap-12">
          {OFFER_FEATURES.map((item) => {
            const Icon = item.icon
            return (
              <div key={item.step} className="flex flex-col items-start text-left">
                <div className="mb-4 flex size-14 items-center justify-center rounded-2xl bg-blue-50 text-[#3d4ef3] dark:bg-slate-800 dark:text-blue-400">
                  <Icon className="size-7" />
                </div>
                <h3 className="font-heading text-xl font-bold text-[#232434] dark:text-white">
                  {item.step}
                </h3>
                <p className="mt-2 text-sm leading-relaxed text-[#5B5E86] dark:text-slate-300">
                  {item.description}
                </p>
              </div>
            )
          })}
        </div>
      </div>
    </section>
  )
}
