import * as React from "react"
import { Play, CheckCircle2, Smartphone, Wallet } from "lucide-react"

export function HowToEarnVideoSection() {
  const [isPlaying, setIsPlaying] = React.useState(false)

  return (
    <section className="w-full bg-white py-12 md:py-20 px-4 md:px-8 lg:px-16 2xl:px-[10%] dark:bg-slate-950">
      <div className="mx-auto max-w-6xl">
        <div className="mb-10 text-center">
          <h2 className="font-heading text-3xl font-extrabold text-[#232434] sm:text-4xl md:text-5xl dark:text-white">
            How to Complete Tasks & Withdraw
          </h2>
          <p className="mx-auto mt-3 max-w-lg text-base font-semibold text-[#5B5E86] sm:text-lg dark:text-slate-300">
            Watch our quick 2-minute walkthrough showing exactly how earners make and withdraw daily cash.
          </p>
        </div>

        {/* Video / Walkthrough Showcase Frame */}
        <div className="relative aspect-video w-full overflow-hidden rounded-3xl border border-gray-100 bg-linear-to-br from-slate-900 via-[#171C54] to-slate-950 shadow-2xl">
          {isPlaying ? (
            <iframe
              src="https://www.youtube.com/embed/dQw4w9WgXcQ?autoplay=1"
              title="How to complete tasks on Task Farm"
              className="h-full w-full rounded-3xl"
              allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
              allowFullScreen
            />
          ) : (
            <div className="relative flex h-full w-full flex-col items-center justify-center p-6 text-center text-white">
              {/* Mockup UI graphics in background */}
              <div className="absolute inset-0 bg-[radial-gradient(circle_at_center,rgba(61,78,243,0.25)_0%,transparent_70%)]" />

              <div className="relative z-10 flex flex-col items-center">
                {/* Play Button Overlay */}
                <button
                  type="button"
                  onClick={() => setIsPlaying(true)}
                  aria-label="Play tutorial video"
                  className="group mb-6 flex size-20 items-center justify-center rounded-full bg-white/95 text-[#3d4ef3] shadow-2xl transition hover:scale-110 hover:bg-white"
                >
                  <Play className="ml-1 size-8 fill-current transition-transform group-hover:scale-105" />
                </button>

                <h3 className="font-heading text-xl font-bold sm:text-2xl md:text-3xl">
                  Task Farm Earner Masterclass
                </h3>
                <p className="mt-2 max-w-md text-xs sm:text-sm text-blue-100/80">
                  From your very first follow to your first ₦10,000 withdrawal — learn tips to maximize your daily income.
                </p>

                {/* Video Chapters bar */}
                <div className="mt-6 flex flex-wrap justify-center gap-3">
                  <span className="flex items-center gap-1.5 rounded-full border border-white/20 bg-white/10 px-3.5 py-1 text-xs backdrop-blur-md">
                    <Smartphone className="size-3.5 text-blue-300" />
                    <span>0:00 Selecting Tasks</span>
                  </span>
                  <span className="flex items-center gap-1.5 rounded-full border border-white/20 bg-white/10 px-3.5 py-1 text-xs backdrop-blur-md">
                    <CheckCircle2 className="size-3.5 text-emerald-400" />
                    <span>0:45 Proof Upload</span>
                  </span>
                  <span className="flex items-center gap-1.5 rounded-full border border-white/20 bg-white/10 px-3.5 py-1 text-xs backdrop-blur-md">
                    <Wallet className="size-3.5 text-amber-300" />
                    <span>1:30 Bank Withdrawal</span>
                  </span>
                </div>
              </div>
            </div>
          )}
        </div>
      </div>
    </section>
  )
}
