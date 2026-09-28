import * as React from "react"
import { motion, AnimatePresence } from "framer-motion"
import { Link } from "react-router-dom"
import {
  ArrowRight,
  CheckCircle2,
  Wallet,
  TrendingUp,
  ArrowUpRight,
  ShieldCheck,
  Send,
  MessageCircle,
} from "lucide-react"

// Social Icons as SVG components
function InstagramIcon({ className }: { className?: string }) {
  return (
    <svg className={className} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
      <rect width="20" height="20" x="2" y="2" rx="5" ry="5" />
      <path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z" />
      <line x1="17.5" x2="17.51" y1="6.5" y2="6.5" />
    </svg>
  )
}

function FacebookIcon({ className }: { className?: string }) {
  return (
    <svg className={className} viewBox="0 0 24 24" fill="currentColor">
      <path d="M24 12.073c0-6.627-5.373-12-12-12s-12 5.373-12 12c0 5.99 4.388 10.954 10.125 11.854v-8.385H7.078v-3.47h3.047V9.43c0-3.007 1.792-4.669 4.533-4.669 1.312 0 2.686.235 2.686.235v2.953H15.83c-1.491 0-1.956.925-1.956 1.874v2.25h3.328l-.532 3.47h-2.796v8.385C19.612 23.027 24 18.062 24 12.073z"/>
    </svg>
  )
}

function YoutubeIcon({ className }: { className?: string }) {
  return (
    <svg className={className} viewBox="0 0 24 24" fill="currentColor">
      <path d="M23.498 6.186a3.016 3.016 0 0 0-2.122-2.136C19.505 3.545 12 3.545 12 3.545s-7.505 0-9.377.505A3.017 3.017 0 0 0 .502 6.186C0 8.07 0 12 0 12s0 3.93.502 5.814a3.016 3.016 0 0 0 2.122 2.136c1.871.505 9.376.505 9.376.505s7.505 0 9.377-.505a3.015 3.015 0 0 0 2.122-2.136C24 15.93 24 12 24 12s0-3.93-.502-5.814zM9.545 15.568V8.432L15.818 12l-6.273 3.568z"/>
    </svg>
  )
}

function TikTokIcon({ className }: { className?: string }) {
  return (
    <svg className={className} viewBox="0 0 24 24" fill="currentColor">
      <path d="M19.59 6.69a4.83 4.83 0 0 1-3.77-4.25V2h-3.45v13.67a2.89 2.89 0 0 1-5.2 1.74 2.89 2.89 0 0 1 2.31-4.64 2.93 2.93 0 0 1 .88.13V9.4a6.84 6.84 0 0 0-.88-.05A6.33 6.33 0 0 0 5 20.1a6.34 6.34 0 0 0 10.86-4.43v-7a8.16 8.16 0 0 0 4.77 1.52v-3.4a4.85 4.85 0 0 1-1-.1z"/>
    </svg>
  )
}

const SOCIAL_PLATFORMS = [
  { name: "Instagram", color: "#E1306C", icon: InstagramIcon, count: "480+ tasks" },
  { name: "TikTok", color: "#000000", icon: TikTokIcon, count: "620+ tasks" },
  { name: "Facebook", color: "#1877F2", icon: FacebookIcon, count: "310+ tasks" },
  { name: "WhatsApp", color: "#25D366", icon: MessageCircle, count: "190+ tasks" },
  { name: "Telegram", color: "#229ED9", icon: Send, count: "540+ tasks" },
  { name: "YouTube", color: "#FF0000", icon: YoutubeIcon, count: "280+ tasks" },
]

