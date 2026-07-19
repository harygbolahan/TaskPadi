import { motion } from "framer-motion"
import { ArrowRight } from "lucide-react"

import { Card } from "@/components/ui/Card"
import { HOW_IT_WORKS_STEPS } from "@/data/HowItWorksSteps"
import { staggerContainer, fadeInUp } from "@/lib/motion"
import { cn } from "@/lib/utils"

export function HowItWorksSection() {
  return (
    <section id="how-it-works" className="relative mx-auto max-w-6xl px-6 py-24 overflow-hidden">
      {/* Background decorations */}
      <div className="absolute top-1/2 left-1/2 -z-10 h-72 w-72 -translate-x-1/2 -translate-y-1/2 rounded-full bg-primary/5 blur-[80px]" />

      <div className="mx-auto max-w-2xl text-center">
        <span className="text-xs font-bold uppercase tracking-widest text-primary bg-primary/10 px-3 py-1 rounded-full border border-primary/20">
          Easy Process
        </span>
        <h2 className="mt-4 font-heading text-3xl font-extrabold sm:text-4xl tracking-tight text-foreground">
          How it works
        </h2>
        <p className="mt-3 text-muted-foreground text-base">
          Four simple steps between you and your next payout.
        </p>
      </div>

      <div className="relative mt-24 pb-12 pt-8">
        
        {/* Animated Curved Connecting Wave Line (Desktop only) */}
        <div className="absolute inset-x-0 top-12 bottom-12 hidden lg:block -z-10">
          <svg className="w-full h-full text-primary/30 dark:text-primary/20" viewBox="0 0 800 100" fill="none" preserveAspectRatio="none">
            <motion.path
              d="M 100 25 C 200 25, 200 75, 300 75 C 400 75, 400 25, 500 25 C 600 25, 600 75, 700 75"
              stroke="currentColor"
              strokeWidth="2.5"
              strokeLinecap="round"
              strokeDasharray="6 8"
              animate={{ strokeDashoffset: [-28, 0] }}
              transition={{ duration: 5, repeat: Infinity, ease: "linear" }}
            />
          </svg>
        </div>

        <motion.div
          variants={staggerContainer}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, amount: 0.2 }}
          className="grid grid-cols-1 gap-8 sm:grid-cols-2 lg:grid-cols-4"
        >
          {HOW_IT_WORKS_STEPS.map((step, index) => {
            const isEven = index % 2 === 1
            return (
              <motion.div
                key={step.step}
                variants={fadeInUp}
                className={cn(
                  "group relative transition-all duration-300",
                  isEven ? "lg:translate-y-6" : "lg:-translate-y-6"
                )}
              >
                <Card className="relative h-full overflow-hidden rounded-2xl border border-border/60 bg-card/45 p-6 shadow-sm backdrop-blur-xs transition-all duration-300 hover:border-primary/50 hover:bg-card/85 hover:shadow-xl hover:-translate-y-1">
                  {/* Neon glow effect on hover */}
                  <div className="absolute -right-12 -top-12 -z-10 h-24 w-24 rounded-full bg-primary/10 opacity-0 blur-xl transition-opacity duration-300 group-hover:opacity-100" />

                  <div className="flex items-center justify-between">
                    {/* Icon container */}
                    <div className="flex size-12 items-center justify-center rounded-xl bg-primary/10 text-primary shadow-sm transition-all duration-300 group-hover:bg-primary group-hover:text-primary-foreground group-hover:scale-110">
                      <step.icon className="size-6" />
                    </div>

                    {/* Step number watermark */}
                    <span className="font-mono text-4xl font-extrabold text-foreground/5 transition-colors duration-300 group-hover:text-primary/10">
                      0{step.step}
                    </span>
                  </div>

                  <p className="mt-6 text-xs font-bold uppercase tracking-wider text-primary/70">
                    Step {step.step}
                  </p>
                  <h3 className="mt-1 font-heading text-lg font-bold text-foreground">
                    {step.title}
                  </h3>
                  <p className="mt-2 text-sm leading-relaxed text-muted-foreground">
                    {step.description}
                  </p>

                  {/* Connected staggered arrows pointing between cards */}
                  {index < 3 && (
                    <div
                      className={cn(
                        "absolute right-[-24px] hidden text-primary/45 lg:block transition-all duration-300 group-hover:translate-x-1",
                        isEven
                          ? "top-[35%] -rotate-[22deg] group-hover:-translate-y-0.5"
                          : "top-[65%] rotate-[22deg] group-hover:translate-y-0.5"
                      )}
                    >
                      <ArrowRight className="size-5" />
                    </div>
                  )}
                </Card>
              </motion.div>
            )
          })}
        </motion.div>
      </div>
    </section>
  )
}
