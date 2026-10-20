import { ArrowRight } from "lucide-react"
import { Link } from "react-router-dom"
import { motion } from "framer-motion"

import { TASK_CATEGORIES } from "@/data/TaskCategories"
import { SectionHeading } from "@/components/landing/SectionHeading"
import { fadeInUp, staggerContainer } from "@/lib/motion"

const CATEGORY_DETAILS: Record<string, { desc: string; pay: string; time: string }> = {
  follow: { desc: "Follow targeted creator & business accounts on Instagram, X, and TikTok.", pay: "₦50 - ₦150", time: "30s" },
  like: { desc: "Like featured posts, reels, and photos to boost organic reach.", pay: "₦25 - ₦80", time: "15s" },
  comment: { desc: "Leave authentic comments and feedback on campaign videos and announcements.", pay: "₦75 - ₦250", time: "1m" },
  share: { desc: "Repost or share campaign links to your personal stories and timelines.", pay: "₦80 - ₦300", time: "45s" },
  telegram: { desc: "Join curated Telegram crypto, community, and announcement channels.", pay: "₦60 - ₦200", time: "30s" },
  youtube: { desc: "Subscribe to verified YouTube channels, like shorts, and watch videos.", pay: "₦100 - ₦450", time: "2m" },
  download: { desc: "Download, install, and test emerging mobile apps and fintech products.", pay: "₦350 - ₦1,200", time: "3m" },
  visit: { desc: "Visit sponsored landing pages, blogs, and websites for 60 seconds.", pay: "₦40 - ₦120", time: "1m" },
  vote: { desc: "Participate in brand polls, community votes, and quick feedback surveys.", pay: "₦50 - ₦180", time: "30s" },
}

const FALLBACK_DETAILS = {
  desc: "Complete simple tasks and get credited instantly.",
  pay: "₦50 - ₦200",
  time: "1m",
}

export function TaskCategoriesSection() {
  return (
    <section id="tasks" className="relative scroll-mt-16 bg-muted/40 px-4 py-20">
      <div className="mx-auto max-w-7xl">
        <SectionHeading
          title={
            <>
              Tasks for Every <span className="text-primary">Platform</span>
            </>
          }
          description="Fresh micro-tasks added every hour across the platforms you already use daily."
        />

        <motion.div
          variants={staggerContainer}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, amount: 0.1 }}
          className="grid grid-cols-1 gap-8 sm:grid-cols-2 lg:grid-cols-3"
        >
          {TASK_CATEGORIES.map((cat) => {
            const Icon = cat.icon
            const details = CATEGORY_DETAILS[cat.id] ?? FALLBACK_DETAILS

            return (
              <motion.div
                key={cat.id}
                variants={fadeInUp}
                className="group flex flex-col justify-between rounded-2xl border border-border bg-card p-6 shadow-xs transition-all duration-300 hover:-translate-y-1 hover:border-primary/30 hover:shadow-xl"
              >
                <div>
                  <div className="flex items-center justify-between">
                    <div className="flex size-12 items-center justify-center rounded-xl bg-primary/10 text-primary transition-colors group-hover:bg-primary group-hover:text-primary-foreground">
                      <Icon className="size-6" />
                    </div>
                    <span className="rounded-full bg-primary/10 px-3 py-1 text-xs font-bold text-primary">
                      {details.pay}
                    </span>
                  </div>

                  <h3 className="mt-5 font-heading text-xl font-bold text-foreground">{cat.label}</h3>
                  <p className="mt-2 text-sm leading-relaxed text-muted-foreground">{details.desc}</p>
                </div>

                <div className="mt-6 flex items-center justify-between border-t border-border pt-4">
                  <span className="text-xs font-medium text-muted-foreground">Est. {details.time}</span>
                  <Link
                    to="/register"
                    className="inline-flex items-center gap-1 text-xs font-bold text-primary transition-transform hover:translate-x-0.5"
                  >
                    Browse tasks
                    <ArrowRight className="size-3.5" />
                  </Link>
                </div>
              </motion.div>
            )
          })}
        </motion.div>
      </div>
    </section>
  )
}
