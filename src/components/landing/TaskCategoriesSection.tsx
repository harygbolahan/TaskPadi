import { ArrowRight, Sparkles } from "lucide-react"
import { Link } from "react-router-dom"

import { TASK_CATEGORIES } from "@/data/TaskCategories"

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

export function TaskCategoriesSection() {
  return (
    <section id="tasks" className="w-full bg-[#F8F9FF] py-14 md:py-20 px-4 md:px-8 lg:px-16 2xl:px-[10%] dark:bg-slate-900/40">
      <div className="mx-auto max-w-7xl">
        {/* Section Heading */}
        <div className="mb-12 text-center md:mb-16">
          <div className="mb-3 inline-flex items-center gap-1.5 rounded-full bg-blue-50 px-3.5 py-1 text-xs font-semibold text-[#3d4ef3] dark:bg-blue-950 dark:text-blue-300">
            <Sparkles className="size-3.5" />
            <span>Marketplace Categories</span>
          </div>
          <h2 className="font-heading text-3xl font-extrabold text-[#232434] sm:text-4xl md:text-5xl dark:text-white">
            Tasks for Every Social Platform
          </h2>
          <p className="mx-auto mt-3 max-w-lg text-base font-semibold text-[#5B5E86] sm:text-lg dark:text-slate-300">
            Fresh micro-tasks added every hour across the platforms you already use daily.
          </p>
        </div>

        {/* Categories Grid */}
        <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {TASK_CATEGORIES.map((cat) => {
            const Icon = cat.icon
            const details = CATEGORY_DETAILS[cat.id] || {
              desc: "Complete simple tasks and get credited instantly.",
              pay: "₦50 - ₦200",
              time: "1m",
            }

            return (
              <div
                key={cat.id}
                className="group flex flex-col justify-between rounded-3xl border border-gray-100 bg-white p-6 shadow-xs transition hover:-translate-y-1 hover:border-[#3d4ef3]/30 hover:shadow-xl duration-300 dark:border-slate-800 dark:bg-slate-900"
              >
                <div>
                  <div className="flex items-center justify-between">
                    <div className="flex size-12 items-center justify-center rounded-2xl bg-blue-50 text-[#3d4ef3] transition group-hover:scale-105 group-hover:bg-[#3d4ef3] group-hover:text-white dark:bg-slate-800">
                      <Icon className="size-6" />
                    </div>
                    <span className="rounded-full bg-emerald-50 px-3 py-1 text-xs font-bold text-emerald-600 dark:bg-emerald-950/60 dark:text-emerald-400">
                      {details.pay}
                    </span>
                  </div>

                  <h3 className="mt-5 font-heading text-xl font-bold text-[#232434] dark:text-white">
                    {cat.label}
                  </h3>
                  <p className="mt-2 text-sm leading-relaxed text-[#5B5E86] dark:text-slate-300">
                    {details.desc}
                  </p>
                </div>

                <div className="mt-6 flex items-center justify-between border-t border-gray-100 pt-4 dark:border-slate-800">
                  <span className="text-xs font-semibold text-gray-400">
                    Est. {details.time}
                  </span>
                  <Link
                    to="/register"
                    className="inline-flex items-center gap-1 text-xs font-bold text-[#3d4ef3] transition hover:translate-x-0.5"
                  >
                    <span>Browse tasks</span>
                    <ArrowRight className="size-3.5" />
                  </Link>
                </div>
              </div>
            )
          })}
        </div>
      </div>
    </section>
  )
}
