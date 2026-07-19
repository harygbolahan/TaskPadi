import { Link } from "react-router-dom"
import { motion } from "framer-motion"
import { ArrowLeft, Leaf } from "lucide-react"

import { Card } from "@/components/ui/Card"
import { ThemeToggle } from "@/components/ThemeToggle"

export function PrivacyPage() {
  return (
    <div className="relative flex min-h-svh flex-col items-center justify-start bg-background px-6 py-12 overflow-hidden">
      {/* Glowing background light nodes */}
      <div className="absolute top-1/4 left-1/4 -z-10 h-80 w-80 rounded-full bg-primary/10 blur-[90px] dark:bg-primary/5" />
      <div className="absolute bottom-1/4 right-1/4 -z-10 h-80 w-80 rounded-full bg-indigo-500/10 blur-[90px] dark:bg-indigo-500/5 animate-pulse" />

      {/* Grid Pattern */}
      <div className="absolute inset-0 -z-20 bg-[linear-gradient(to_right,rgba(128,128,128,0.03)_1px,transparent_1px),linear-gradient(to_bottom,rgba(128,128,128,0.03)_1px,transparent_1px)] bg-[size:32px_32px] [mask-image:radial-gradient(ellipse_60%_50%_at_50%_50%,#000_80%,transparent_100%)]" />

      <div className="absolute top-6 right-6 z-20">
        <ThemeToggle />
      </div>

      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5, ease: "easeOut" }}
        className="w-full max-w-2xl z-10 flex flex-col gap-6"
      >
        {/* Top bar back link */}
        <div className="flex justify-between items-center">
          <Link
            to="/register"
            className="flex items-center gap-1.5 text-xs font-bold uppercase tracking-wider text-muted-foreground hover:text-foreground transition-colors"
          >
            <ArrowLeft className="size-4" />
            Back to sign up
          </Link>

          <Link to="/" className="flex items-center gap-1.5 font-heading text-sm font-bold tracking-tight text-foreground">
            <div className="flex size-6 items-center justify-center rounded-md bg-gradient-to-tr from-primary to-emerald-400 text-primary-foreground">
              <Leaf className="size-3.5" />
            </div>
            <span>Task Farm</span>
          </Link>
        </div>

        {/* Glassmorphic Document card */}
        <Card className="rounded-[32px] border border-border/80 dark:border-white/10 bg-white/45 dark:bg-black/35 p-8 sm:p-10 shadow-2xl backdrop-blur-md text-left">
          <h1 className="text-2xl font-extrabold font-heading text-foreground tracking-tight sm:text-3xl">
            Privacy Policy
          </h1>
          <p className="mt-1.5 text-xs text-muted-foreground">
            Last Updated: August 19, 2026
          </p>

          <div className="mt-8 space-y-6 text-sm text-foreground/80 leading-relaxed max-h-[50vh] overflow-y-auto pr-2 custom-scrollbar">
            <section>
              <h2 className="text-base font-extrabold text-foreground font-heading uppercase tracking-wide">
                1. Information We Collect
              </h2>
              <p className="mt-2">
                We collect personal information necessary to deliver services and process secure financial withdrawals. This includes:
              </p>
              <ul className="mt-2 list-disc pl-5 space-y-1.5">
                <li>Your name, email address, and profile settings during registration.</li>
                <li>Your bank account details, bank name, and payout metrics for processing withdrawals.</li>
                <li>Verify tasks data and screenshots submitted as verification proof.</li>
                <li>Device information (IP address, browser type) to detect double accounts and security threats.</li>
              </ul>
            </section>

            <section>
              <h2 className="text-base font-extrabold text-foreground font-heading uppercase tracking-wide">
                2. How We Use Your Information
              </h2>
              <p className="mt-2">
                We use the collected information to:
              </p>
              <ul className="mt-2 list-disc pl-5 space-y-1.5">
                <li>Verify completed tasks and credit the correct payout balances.</li>
                <li>Process bank transfers and verify cash-out authenticity.</li>
                <li>Maintain a safe workspace by preventing spam, bot networks, and multi-accounting.</li>
                <li>Offer client support and send account alerts.</li>
              </ul>
            </section>

            <section>
              <h2 className="text-base font-extrabold text-foreground font-heading uppercase tracking-wide">
                3. Information Sharing and Disclosure
              </h2>
              <p className="mt-2">
                We do not sell, trade, or rent your personal information to third parties. We share data only with trusted financial institutions to verify and process bank payouts, or when required by law enforcement to comply with security regulations.
              </p>
            </section>

            <section>
              <h2 className="text-base font-extrabold text-foreground font-heading uppercase tracking-wide">
                4. Data Security
              </h2>
              <p className="mt-2">
                Your data security is our priority. We employ advanced 256-bit SSL encryption to secure your profile and financial withdrawals, and store information in encrypted database containers.
              </p>
            </section>

            <section>
              <h2 className="text-base font-extrabold text-foreground font-heading uppercase tracking-wide">
                5. Cookie Policy
              </h2>
              <p className="mt-2">
                We use functional cookies to keep you signed in to your session and persist your display theme preferences. You can disable cookies in your browser settings, though some portal features may cease to load.
              </p>
            </section>
          </div>
        </Card>

        <p className="text-center text-xs text-muted-foreground">
          Have questions about your privacy? <a href="#" className="underline hover:text-foreground">Contact Privacy Officer</a>
        </p>
      </motion.div>
    </div>
  )
}
