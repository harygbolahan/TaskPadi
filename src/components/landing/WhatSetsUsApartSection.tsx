import { DollarSign, Shield, Cpu, Clock } from "lucide-react"

const APART_FEATURES = [
  {
    title: "1. Highest Payouts with Fair Rates",
    description:
      "We pay out up to 85% of client task budgets directly to our earners, providing the highest compensation per micro-task in the market with guaranteed fair payouts.",
    icon: DollarSign,
  },
  {
    title: "2. Zero-Capital System – Start Free",
    description:
      "Anyone can start earning with Task Farm with zero upfront capital or hidden membership fees. Sign up for free, select tasks immediately, and keep all your earnings.",
    icon: Shield,
  },
  {
    title: "3. Automated Proof Verification",
    description:
      "Our intelligent verification engine analyzes screenshots and platform APIs within minutes, ensuring your approved task earnings are added to your wallet without days of waiting.",
    icon: Cpu,
  },
  {
    title: "4. Task Reservation & Queue Engine",
    description:
      "Even when high-demand tasks fill up fast, our reservation engine lets you hold a task slot while you finish it, ensuring you never miss out on top-tier rewards.",
    icon: Clock,
  },
]

export function WhatSetsUsApartSection() {
  return (
    <section id="why-us" className="relative w-full overflow-hidden bg-[#F8F9FF] py-8 md:py-16 px-4 md:px-8 lg:px-16 2xl:px-[10%] dark:bg-slate-900/60">
      <div className="w-full rounded-3xl border border-gray-100 bg-white p-6 sm:p-10 md:p-14 shadow-xl dark:border-slate-800 dark:bg-slate-900">
        {/* Centered Heading */}
        <div className="mb-12 text-center">
          <h2 className="font-heading text-3xl font-extrabold text-[#232434] sm:text-4xl md:text-5xl dark:text-white">
            What Sets Us Apart
          </h2>
          <p className="mx-auto mt-3 max-w-2xl text-base font-semibold text-[#5B5E86] sm:text-lg dark:text-slate-300">
            Discover the unique advantages that make Task Farm the preferred choice for earning real money online
          </p>
        </div>

        {/* 2x2 Grid with Solid Primary Blue Icon Containers */}
        <div className="grid grid-cols-1 gap-8 sm:grid-cols-2 md:gap-12">
          {APART_FEATURES.map((item) => {
            const Icon = item.icon
            return (
              <div key={item.title} className="flex flex-col items-start text-left">
                <div className="mb-4 flex size-14 items-center justify-center rounded-2xl bg-[#3d4ef3] text-white shadow-md shadow-[#3d4ef3]/25">
                  <Icon className="size-7" />
                </div>
                <h3 className="font-heading text-xl font-bold text-[#232434] dark:text-white">
                  {item.title}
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
