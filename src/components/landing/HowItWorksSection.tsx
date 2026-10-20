import { motion } from "framer-motion"

import { SectionHeading } from "@/components/landing/SectionHeading"
import { fadeInUp, staggerContainer } from "@/lib/motion"

const STEPS = [
  {
    title: "Sign Up",
    description: "Create your free Task Farm account in seconds — no deposit or card needed.",
  },
  {
    title: "Browse & Select",
    description: "Explore the marketplace and pick social media, app review or survey tasks that fit your time.",
  },
  {
    title: "Complete & Submit Proof",
    description: "Follow the simple instructions and upload your completion proof in one tap.",
  },
  {
    title: "Get Paid",
    description: "Watch your balance update and withdraw straight to your local bank account.",
  },
]

export function HowItWorksSection() {
  return (
    <section id="how-it-works" className="relative scroll-mt-16 bg-background px-4 py-20">
      <div className="mx-auto max-w-7xl">
        <SectionHeading
          title={
            <>
              How It <span className="text-primary">Works</span>
            </>
          }
          description="Get started and cash out in four simple steps."
        />

        <motion.ol
          variants={staggerContainer}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, amount: 0.2 }}
          className="grid grid-cols-1 gap-8 sm:grid-cols-2 lg:grid-cols-4"
        >
          {STEPS.map((step, i) => (
            <motion.li
              key={step.title}
              variants={fadeInUp}
              className="relative rounded-2xl border border-border bg-card p-8 text-center shadow-xs transition-all duration-300 hover:-translate-y-1 hover:shadow-xl"
            >
              <div className="mx-auto mb-5 flex size-14 items-center justify-center rounded-full bg-primary font-heading text-xl font-bold text-primary-foreground shadow-lg shadow-primary/30">
                {i + 1}
              </div>
              <h3 className="font-heading text-xl font-bold text-foreground">{step.title}</h3>
              <p className="mt-2 text-sm leading-relaxed text-muted-foreground">{step.description}</p>
            </motion.li>
          ))}
        </motion.ol>
      </div>
    </section>
  )
}
