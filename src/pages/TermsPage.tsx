import { Link } from "react-router-dom"
import { motion } from "framer-motion"
import { ArrowLeft, Leaf } from "lucide-react"

import { Card } from "@/components/ui/Card"
import { ThemeToggle } from "@/components/ThemeToggle"

export function TermsPage() {
  return (
    <div className="relative flex min-h-svh flex-col items-center justify-start overflow-hidden bg-background px-6 py-12">
      {/* Glowing background light nodes */}
      <div className="absolute top-1/4 left-1/4 -z-10 h-80 w-80 rounded-full bg-primary/10 blur-[90px] dark:bg-primary/5" />
      <div className="absolute right-1/4 bottom-1/4 -z-10 h-80 w-80 animate-pulse rounded-full bg-indigo-500/10 blur-[90px] dark:bg-indigo-500/5" />

      {/* Grid Pattern */}
      <div className="absolute inset-0 -z-20 bg-[linear-gradient(to_right,rgba(128,128,128,0.03)_1px,transparent_1px),linear-gradient(to_bottom,rgba(128,128,128,0.03)_1px,transparent_1px)] mask-[radial-gradient(ellipse_60%_50%_at_50%_50%,#000_80%,transparent_100%)] bg-size-[32px_32px]" />

      <div className="absolute top-6 right-6 z-20">
        <ThemeToggle />
      </div>

      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5, ease: "easeOut" }}
        className="z-10 flex w-full max-w-2xl flex-col gap-6"
      >
        {/* Top bar back link */}
        <div className="flex items-center justify-between">
          <Link
            to="/register"
            className="flex items-center gap-1.5 text-xs font-bold tracking-wider text-muted-foreground uppercase transition-colors hover:text-foreground"
          >
            <ArrowLeft className="size-4" />
            Back to sign up
          </Link>

          <Link
            to="/"
            className="flex items-center gap-1.5 font-heading text-sm font-bold tracking-tight text-foreground"
          >
            <div className="flex size-6 items-center justify-center rounded-md bg-linear-to-tr from-primary to-emerald-400 text-primary-foreground">
              <Leaf className="size-3.5" />
            </div>
            <span>Task Farm</span>
          </Link>
        </div>

        {/* Glassmorphic Document card */}
        <Card className="rounded-[32px] border border-border/80 bg-white/45 p-8 text-left shadow-2xl backdrop-blur-md sm:p-10 dark:border-white/10 dark:bg-black/35">
          <h1 className="font-heading text-2xl font-extrabold tracking-tight text-foreground sm:text-3xl">
            Terms of Service
          </h1>
          <p className="mt-1.5 text-xs text-muted-foreground">
            Last Updated: August 19, 2026
          </p>

          <div className="custom-scrollbar mt-8 max-h-[50vh] space-y-6 overflow-y-auto pr-2 text-sm leading-relaxed text-foreground/80">
            <section>
              <h2 className="font-heading text-base font-extrabold tracking-wide text-foreground uppercase">
                1. Acceptance of Terms
              </h2>
              <p className="mt-2">
                By accessing and using Task Farm ("Platform"), you agree to be
                bound by these Terms of Service and all applicable laws and
                regulations. If you do not agree to these terms, you are
                prohibited from using the Platform.
              </p>
            </section>

            <section>
              <h2 className="font-heading text-base font-extrabold tracking-wide text-foreground uppercase">
                2. User Account and Rules
              </h2>
              <p className="mt-2">
                To earn rewards on the Platform, you must create a verified user
                account. You agree to:
              </p>
              <ul className="mt-2 list-disc space-y-1.5 pl-5">
                <li>
                  Provide accurate, complete, and updated registration details.
                </li>
                <li>
                  Maintain the security and confidentiality of your password.
                </li>
                <li>
                  Not use bots, scripts, automated extensions, or multiple
                  accounts to complete tasks.
                </li>
                <li>Only submit genuine proof of completion for tasks.</li>
              </ul>
            </section>

            <section>
              <h2 className="font-heading text-base font-extrabold tracking-wide text-foreground uppercase">
                3. Task Verification and Payouts
              </h2>
              <p className="mt-2">
                All submitted tasks undergo rigorous automated and manual
                validation. Task Farm reserves the right to reject proofs that
                are incomplete, edited, fraudulent, or do not match the task
                rules. Valid earnings will be credited directly to your Platform
                balance, subject to withdrawal limits.
              </p>
            </section>

            <section>
              <h2 className="font-heading text-base font-extrabold tracking-wide text-foreground uppercase">
                4. Account Termination
              </h2>
              <p className="mt-2">
                We reserve the right to suspend or terminate accounts that
                violate our anti-fraud rules, use unauthorized automation, or
                engage in suspicious referral behavior. Terminated accounts
                forfeit any unpaid platform balance.
              </p>
            </section>

            <section>
              <h2 className="font-heading text-base font-extrabold tracking-wide text-foreground uppercase">
                5. Modifications to Terms
              </h2>
              <p className="mt-2">
                Task Farm reserves the right to revise these terms at any time
                without prior notice. By continuing to use the Platform, you
                agree to be bound by the current version of these Terms of
                Service.
              </p>
            </section>
          </div>
        </Card>

        <p className="text-center text-xs text-muted-foreground">
          Have questions about our terms?{" "}
          <a href="#" className="underline hover:text-foreground">
            Contact Support
          </a>
        </p>
      </motion.div>
    </div>
  )
}
