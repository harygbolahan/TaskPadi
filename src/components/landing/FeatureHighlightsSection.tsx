import { motion } from "framer-motion"

import { Card } from "@/components/ui/Card"
import { FEATURES } from "@/data/Features"
import { staggerContainer, fadeInUp } from "@/lib/motion"
import { cn } from "@/lib/utils"

export function FeatureHighlightsSection() {
  return (
    <section id="features" className="relative mx-auto max-w-6xl px-6 py-20 overflow-hidden">
      {/* Background decorations */}
      <div className="absolute top-1/4 left-1/4 -z-10 h-72 w-72 rounded-full bg-emerald-500/[0.02] blur-[80px]" />
      <div className="absolute bottom-1/4 right-1/4 -z-10 h-80 w-80 rounded-full bg-primary/[0.02] blur-[100px]" />

      <div className="mx-auto max-w-2xl text-center">
        <span className="text-xs font-bold uppercase tracking-widest text-primary bg-primary/10 px-3 py-1 rounded-full border border-primary/20">
          Features
        </span>
        <h2 className="mt-4 font-heading text-3xl font-extrabold sm:text-4xl tracking-tight text-foreground">
          Everything you need to earn
        </h2>
        <p className="mt-3 text-muted-foreground text-base">
          A complete toolkit for turning tasks into a reliable income stream.
        </p>
      </div>

      <motion.div
        variants={staggerContainer}
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true, amount: 0.15 }}
        className="mt-12 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3"
      >
        {FEATURES.map((feature) => (
          <motion.div
            key={feature.id}
            variants={fadeInUp}
            whileHover={{ y: -6 }}
            className="group h-full"
          >
            <Card
              className={cn(
                "relative h-full overflow-hidden rounded-3xl p-6 transition-all duration-300 border border-border/60 bg-card/40 shadow-xs backdrop-blur-xs hover:shadow-xl hover:border-primary/45",
                feature.highlighted && "bg-gradient-to-b from-card/70 to-primary/5 dark:to-primary/[0.04] border-primary/30 shadow-sm"
              )}
            >
              {/* Highlight badge/indicator */}
              {feature.highlighted && (
                <span className="absolute top-4 right-4 flex h-2 w-2">
                  <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-primary opacity-75"></span>
                  <span className="relative inline-flex size-2 rounded-full bg-primary"></span>
                </span>
              )}

              {/* Icon container */}
              <div
                className={cn(
                  "flex size-11 items-center justify-center rounded-xl transition-all duration-300 shadow-xs group-hover:scale-110",
                  feature.highlighted
                    ? "bg-gradient-to-tr from-primary to-emerald-400 text-primary-foreground shadow-md shadow-primary/15"
                    : "bg-muted text-foreground group-hover:bg-primary/10 group-hover:text-primary"
                )}
              >
                <feature.icon className="size-5.5" />
              </div>

              {/* Title */}
              <h3 className="mt-5 font-heading text-lg font-bold text-foreground tracking-tight group-hover:text-primary transition-colors duration-250">
                {feature.title}
              </h3>

              {/* Description */}
              <p className="mt-2.5 text-sm leading-relaxed text-muted-foreground">
                {feature.description}
              </p>

              {/* Bottom decorative highlight line */}
              <div className="absolute bottom-0 left-0 h-[3px] w-0 bg-gradient-to-r from-primary to-emerald-400 transition-all duration-350 group-hover:w-full" />
            </Card>
          </motion.div>
        ))}
      </motion.div>
    </section>
  )
}
