import { motion } from "framer-motion"

import { Card } from "@/components/ui/Card"
import { HOW_IT_WORKS_STEPS } from "@/data/HowItWorksSteps"
import { staggerContainer, fadeInUp } from "@/lib/motion"

export function HowItWorksSection() {
  return (
    <section id="how-it-works" className="mx-auto max-w-6xl px-6 py-20">
      <div className="mx-auto max-w-2xl text-center">
        <h2 className="text-3xl font-semibold sm:text-4xl">How it works</h2>
        <p className="mt-3 text-muted-foreground">
          Four simple steps between you and your next payout.
        </p>
      </div>

      <motion.div
        variants={staggerContainer}
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true, amount: 0.3 }}
        className="mt-12 grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4"
      >
        {HOW_IT_WORKS_STEPS.map((step) => (
          <motion.div key={step.step} variants={fadeInUp}>
            <Card className="h-full rounded-2xl p-6">
              <div className="flex size-10 items-center justify-center rounded-full bg-primary/10 text-primary">
                <step.icon className="size-5" />
              </div>
              <p className="mt-4 text-xs font-medium text-muted-foreground">
                Step {step.step}
              </p>
              <h3 className="mt-1 font-heading text-lg font-medium">{step.title}</h3>
              <p className="mt-2 text-sm text-muted-foreground">{step.description}</p>
            </Card>
          </motion.div>
        ))}
      </motion.div>
    </section>
  )
}
