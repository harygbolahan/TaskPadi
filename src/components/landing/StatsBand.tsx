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
    <section className="relative overflow-hidden bg-white py-12 md:py-16 px-4 md:px-8 lg:px-16 2xl:px-[10%] dark:bg-slate-950">
      <motion.div
        variants={staggerContainer}
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true, amount: 0.3 }}
        className="mx-auto max-w-7xl"
      >
        <div className="rounded-3xl border border-gray-100 bg-[#F8F9FF] p-8 shadow-lg md:p-12 dark:border-slate-800 dark:bg-slate-900">
          <div className="grid grid-cols-2 gap-8 md:grid-cols-4">
            {STATS.map((stat) => {
              const Icon = STAT_ICONS[stat.id] || Globe
              return (
                <motion.div
                  key={stat.id}
                  variants={fadeInUp}
                  className="group flex flex-col items-center text-center"
                >
                  <div className="flex size-12 items-center justify-center rounded-2xl bg-blue-50 text-[#3d4ef3] transition-all duration-300 group-hover:scale-110 group-hover:bg-[#3d4ef3] group-hover:text-white dark:bg-slate-800">
                    <Icon className="size-6" />
                  </div>
                  <p className="mt-4 font-heading text-3xl font-extrabold text-[#232434] sm:text-4xl dark:text-white">
                    {stat.value}
                  </p>
                  <p className="mt-1 text-xs font-bold tracking-wider text-[#5B5E86] uppercase dark:text-slate-400">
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