export function HeroSection() {
  const [balance, setBalance] = React.useState(24850.0)
  const [completedCount, setCompletedCount] = React.useState(18)
  const [claimedTaskId, setClaimedTaskId] = React.useState<number | null>(null)

  // Floating notification cycle
  const [notification, setNotification] = React.useState({
    text: "Task Approved: Instagram Follow",
    amount: "+₦150.00",
    time: "Just now",
  })

  React.useEffect(() => {
    const notifications = [
      { text: "Task Approved: Instagram Follow", amount: "+₦150.00", time: "Just now" },
      { text: "Instant Withdrawal Sent: GTBank", amount: "-₦10,000.00", time: "2m ago" },
      { text: "Task Approved: App Store Review", amount: "+₦650.00", time: "1m ago" },
      { text: "Referral Bonus Credited", amount: "+₦850.00", time: "5m ago" },
    ]
    let idx = 0
    const interval = setInterval(() => {
      idx = (idx + 1) % notifications.length
      setNotification(notifications[idx])
    }, 4000)
    return () => clearInterval(interval)
  }, [])

  const handleClaim = (id: number, reward: number) => {
    if (claimedTaskId === id) return
    setClaimedTaskId(id)
    setTimeout(() => {
      setBalance((prev) => prev + reward)
      setCompletedCount((prev) => prev + 1)
      setTimeout(() => setClaimedTaskId(null), 2500)
    }, 700)
  }

  return (
    <section className="relative w-full overflow-hidden bg-[#E8EEFF99] px-4 py-12 md:py-20 lg:px-[8%] dark:bg-slate-950/60">
      {/* Background Glow Accents */}
      <div className="pointer-events-none absolute -top-24 right-1/4 -z-10 h-96 w-96 rounded-full bg-blue-400/15 blur-[120px]" />
      <div className="pointer-events-none absolute bottom-0 left-10 -z-10 h-80 w-80 rounded-full bg-[#3d4ef3]/10 blur-[100px]" />

      <div className="mx-auto flex max-w-7xl flex-col items-center justify-between gap-12 lg:flex-row lg:items-center">
        {/* Left Column: Main Headline, Pitch & CTAs */}
        <div className="flex flex-1 flex-col items-center text-center lg:items-start lg:text-left">
          {/* Trust Badge */}
          <div className="mb-4 inline-flex items-center gap-2 rounded-full border border-[#3d4ef3]/20 bg-white/80 px-4 py-1.5 shadow-xs backdrop-blur-md dark:bg-slate-900/80">
            <span className="flex size-2 rounded-full bg-[#3d4ef3]" />
            <span className="text-xs font-bold tracking-wide text-[#3d4ef3] uppercase">
              The #1 Micro-Task Marketplace
            </span>
          </div>

          <h1 className="font-heading text-3xl font-extrabold leading-[1.15] text-[#232434] sm:text-4xl md:text-5xl lg:text-6xl dark:text-white">
            The #1 Platform to Complete Micro-Tasks & Earn Money Daily
          </h1>

          <p className="mt-5 max-w-xl text-base font-medium leading-relaxed text-[#5B5E86] sm:text-lg dark:text-slate-300">
            Complete verified social media engagements, test mobile apps, share reviews, and answer simple surveys with Task Farm — trusted, flexible, and instant payouts.
          </p>

          {/* Action Buttons */}
          <div className="mt-8 flex w-full flex-col gap-3.5 sm:w-auto sm:flex-row">
            <Link
              to="/register"
              className="flex items-center justify-center gap-2 rounded-full bg-[#3d4ef3] px-8 py-3.5 text-base font-semibold text-white shadow-lg shadow-[#3d4ef3]/25 transition hover:bg-blue-700 hover:shadow-xl sm:text-lg"
            >
              <span>Create an account</span>
              <ArrowRight className="size-5" />
            </Link>

            <Link
              to="/login"
              className="flex items-center justify-center rounded-full border-2 border-[#3d4ef3] bg-transparent px-8 py-3.5 text-base font-semibold text-[#3d4ef3] transition hover:bg-[#3d4ef3] hover:text-white dark:border-[#3d4ef3] dark:text-white sm:text-lg"
            >
              Login
            </Link>
          </div>

          {/* Supported Platforms / Icons Row */}
          <div className="mt-10 flex flex-col items-center gap-3 sm:items-start">
            <span className="text-xs font-bold tracking-wider text-[#5B5E86] uppercase dark:text-slate-400">
              Earn from everyday platforms
            </span>
            <div className="flex flex-wrap items-center justify-center gap-4 sm:justify-start">
              {SOCIAL_PLATFORMS.map((platform) => {
                const Icon = platform.icon
                return (
                  <div
                    key={platform.name}
                    title={`${platform.name} (${platform.count})`}
                    className="group relative flex size-11 items-center justify-center rounded-2xl border border-white/70 bg-white/90 p-2 text-[#424242] shadow-sm transition-all duration-200 hover:-translate-y-1 hover:border-[#3d4ef3]/40 hover:text-[#3d4ef3] hover:shadow-md dark:border-slate-800 dark:bg-slate-900 dark:text-slate-300"
                  >
                    <Icon className="size-5.5 transition-transform group-hover:scale-110" />
                    <span className="pointer-events-none absolute -bottom-7 z-20 hidden whitespace-nowrap rounded-md bg-[#232434] px-2 py-0.5 text-[10px] font-bold text-white shadow-md group-hover:block dark:bg-white dark:text-black">
                      {platform.count}
                    </span>
                  </div>
                )
              })}
            </div>
          </div>
        </div>

        {/* Right Column: High Impact Interactive Mockup Card */}
        <div className="relative flex w-full flex-1 items-center justify-center lg:justify-end">
          {/* Main Dashboard Card */}
          <div className="w-full max-w-md rounded-3xl border border-white/80 bg-white p-6 shadow-2xl backdrop-blur-xl sm:p-7 dark:border-slate-800 dark:bg-slate-900">
            {/* Top Wallet Bar */}
            <div className="flex items-center justify-between rounded-2xl bg-[#E8EEFF] p-4 dark:bg-slate-800/90">
              <div className="flex items-center gap-3">
                <div className="flex size-11 items-center justify-center rounded-xl bg-[#3d4ef3] text-white shadow-md">
                  <Wallet className="size-5.5" />
                </div>
                <div>
                  <p className="text-xs font-semibold text-[#5B5E86] dark:text-slate-400">
                    Wallet Balance
                  </p>
                  <p className="font-heading text-2xl font-extrabold text-[#232434] dark:text-white">
                    ₦{balance.toLocaleString("en-NG", { minimumFractionDigits: 2 })}
                  </p>
                </div>
              </div>
              <Link
                to="/register"
                className="rounded-full bg-[#3d4ef3] px-3.5 py-1.5 text-xs font-bold text-white shadow-sm transition hover:bg-blue-700"
              >
                Cashout
              </Link>
            </div>

            {/* Quick Metrics */}
            <div className="mt-4 grid grid-cols-2 gap-3">
              <div className="rounded-2xl border border-gray-100 bg-[#F8F9FF] p-3 dark:border-slate-800 dark:bg-slate-950">
                <div className="flex items-center gap-1.5 text-xs font-semibold text-[#5B5E86] dark:text-slate-400">
                  <TrendingUp className="size-3.5 text-emerald-500" />
                  <span>Tasks Done</span>
                </div>
                <p className="mt-1 font-heading text-lg font-bold text-[#232434] dark:text-white">
                  {completedCount} tasks
                </p>
              </div>

              <div className="rounded-2xl border border-gray-100 bg-[#F8F9FF] p-3 dark:border-slate-800 dark:bg-slate-950">
                <div className="flex items-center gap-1.5 text-xs font-semibold text-[#5B5E86] dark:text-slate-400">
                  <ShieldCheck className="size-3.5 text-[#3d4ef3]" />
                  <span>Status</span>
                </div>
                <p className="mt-1 font-heading text-lg font-bold text-emerald-600 dark:text-emerald-400">
                  Verified Earner
                </p>
              </div>
            </div>

            {/* Live Available Tasks Preview */}
            <div className="mt-5">
              <div className="mb-3 flex items-center justify-between">
                <span className="font-heading text-sm font-bold text-[#232434] dark:text-white">
                  Available Micro-Tasks
                </span>
                <span className="flex items-center gap-1 text-[11px] font-bold text-emerald-600">
                  <span className="size-1.5 rounded-full bg-emerald-500 animate-ping" />
                  Live Feed
                </span>
              </div>

              <div className="space-y-2.5">
                {[
                  {
                    id: 1,
                    title: "Follow @TechTrends on Instagram",
                    category: "Instagram",
                    reward: 150,
                    time: "30s",
                    badge: "Instant",
                  },
                  {
                    id: 2,
                    title: "Like & Retweet Fintech Launch on X",
                    category: "X / Twitter",
                    reward: 120,
                    time: "20s",
                    badge: "Easy",
                  },
                  {
                    id: 3,
                    title: "Install & Review Banking App",
                    category: "App Test",
                    reward: 650,
                    time: "2m",
                    badge: "High Pay",
                  },
                ].map((task) => {
                  const isClaimed = claimedTaskId === task.id
                  return (
                    <div
                      key={task.id}
                      className="flex items-center justify-between rounded-xl border border-gray-100 bg-white p-3 shadow-xs transition hover:border-[#3d4ef3]/30 hover:bg-[#F8F9FF] dark:border-slate-800 dark:bg-slate-950"
                    >
                      <div className="flex items-center gap-3">
                        <div className="flex size-9 items-center justify-center rounded-lg bg-blue-50 text-[#3d4ef3] dark:bg-slate-800">
                          <CheckCircle2 className="size-4.5" />
                        </div>
                        <div>
                          <p className="text-xs font-bold text-[#232434] dark:text-white">
                            {task.title}
                          </p>
                          <div className="mt-0.5 flex items-center gap-2 text-[10px] text-[#5B5E86] dark:text-slate-400">
                            <span>{task.category}</span>
                            <span>•</span>
                            <span>{task.time}</span>
                            <span className="rounded-full bg-blue-100 px-1.5 py-0.2 text-[9px] font-bold text-[#3d4ef3] dark:bg-blue-900/50 dark:text-blue-300">
                              {task.badge}
                            </span>
                          </div>
                        </div>
                      </div>

                      <button
                        type="button"
                        onClick={() => handleClaim(task.id, task.reward)}
                        className={`flex shrink-0 items-center gap-1 rounded-full px-3 py-1.5 text-xs font-bold transition ${
                          isClaimed
                            ? "bg-emerald-500 text-white"
                            : "bg-[#3d4ef3] text-white hover:bg-blue-700"
                        }`}
                      >
                        {isClaimed ? (
                          <>
                            <CheckCircle2 className="size-3.5" />
                            <span>Done!</span>
                          </>
                        ) : (
                          <>
                            <span>+₦{task.reward}</span>
                            <ArrowUpRight className="size-3" />
                          </>
                        )}
                      </button>
                    </div>
                  )
                })}
              </div>
            </div>

            {/* Bottom Proof Stamp */}
            <div className="mt-4 flex items-center justify-between border-t border-gray-100 pt-3 text-[11px] text-[#5B5E86] dark:border-slate-800 dark:text-slate-400">
              <span className="flex items-center gap-1">
                <ShieldCheck className="size-3.5 text-[#3d4ef3]" /> Automated Screenshot Verification
              </span>
              <span className="font-semibold text-emerald-600">Zero Signup Fees</span>
            </div>
          </div>

          {/* Floating Live Transaction Badge */}
          <AnimatePresence mode="wait">
            <motion.div
              key={notification.text}
              initial={{ opacity: 0, y: 15, scale: 0.95 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              exit={{ opacity: 0, y: -10, scale: 0.95 }}
              transition={{ duration: 0.3 }}
              className="absolute -bottom-6 -left-4 sm:-bottom-8 sm:-left-8 z-20 flex items-center gap-3 rounded-2xl border border-white/80 bg-white/95 p-3.5 shadow-xl backdrop-blur-md dark:border-slate-800 dark:bg-slate-900/95"
            >
              <div className="flex size-10 items-center justify-center rounded-full bg-emerald-500/10 text-emerald-600">
                <CheckCircle2 className="size-5" />
              </div>
              <div>
                <p className="text-xs font-bold text-[#232434] dark:text-white">
                  {notification.text}
                </p>
                <div className="flex items-center gap-2">
                  <span className="text-xs font-extrabold text-emerald-600">
                    {notification.amount}
                  </span>
                  <span className="text-[10px] text-gray-400">• {notification.time}</span>
                </div>
              </div>
            </motion.div>
          </AnimatePresence>
        </div>
      </div>
    </section>
  )
}
