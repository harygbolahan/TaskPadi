import { motion } from "framer-motion"

import { TASK_CATEGORIES } from "@/data/TaskCategories"
import { staggerContainer, fadeInUp } from "@/lib/motion"

export function TaskCategoriesSection() {
  return (
    <section id="tasks" className="mx-auto max-w-6xl px-6 py-20">
      <div className="mx-auto max-w-2xl text-center">
        <h2 className="text-3xl font-semibold sm:text-4xl">Tasks for every platform</h2>
        <p className="mt-3 text-muted-foreground">
          New tasks are added daily across all the platforms you already use.
        </p>
      </div>

      <motion.div
        variants={staggerContainer}
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true, amount: 0.3 }}
        className="mt-12 grid grid-cols-2 gap-4 sm:grid-cols-3 lg:grid-cols-5"
      >
        {TASK_CATEGORIES.map((category) => (
          <motion.div
            key={category.id}
            variants={fadeInUp}
            className="flex flex-col items-center gap-3 rounded-2xl border border-border p-5 text-center transition-colors hover:border-primary/40 hover:bg-primary/5"
          >
            <div className="flex size-11 items-center justify-center rounded-full bg-muted">
              <category.icon className="size-5 text-foreground" />
            </div>
            <p className="text-sm font-medium">{category.label}</p>
          </motion.div>
        ))}
      </motion.div>
    </section>
  )
}
