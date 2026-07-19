import { motion } from "framer-motion"

import { TASK_CATEGORIES } from "@/data/TaskCategories"
import { staggerContainer, fadeInUp } from "@/lib/motion"
import { cn } from "@/lib/utils"

const CATEGORY_STYLES: Record<
  string,
  { glow: string; text: string; bg: string; badge: string; badgeText: string; subtitle: string }
> = {
  follow: {
    glow: "hover:shadow-blue-500/10 hover:border-blue-500/40 hover:bg-blue-500/[0.03]",
    text: "text-blue-500",
    bg: "bg-blue-500/10",
    badge: "Popular",
    badgeText: "bg-blue-500/10 text-blue-600 dark:text-blue-400 border border-blue-500/20",
    subtitle: "Est. time: 30s",
  },
  like: {
    glow: "hover:shadow-pink-500/10 hover:border-pink-500/40 hover:bg-pink-500/[0.03]",
    text: "text-pink-500",
    bg: "bg-pink-500/10",
    badge: "+₦15 Avg",
    badgeText: "bg-pink-500/10 text-pink-600 dark:text-pink-400 border border-pink-500/20",
    subtitle: "Est. time: 15s",
  },
  comment: {
    glow: "hover:shadow-indigo-500/10 hover:border-indigo-500/40 hover:bg-indigo-500/[0.03]",
    text: "text-indigo-500",
    bg: "bg-indigo-500/10",
    badge: "+₦25 Avg",
    badgeText: "bg-indigo-500/10 text-indigo-600 dark:text-indigo-400 border border-indigo-500/20",
    subtitle: "Est. time: 1m",
  },
  share: {
    glow: "hover:shadow-teal-500/10 hover:border-teal-500/40 hover:bg-teal-500/[0.03]",
    text: "text-teal-500",
    bg: "bg-teal-500/10",
    badge: "+₦30 Avg",
    badgeText: "bg-teal-500/10 text-teal-600 dark:text-teal-400 border border-teal-500/20",
    subtitle: "Est. time: 45s",
  },
  telegram: {
    glow: "hover:shadow-cyan-500/10 hover:border-cyan-500/40 hover:bg-cyan-500/[0.03]",
    text: "text-cyan-500",
    bg: "bg-cyan-500/10",
    badge: "Popular",
    badgeText: "bg-cyan-500/10 text-cyan-600 dark:text-cyan-400 border border-cyan-500/20",
    subtitle: "Est. time: 1m",
  },
  youtube: {
    glow: "hover:shadow-red-500/10 hover:border-red-500/40 hover:bg-red-500/[0.03]",
    text: "text-red-500",
    bg: "bg-red-500/10",
    badge: "High Reward",
    badgeText: "bg-red-500/10 text-red-600 dark:text-red-400 border border-red-500/20",
    subtitle: "Est. time: 2m",
  },
  download: {
    glow: "hover:shadow-amber-500/10 hover:border-amber-500/40 hover:bg-amber-500/[0.03]",
    text: "text-amber-500",
    bg: "bg-amber-500/10",
    badge: "₦150+ Avg",
    badgeText: "bg-amber-500/10 text-amber-600 dark:text-amber-400 border border-amber-500/20",
    subtitle: "Est. time: 3m",
  },
  visit: {
    glow: "hover:shadow-emerald-500/10 hover:border-emerald-500/40 hover:bg-emerald-500/[0.03]",
    text: "text-emerald-500",
    bg: "bg-emerald-500/10",
    badge: "+₦10 Avg",
    badgeText: "bg-emerald-500/10 text-emerald-600 dark:text-emerald-400 border border-emerald-500/20",
    subtitle: "Est. time: 1m",
  },
  vote: {
    glow: "hover:shadow-purple-500/10 hover:border-purple-500/40 hover:bg-purple-500/[0.03]",
    text: "text-purple-500",
    bg: "bg-purple-500/10",
    badge: "Quick",
    badgeText: "bg-purple-500/10 text-purple-600 dark:text-purple-400 border border-purple-500/20",
    subtitle: "Est. time: 30s",
  },
}

export function TaskCategoriesSection() {
  return (
    <section id="tasks" className="relative mx-auto max-w-6xl px-6 py-20 overflow-hidden">
      {/* Subtle light blobs */}
      <div className="absolute top-10 right-0 -z-10 h-64 w-64 rounded-full bg-emerald-500/[0.03] blur-[80px]" />
      <div className="absolute bottom-10 left-0 -z-10 h-64 w-64 rounded-full bg-primary/[0.03] blur-[80px]" />

      <div className="mx-auto max-w-2xl text-center">
        <span className="text-xs font-bold uppercase tracking-widest text-emerald-500 bg-emerald-500/10 px-3 py-1 rounded-full border border-emerald-500/20">
          Platforms
        </span>
        <h2 className="mt-4 font-heading text-3xl font-extrabold sm:text-4xl tracking-tight text-foreground">
          Tasks for every platform
        </h2>
        <p className="mt-3 text-muted-foreground text-base">
          New tasks are added daily across all the platforms you already use.
        </p>
      </div>

      {/* Flex container that wraps and centers items to keep layout balanced */}
      <motion.div
        variants={staggerContainer}
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true, amount: 0.1 }}
        className="mt-12 flex flex-wrap gap-4 sm:gap-6 justify-center w-full"
      >
        {TASK_CATEGORIES.map((category) => {
          const style = CATEGORY_STYLES[category.id] || {
            glow: "hover:shadow-primary/10 hover:border-primary/40",
            text: "text-primary",
            bg: "bg-primary/10",
            badge: "Task",
            badgeText: "bg-primary/10 text-primary",
            subtitle: "Est. time: 1m",
          }
          return (
            <motion.div
              key={category.id}
              variants={fadeInUp}
              whileHover={{ y: -6 }}
              className={cn(
                "group relative flex flex-col items-center gap-4 rounded-[24px] border border-border/80 bg-card/45 p-6 text-center shadow-xs transition-all duration-300 backdrop-blur-xs select-none",
                "w-[calc(50%-8px)] sm:w-[calc(33.33%-16px)] lg:w-[208px] shrink-0",
                style.glow
              )}
            >
              {/* Badge */}
              <span
                className={cn(
                  "absolute top-3.5 right-3.5 rounded-full px-2 py-0.5 text-[9px] font-bold tracking-wider",
                  style.badgeText
                )}
              >
                {style.badge}
              </span>

              {/* Icon Circle */}
              <div
                className={cn(
                  "flex size-12.5 items-center justify-center rounded-2xl transition-all duration-300 group-hover:scale-110",
                  style.bg,
                  style.text
                )}
              >
                <category.icon className="size-6" />
              </div>

              <div className="flex flex-col gap-1 mt-1.5">
                <p className="text-sm font-bold text-foreground leading-snug group-hover:text-primary transition-colors duration-200">
                  {category.label}
                </p>
                <p className="text-[10.5px] font-medium text-muted-foreground">
                  {style.subtitle}
                </p>
              </div>
            </motion.div>
          )
        })}
      </motion.div>
    </section>
  )
}
