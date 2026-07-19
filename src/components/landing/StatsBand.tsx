import { motion } from "framer-motion"
import { Users, CheckSquare, Landmark, Globe } from "lucide-react"

import { STATS } from "@/data/Stats"
import { staggerContainer, fadeInUp } from "@/lib/motion"

const STAT_ICONS: Record<string, typeof Users> = {
  workers: Users,
  tasks: CheckSquare,
  paid: Landmark,
  countries: Globe,
}

export function StatsBand() {
  return (
    <section className="relative py-16 overflow-hidden">
      {/* Background grids and shapes */}
      <div className="absolute inset-0 bg-muted/30 dark:bg-muted/10 -z-20" />
      <div className="absolute inset-0 bg-[linear-gradient(to_right,rgba(128,128,128,0.02)_1px,transparent_1px),linear-gradient(to_bottom,rgba(128,128,128,0.02)_1px,transparent_1px)] bg-[size:24px_24px] [mask-image:radial-gradient(ellipse_60%_50%_at_50%_50%,#000_80%,transparent_100%)] -z-10" />

      <motion.div
        variants={staggerContainer}
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true, amount: 0.4 }}
        className="mx-auto max-w-6xl px-6"
      >
        <div className="rounded-3xl border border-border/50 bg-card/50 p-8 md:p-12 shadow-xl backdrop-blur-md">
          <div className="grid grid-cols-2 gap-8 md:grid-cols-4">
            {STATS.map((stat) => {
              const Icon = STAT_ICONS[stat.id] || Globe
              return (
                <motion.div
                  key={stat.id}
                  variants={fadeInUp}
                  className="flex flex-col items-center text-center group"
                >
                  <div className="flex size-11 items-center justify-center rounded-xl bg-primary/10 text-primary transition-all duration-350 group-hover:bg-primary group-hover:text-primary-foreground group-hover:scale-110">
                    <Icon className="size-5.5" />
                  </div>
                  <p className="mt-4 font-heading text-3xl font-black text-foreground tracking-tight sm:text-4xl">
                    <span className="bg-gradient-to-r from-primary to-emerald-500 bg-clip-text text-transparent group-hover:from-emerald-500 group-hover:to-primary transition-all duration-300">
                      {stat.value}
                    </span>
                  </p>
                  <p className="mt-1 text-xs font-semibold uppercase tracking-wider text-muted-foreground">
                    {stat.label}
                  </p>
                </motion.div>
              )
            })}
          </div>
        </div>
      </motion.div>
    </section>
  )
}
