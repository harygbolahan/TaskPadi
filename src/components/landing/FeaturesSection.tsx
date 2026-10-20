import { motion } from "framer-motion"
import { CheckCircle2, Cpu, DollarSign, Headphones, Users, Zap } from "lucide-react"

import { SectionHeading } from "@/components/landing/SectionHeading"
import { fadeInUp, staggerContainer } from "@/lib/motion"

const FEATURES = [
  {
    icon: CheckCircle2,
    title: "Verified, High-Paying Tasks",
    description:
      "Genuine micro-tasks across Instagram, TikTok, X, YouTube and mobile apps — all vetted, with guaranteed payouts.",
  },
  {
    icon: Zap,
    title: "Instant Withdrawals",
    description:
      "Get paid right after verification. Cash out to your local bank account with no delays and no hidden deductions.",
  },
  {
    icon: DollarSign,
    title: "Fair, Top-Tier Rates",
    description:
      "Up to 85% of every client task budget goes straight to the earner who completes it.",
  },
  {
    icon: Cpu,
    title: "Automated Proof Checks",
    description:
      "Our verification engine reviews your proof within minutes, so approved earnings hit your wallet without the wait.",
  },
  {
    icon: Users,
    title: "Earn With Referrals",
    description:
      "Start with zero capital. Invite friends and keep lifetime commissions on every task they complete.",
  },
  {
    icon: Headphones,
    title: "24/7 Human Support",
    description:
      "Tickets, live chat, WhatsApp and Telegram — payout questions and disputes get resolved quickly.",
  },
]

export function FeaturesSection() {
  return (
    <section id="features" className="relative scroll-mt-16 bg-muted/40 px-4 py-20">
      <div className="mx-auto max-w-7xl">
        <SectionHeading
          title={
            <>
              Everything You Need to <span className="text-primary">Earn</span>
            </>
          }
          description="Task Farm gives you a seamless, reliable way to turn spare minutes into real money."
        />

        <motion.div
          variants={staggerContainer}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, amount: 0.2 }}
          className="grid grid-cols-1 gap-8 md:grid-cols-2 lg:grid-cols-3"
        >
          {FEATURES.map(({ icon: Icon, title, description }) => (
            <motion.div
              key={title}
              variants={fadeInUp}
              className="group rounded-2xl border border-border bg-card p-8 shadow-xs transition-all duration-300 hover:-translate-y-1 hover:border-primary/30 hover:shadow-xl"
            >
              <div className="mb-5 flex size-12 items-center justify-center rounded-xl bg-primary/10 text-primary transition-colors group-hover:bg-primary group-hover:text-primary-foreground">
                <Icon className="size-6" />
              </div>
              <h3 className="font-heading text-xl font-bold text-foreground">{title}</h3>
              <p className="mt-2 text-sm leading-relaxed text-muted-foreground">{description}</p>
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  )
}
