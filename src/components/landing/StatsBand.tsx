import { motion } from "framer-motion"

import { STATS } from "@/data/Stats"
import { staggerContainer, fadeInUp } from "@/lib/motion"

export function StatsBand() {
  return (
    <section className="border-y border-border bg-muted/40">
      <motion.div
        variants={staggerContainer}
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true, amount: 0.4 }}
        className="mx-auto grid max-w-6xl grid-cols-2 gap-8 px-6 py-16 lg:grid-cols-4"
      >
        {STATS.map((stat) => (
          <motion.div key={stat.id} variants={fadeInUp} className="text-center">
            <p className="font-heading text-3xl font-semibold text-primary sm:text-4xl">
              {stat.value}
            </p>
            <p className="mt-1 text-sm text-muted-foreground">{stat.label}</p>
          </motion.div>
        ))}
      </motion.div>
    </section>
  )
}
