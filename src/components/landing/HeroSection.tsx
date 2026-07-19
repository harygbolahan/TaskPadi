import * as React from "react"
import { motion, AnimatePresence } from "framer-motion"
import { Link } from "react-router-dom"
import { ArrowRight, Wallet, Leaf, CheckCircle2 } from "lucide-react"

import { Button } from "@/components/ui/Button"
import { Card } from "@/components/ui/Card"
import { fadeInUp, staggerContainer } from "@/lib/motion"

export function HeroSection() {
  const [balance, setBalance] = React.useState(12450.75)
  const [goalProgress, setGoalProgress] = React.useState(62)

  // Simulated phone metrics
  const [phoneBalance, setPhoneBalance] = React.useState(1420)
  const [taskState, setTaskState] = React.useState<
    "idle" | "hover" | "clicking" | "loading" | "done"
  >("idle")

  // Increment simulated balance and progress slightly over time (Right Card)
  React.useEffect(() => {
    const timer = setInterval(() => {
      setBalance((prev) => prev + Math.floor(Math.random() * 15) + 5.5)
      setGoalProgress((prev) => Math.min(100, prev + 0.1))
    }, 2800)
    return () => clearInterval(timer)
  }, [])

  // Interactive Simulated Phone Task Loop
  React.useEffect(() => {
    let t1: ReturnType<typeof setTimeout>
    let t2: ReturnType<typeof setTimeout>
    let t3: ReturnType<typeof setTimeout>
    let t4: ReturnType<typeof setTimeout>
    let t5: ReturnType<typeof setTimeout>

    const runLoop = () => {
      // 1. Move simulated cursor to "Go" button
      t1 = setTimeout(() => {
        setTaskState("hover")

        // 2. Click the button (scale down cursor)
        t2 = setTimeout(() => {
          setTaskState("clicking")

          // 3. Trigger button loading spinner
          t3 = setTimeout(() => {
            setTaskState("loading")

            // 4. Set task completed, increment balance inside phone
            t4 = setTimeout(() => {
              setTaskState("done")
              setPhoneBalance(1440)

              // 5. Reset back to idle and restart loop
              t5 = setTimeout(() => {
                setTaskState("idle")
                setPhoneBalance(1420)
                runLoop()
              }, 4000)
            }, 1200)
          }, 450)
        }, 900)
      }, 3500)
    }

    runLoop()

    return () => {
      clearTimeout(t1)
      clearTimeout(t2)
      clearTimeout(t3)
      clearTimeout(t4)
      clearTimeout(t5)
    }
  }, [])

  return (
    <section className="relative mx-auto flex max-w-6xl flex-col items-center overflow-x-clip px-4 pt-16 pb-28 text-center sm:px-6 sm:pt-24 sm:pb-36">
      {/* Dynamic Glowing Blobs in Background */}
      <div className="absolute top-1/3 left-1/2 -z-10 h-112.5 w-112.5 -translate-x-1/2 -translate-y-1/2 animate-pulse rounded-full bg-primary/15 opacity-75 blur-[120px] dark:opacity-40" />
      <div className="absolute top-1/2 left-1/4 -z-10 h-87.5 w-87.5 rounded-full bg-emerald-500/10 opacity-50 blur-[100px]" />
      <div className="absolute top-1/2 right-1/4 -z-10 h-87.5 w-87.5 rounded-full bg-blue-500/10 opacity-50 blur-[100px]" />

      {/* Grid Background */}
      <div className="absolute inset-0 -z-20 bg-[linear-gradient(to_right,rgba(128,128,128,0.04)_1px,transparent_1px),linear-gradient(to_bottom,rgba(128,128,128,0.04)_1px,transparent_1px)] mask-[radial-gradient(ellipse_60%_50%_at_50%_50%,#000_80%,transparent_100%)] bg-size-[32px_32px]" />

      {/* Hero Typography & CTAs */}
      <motion.div
        variants={staggerContainer}
        initial="hidden"
        animate="visible"
        className="z-10 flex max-w-3xl flex-col items-center gap-6"
      >
        

        <motion.h1
          variants={fadeInUp}
          className="font-heading text-4xl leading-[1.1] font-black tracking-tight sm:text-5xl lg:text-6xl"
        >
          Enhance your financial control <br />
          with{" "}
          <span className="relative inline-block overflow-hidden rounded-2xl bg-linear-to-r from-primary to-emerald-600 px-4 py-1.5 text-white shadow-lg shadow-primary/25">
            Task Farm
          </span>
        </motion.h1>

        <motion.p
          variants={fadeInUp}
          className="mt-2 max-w-xl text-base leading-relaxed text-muted-foreground sm:text-lg"
        >
          Streamline your digital earning with our intuitive, scalable task
          platform. Designed for instant rewards, simplifying complex microtasks
          into steady payouts.
        </motion.p>

        <motion.div
          variants={fadeInUp}
          className="mt-4 flex w-full flex-col gap-3.5 sm:w-auto sm:flex-row"
        >
          <Button
            size="lg"
            nativeButton={false}
            render={<Link to="/register" />}
            className="animate-pulse-slow w-full gap-2 font-bold shadow-lg shadow-primary/25 transition-all duration-200 hover:shadow-primary/35 sm:w-auto"
          >
            Start free trial
            <ArrowRight className="size-4" />
          </Button>
          <Button
            size="lg"
            variant="outline"
            nativeButton={false}
            render={<a href="#how-it-works" />}
            className="w-full font-bold hover:bg-muted/50 sm:w-auto"
          >
            Learn more
          </Button>
        </motion.div>
      </motion.div>

      {/* Clamped Wrapper for device + floating glass cards */}
      <div className="relative mt-16 sm:mt-28 flex w-full max-w-155 items-center justify-center scale-[0.88] xs:scale-95 sm:scale-100 origin-center transition-transform duration-300">
        {/* Orbital Background with Rotating Platform Icons */}
        <motion.div
          animate={{ rotate: 360 }}
          transition={{ duration: 40, repeat: Infinity, ease: "linear" }}
          className="absolute inset-0 -z-10 flex scale-95 items-center justify-center opacity-70 md:scale-100"
        >
          <svg
            className="aspect-square w-full max-w-155"
            viewBox="0 0 500 500"
            fill="none"
          >
            <circle
              cx="250"
              cy="250"
              r="215"
              stroke="currentColor"
              strokeWidth="1.5"
              strokeDasharray="6 8"
              className="text-primary/20 dark:text-primary/15"
            />
            <circle
              cx="250"
              cy="250"
              r="150"
              stroke="currentColor"
              strokeWidth="1"
              strokeDasharray="4 6"
              className="text-emerald-500/10"
            />
          </svg>

          {/* Twitter Node */}
          <div className="absolute top-8.75 left-62.5 -translate-x-1/2 -translate-y-1/2">
            <motion.div
              animate={{ rotate: -360 }}
              transition={{ duration: 40, repeat: Infinity, ease: "linear" }}
              className="flex size-10 items-center justify-center rounded-xl border border-blue-500/30 bg-blue-500/10 text-blue-500 shadow-lg backdrop-blur-md"
            >
              <svg className="size-5" fill="currentColor" viewBox="0 0 24 24">
                <path d="M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-5.214-6.817L4.99 21.75H1.68l7.73-8.835L1.254 2.25H8.08l4.713 6.231zm-1.161 17.52h1.833L7.084 4.126H5.117z" />
              </svg>
            </motion.div>
          </div>

          {/* Telegram Node */}
          <div className="absolute bottom-8.75 left-62.5 -translate-x-1/2 -translate-y-1/2">
            <motion.div
              animate={{ rotate: -360 }}
              transition={{ duration: 40, repeat: Infinity, ease: "linear" }}
              className="flex size-10 items-center justify-center rounded-xl border border-cyan-500/30 bg-cyan-500/10 text-cyan-500 shadow-lg backdrop-blur-md"
            >
              <svg
                className="size-5"
                fill="none"
                stroke="currentColor"
                strokeWidth="2.5"
                viewBox="0 0 24 24"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  d="M6 12L3.269 9.743a.5.5 0 01.07-.887L20 4l-4.5 15.5-5.5-4.5-3.5 3V12z"
                />
              </svg>
            </motion.div>
          </div>

          {/* YouTube Node */}
          <div className="absolute top-62.5 left-8.75 -translate-x-1/2 -translate-y-1/2">
            <motion.div
              animate={{ rotate: -360 }}
              transition={{ duration: 40, repeat: Infinity, ease: "linear" }}
              className="flex size-10 items-center justify-center rounded-xl border border-red-500/30 bg-red-500/10 text-red-500 shadow-lg backdrop-blur-md"
            >
              <svg className="size-5" fill="currentColor" viewBox="0 0 24 24">
                <path d="M23.498 6.163a3.003 3.003 0 0 0-2.11-2.11C19.518 3.5 12 3.5 12 3.5s-7.518 0-9.388.503a3.003 3.003 0 0 0-2.11 2.11C0 8.033 0 12 0 12s0 3.967.502 5.837a3.003 3.003 0 0 0 2.11 2.11c1.87.503 9.388.503 9.388.503s7.518 0 9.388-.503a3.003 3.003 0 0 0 2.11-2.11c.502-1.87.502-5.837.502-5.837s0-3.967-.502-5.837zM9.545 15.568V8.432L15.818 12l-6.273 3.568z" />
              </svg>
            </motion.div>
          </div>

          {/* Tik Tok Node */}
          <div className="absolute top-62.5 right-8.75 -translate-x-1/2 -translate-y-1/2">
            <motion.div
              animate={{ rotate: -360 }}
              transition={{ duration: 40, repeat: Infinity, ease: "linear" }}
              className="flex size-10 items-center justify-center rounded-xl border border-emerald-500/30 bg-emerald-500/10 text-emerald-500 shadow-lg backdrop-blur-md"
            >
              <svg className="size-5" fill="currentColor" viewBox="0 0 24 24">
                <path d="M12.525.02c1.31-.02 2.61-.01 3.91-.02.08 1.53.63 3.02 1.59 4.23.95 1.2 2.27 2.05 3.73 2.45v3.83c-1.32-.08-2.61-.53-3.71-1.27-1.1-1.12-1.83-2.55-2.08-4.09H16v10.35c.12 1.34-.23 2.72-.99 3.82-.76 1.1-1.92 1.88-3.23 2.19-1.31.31-2.7.13-3.89-.5-1.19-.63-2.11-1.68-2.58-2.94-.47-1.26-.46-2.67.04-3.91.5-1.24 1.45-2.25 2.66-2.84 1.21-.59 2.6-.71 3.89-.35v3.91c-.69-.16-1.42-.09-2.06.21-.64.3-1.14.83-1.4 1.49-.26.66-.25 1.4.03 2.05.28.65.8 1.15 1.45 1.39.65.24 1.37.21 2-.09.63-.3 1.11-.84 1.33-1.5.21-.66.21-1.38.21-2.09V0z" />
              </svg>
            </motion.div>
          </div>
        </motion.div>

        {/* 1. Left Card: Earning History (Glassmorphic) */}
        <motion.div
          animate={{
            y: [0, -10, 0],
          }}
          transition={{
            duration: 5,
            repeat: Infinity,
            ease: "easeInOut",
          }}
          whileHover={{ scale: 1.04 }}
          className="absolute bottom-10 -left-2 z-20 w-33.75 xs:-left-5 xs:w-[155px] sm:bottom-20 sm:-left-12 sm:w-50 md:-left-20 md:w-57.5"
        >
          <Card className="rounded-[18px] border border-white/20 bg-white/40 p-2.5 text-left shadow-2xl backdrop-blur-xl transition-all duration-300 hover:border-primary/45 hover:shadow-primary/10 sm:rounded-[24px] sm:p-4.5 dark:border-white/10 dark:bg-black/35">
            <div className="mb-2 flex items-center gap-1 text-muted-foreground sm:mb-3 sm:gap-1.5">
              <span className="flex size-1.5 animate-pulse rounded-full bg-emerald-500 sm:size-2" />
              <p className="text-[8px] font-bold tracking-wider uppercase sm:text-[10px]">
                History
              </p>
            </div>

            {/* Tabs */}
            <div className="mb-2 flex items-center gap-0.5 rounded-lg bg-muted/60 p-0.5 text-center text-[8px] font-bold sm:mb-4 sm:gap-1 sm:text-[9px] dark:bg-neutral-800/40">
              <span className="flex-1 rounded-md bg-background py-0.5 text-foreground shadow-xs">
                Daily
              </span>
              <span className="flex-1 py-0.5 text-muted-foreground">
                Weekly
              </span>
              <span className="flex-1 py-0.5 text-muted-foreground">
                Yearly
              </span>
            </div>

            {/* List */}
            <div className="space-y-2.5 sm:space-y-4">
              {/* Item 1 */}
              <div className="flex items-center gap-1.5 text-[10px] sm:gap-2.5 sm:text-xs">
                <div className="flex size-6 shrink-0 items-center justify-center rounded-md bg-cyan-500/10 text-cyan-500 sm:size-7.5 sm:rounded-lg">
                  <svg
                    className="size-3 sm:size-4"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="2.5"
                    viewBox="0 0 24 24"
                  >
                    <path
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      d="M6 12L3.269 9.743a.5.5 0 01.07-.887L20 4l-4.5 15.5-5.5-4.5-3.5 3V12z"
                    />
                  </svg>
                </div>
                <div className="min-w-0 flex-1">
                  <p className="truncate text-[9.5px] font-bold text-foreground sm:text-xs">
                    Telegram
                  </p>
                  <p className="hidden text-[8px] text-muted-foreground xs:block sm:text-[9px]">
                    Aug 16
                  </p>
                </div>
                <span className="shrink-0 rounded-full bg-emerald-500/10 px-1.5 py-0.5 font-mono text-[8.5px] font-extrabold text-emerald-500 sm:px-2 sm:text-[10px] dark:bg-emerald-500/20">
                  +₦25
                </span>
              </div>

              {/* Item 2 */}
              <div className="flex items-center gap-1.5 text-[10px] sm:gap-2.5 sm:text-xs">
                <div className="flex size-6 shrink-0 items-center justify-center rounded-md bg-red-500/10 text-red-500 sm:size-7.5 sm:rounded-lg">
                  <svg
                    className="size-3 sm:size-4"
                    fill="currentColor"
                    viewBox="0 0 24 24"
                  >
                    <path d="M23.498 6.163a3.003 3.003 0 0 0-2.11-2.11C19.518 3.5 12 3.5 12 3.5s-7.518 0-9.388.503a3.003 3.003 0 0 0-2.11 2.11C0 8.033 0 12 0 12s0 3.967.502 5.837a3.003 3.003 0 0 0 2.11 2.11c1.87.503 9.388.503 9.388.503s7.518 0 9.388-.503a3.003 3.003 0 0 0 2.11-2.11c.502-1.87.502-5.837.502-5.837s0-3.967-.502-5.837zM9.545 15.568V8.432L15.818 12l-6.273 3.568z" />
                  </svg>
                </div>
                <div className="min-w-0 flex-1">
                  <p className="truncate text-[9.5px] font-bold text-foreground sm:text-xs">
                    YouTube
                  </p>
                  <p className="hidden text-[8px] text-muted-foreground xs:block sm:text-[9px]">
                    Aug 15
                  </p>
                </div>
                <span className="shrink-0 rounded-full bg-emerald-500/10 px-1.5 py-0.5 font-mono text-[8.5px] font-extrabold text-emerald-500 sm:px-2 sm:text-[10px] dark:bg-emerald-500/20">
                  +₦15
                </span>
              </div>

              {/* Item 3 */}
              <div className="hidden items-center gap-1.5 text-[10px] xs:flex sm:gap-2.5 sm:text-xs">
                <div className="flex size-6 shrink-0 items-center justify-center rounded-md bg-emerald-500/10 text-emerald-500 sm:size-7.5 sm:rounded-lg">
                  <svg
                    className="size-3 sm:size-4"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="2.5"
                    viewBox="0 0 24 24"
                  >
                    <path
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      d="M3 16.5v2.25A2.25 2.25 0 005.25 21h13.5A2.25 2.25 0 0021 18.75V16.5M16.5 12L12 16.5m0 0L7.5 12m4.5 4.5V3"
                    />
                  </svg>
                </div>
                <div className="min-w-0 flex-1">
                  <p className="truncate text-[9.5px] font-bold text-foreground sm:text-xs">
                    App Download
                  </p>
                  <p className="text-[8px] text-muted-foreground sm:text-[9px]">
                    Aug 15
                  </p>
                </div>
                <span className="shrink-0 rounded-full bg-emerald-500/10 px-1.5 py-0.5 font-mono text-[8.5px] font-extrabold text-emerald-500 sm:px-2 sm:text-[10px] dark:bg-emerald-500/20">
                  +₦150
                </span>
              </div>
            </div>
          </Card>
        </motion.div>

        {/* 2. Center Phone Mockup (Floating & Tilting) */}
        <motion.div
          animate={{
            y: [0, -6, 0],
          }}
          transition={{
            duration: 6,
            repeat: Infinity,
            ease: "easeInOut",
            delay: 0.3,
          }}
          whileHover={{ rotateY: -8, rotateX: 6, z: 12 }}
          className="relative z-10 flex h-120 w-58.75 flex-col justify-between overflow-hidden rounded-[44px] border-8 border-neutral-900 bg-neutral-950 shadow-[0_30px_70px_-15px_rgba(0,0,0,0.6)] select-none sm:h-135 sm:w-68.75 dark:bg-neutral-900"
        >
          {/* Glass Glossy Screen Reflection Shine */}
          <div className="pointer-events-none absolute inset-0 z-25 bg-linear-to-tr from-transparent via-white/3 to-white/8" />

          {/* Dynamic Island Notch */}
          <div className="absolute top-3.5 left-1/2 z-30 flex h-4.5 w-20 -translate-x-1/2 items-center justify-end rounded-full bg-neutral-950 px-2.5">
            <div className="mr-1 size-1 rounded-full bg-neutral-800/80" />
            <div className="size-2 rounded-full bg-blue-950/90" />
          </div>

          {/* Screen Content Area */}
          <div className="relative flex flex-1 flex-col justify-between overflow-hidden bg-background p-4 pt-11">
            {/* Ambient inner glow */}
            <div className="absolute -top-12.5 -right-7.5 size-28 rounded-full bg-primary/20 blur-xl" />

            {/* iOS Status Bar */}
            <div className="absolute top-2.5 right-0 left-0 z-30 flex items-center justify-between px-5 text-[8.5px] font-bold text-foreground/75 select-none">
              <span>9:41</span>
              <div className="flex items-center gap-1">
                {/* Signal bars */}
                <div className="flex h-2 items-end gap-px">
                  <div className="h-0.75 w-[1.5px] rounded-[0.5px] bg-foreground/75" />
                  <div className="h-[4.5px] w-[1.5px] rounded-[0.5px] bg-foreground/75" />
                  <div className="h-1.5 w-[1.5px] rounded-[0.5px] bg-foreground/75" />
                  <div className="h-1.75 w-[1.5px] rounded-[0.5px] bg-foreground/30" />
                </div>
                {/* Wifi icon */}
                <svg
                  className="size-2.5 text-foreground/75"
                  fill="currentColor"
                  viewBox="0 0 24 24"
                >
                  <path d="M12 21a2 2 0 0 1-1.41-.59l-10-10a2 2 0 0 1 0-2.82 17.56 17.56 0 0 1 22.84 0 2 2 0 0 1 0 2.82l-10 10A2 2 0 0 1 12 21zm-7.17-12l7.17 7.17 7.17-7.17a12.67 12.67 0 0 0-14.34 0z" />
                </svg>
                {/* Battery */}
                <div className="flex h-2.5 w-4 shrink-0 items-center rounded-[3px] border border-foreground/60 p-[0.5px]">
                  <div className="h-full w-2.5 rounded-[1px] bg-foreground/80" />
                </div>
              </div>
            </div>

            {/* Inner Dashboard Header */}
            <div className="mt-2.5 flex items-center justify-between">
              <div className="flex items-center gap-1.5">
                <div className="flex size-7 items-center justify-center rounded-lg bg-primary/10 text-primary">
                  <Leaf className="size-4" />
                </div>
                <span className="text-[10px] font-extrabold tracking-tight">
                  Task Farm
                </span>
              </div>
              <div className="flex size-6.5 items-center justify-center rounded-full bg-neutral-200 text-[9px] font-bold text-foreground dark:bg-neutral-800">
                T
              </div>
            </div>

            {/* Analytics chart */}
            <div className="mt-3.5 rounded-xl border border-border/40 bg-muted/40 p-3 text-left dark:bg-muted/15">
              <span className="text-[8px] font-bold tracking-wider text-muted-foreground uppercase">
                My Balance
              </span>
              <p className="mt-0.5 text-xs font-black text-foreground">
                ₦{phoneBalance.toLocaleString()}.00
              </p>

              <div className="relative mt-2 h-10 w-full">
                <svg
                  className="h-full w-full"
                  viewBox="0 0 100 40"
                  preserveAspectRatio="none"
                >
                  <motion.path
                    d="M0 35 Q 20 30, 40 25 T 80 15 T 100 8"
                    fill="none"
                    stroke="var(--color-primary)"
                    strokeWidth="2"
                    initial={{ pathLength: 0 }}
                    animate={{ pathLength: 1 }}
                    transition={{ duration: 1.5 }}
                  />
                  <motion.circle
                    cx="100"
                    cy="8"
                    r="2"
                    fill="var(--color-primary)"
                    animate={{ scale: [1, 1.4, 1] }}
                    transition={{ repeat: Infinity, duration: 1.8 }}
                  />
                </svg>
              </div>
            </div>

            {/* Dynamic Active Microtasks List */}
            <div className="mt-4 flex-1 text-left">
              <div className="mb-1.5 flex items-center justify-between">
                <span className="text-[8px] font-bold tracking-wider text-muted-foreground uppercase">
                  Recommended Tasks
                </span>
                <span className="flex animate-pulse items-center gap-0.5 text-[7px] font-bold text-emerald-500">
                  ● Active
                </span>
              </div>

              <div className="space-y-2">
                {/* Task Item 1: Interactive Loop Target */}
                <div className="relative flex items-center justify-between overflow-hidden rounded-xl border border-border/60 bg-card p-2.5 text-[10px] transition-all duration-300">
                  <div>
                    <p className="leading-tight font-bold text-foreground">
                      Twitter Follow
                    </p>
                    <p className="mt-0.5 text-[8px] text-muted-foreground">
                      Reward: ₦20.0
                    </p>
                  </div>

                  {/* Floating click cursor indicator */}
                  <AnimatePresence>
                    {(taskState === "hover" || taskState === "clicking") && (
                      <motion.div
                        initial={{ opacity: 0, scale: 1.5, x: 28, y: 15 }}
                        animate={
                          taskState === "clicking"
                            ? { opacity: 1, scale: 0.75, x: 10, y: 5 }
                            : {
                                opacity: 1,
                                scale: 1,
                                x: [28, 18, 10],
                                y: [15, 8, 5],
                              }
                        }
                        exit={{ opacity: 0, scale: 1.4, x: -10, y: -10 }}
                        transition={{ duration: 0.7, ease: "easeOut" }}
                        className="pointer-events-none absolute z-50 flex size-4.5 items-center justify-center rounded-full border border-primary bg-primary/40 shadow-lg"
                      >
                        <div className="size-1.5 rounded-full bg-primary" />
                      </motion.div>
                    )}
                  </AnimatePresence>

                  {/* Floating +₦20 payout indicator */}
                  <AnimatePresence>
                    {taskState === "done" && (
                      <motion.span
                        initial={{ opacity: 0, y: 0 }}
                        animate={{ opacity: [0, 1, 1, 0], y: -26 }}
                        transition={{ duration: 1.8, times: [0, 0.2, 0.8, 1] }}
                        className="pointer-events-none absolute top-2 right-12 font-mono text-[10px] font-extrabold text-emerald-500"
                      >
                        +₦20.0
                      </motion.span>
                    )}
                  </AnimatePresence>

                  <div className="relative">
                    {taskState === "done" ? (
                      <span className="flex items-center gap-0.5 py-1 text-[9px] font-extrabold text-emerald-500">
                        <CheckCircle2 className="size-3.5 text-emerald-500" />
                        Done
                      </span>
                    ) : (
                      <button
                        className={`rounded-md px-2.5 py-1 text-[8px] font-bold transition-all duration-200 ${
                          taskState === "loading"
                            ? "animate-pulse bg-muted text-muted-foreground"
                            : "bg-primary text-primary-foreground hover:scale-105"
                        }`}
                      >
                        {taskState === "loading" ? "..." : "Go"}
                      </button>
                    )}
                  </div>
                </div>

                {/* Task Item 2 */}
                <div className="flex items-center justify-between rounded-xl border border-border/60 bg-card p-2.5 text-[10px]">
                  <div>
                    <p className="leading-tight font-bold text-foreground">
                      Telegram Group
                    </p>
                    <p className="mt-0.5 text-[8px] text-muted-foreground">
                      Reward: ₦30.0
                    </p>
                  </div>
                  <button className="rounded-md bg-primary/10 px-2.5 py-1 text-[8px] font-bold text-primary">
                    Go
                  </button>
                </div>
              </div>
            </div>

            {/* Inner bottom navbar navigation */}
            <div className="mt-2 flex justify-between border-t border-border/40 pt-2 text-[9px] font-bold text-muted-foreground">
              <span className="text-primary">Market</span>
              <span>My Tasks</span>
              <span>Wallet</span>
            </div>
          </div>
        </motion.div>

        {/* 3. Right Card: Wallet Balance (Glassmorphic) */}
        <motion.div
          animate={{
            y: [0, 10, 0],
          }}
          transition={{
            duration: 6,
            repeat: Infinity,
            ease: "easeInOut",
            delay: 0.8,
          }}
          whileHover={{ scale: 1.04 }}
          className="absolute top-10 -right-2 z-20 w-33.75 xs:-right-5 xs:w-[155px] sm:top-20 sm:-right-12 sm:w-50 md:-right-20 md:w-57.5"
        >
          <Card className="rounded-[18px] border border-white/20 bg-white/40 p-2.5 text-left shadow-2xl backdrop-blur-xl transition-all duration-300 hover:border-primary/45 hover:shadow-primary/10 sm:rounded-[24px] sm:p-4.5 dark:border-white/10 dark:bg-black/35">
            <div className="mb-2 flex items-center justify-between sm:mb-3">
              <div className="flex items-center gap-1 text-muted-foreground sm:gap-1.5">
                <div className="rounded-md bg-primary/10 p-0.5 text-primary sm:rounded-lg sm:p-1">
                  <Wallet className="size-3 sm:size-3.5" />
                </div>
                <p className="text-[8px] font-bold tracking-wider uppercase sm:text-[10px]">
                  Income
                </p>
              </div>
              <span className="flex items-center gap-0.5 rounded-full bg-emerald-500/10 px-1.5 py-0.5 text-[8px] font-bold text-emerald-600 sm:px-2 sm:text-[9px] dark:text-emerald-400">
                <svg
                  className="size-2 sm:size-2.5"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="3"
                  viewBox="0 0 24 24"
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    d="M4.5 19.5l15-15m0 0H8.25m11.25 0v11.25"
                  />
                </svg>
                +12.4%
              </span>
            </div>

            <p className="font-heading font-mono text-sm font-black text-foreground xs:text-base sm:text-2xl">
              ₦
              {balance.toLocaleString(undefined, {
                minimumFractionDigits: 2,
                maximumFractionDigits: 2,
              })}
            </p>

            {/* Progress goal bar */}
            <div className="mt-2 sm:mt-4">
              <div className="mb-1 flex items-center justify-between text-[8px] font-bold text-muted-foreground sm:text-[9px]">
                <span>Goal</span>
                <span>{Math.round(goalProgress)}%</span>
              </div>
              <div className="h-1.5 w-full overflow-hidden rounded-full bg-muted/60 sm:h-2 dark:bg-neutral-800/40">
                <motion.div
                  className="h-full bg-linear-to-r from-primary via-emerald-400 to-primary"
                  style={{
                    width: `${goalProgress}%`,
                    backgroundSize: "200% 100%",
                  }}
                  animate={{
                    backgroundPosition: ["0% center", "-200% center"],
                  }}
                  transition={{
                    ease: "linear",
                    duration: 2.5,
                    repeat: Infinity,
                  }}
                />
              </div>
            </div>
          </Card>
        </motion.div>
      </div>
    </section>
  )
}
