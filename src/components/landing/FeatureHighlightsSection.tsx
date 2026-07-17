import { motion } from "framer-motion"

import { Card } from "@/components/ui/Card"
import { FEATURES } from "@/data/Features"
import { staggerContainer, fadeInUp } from "@/lib/motion"
import { cn } from "@/lib/utils"

export function FeatureHighlightsSection() {
  return (
    <section id="features" className="mx-auto max-w-6xl px-6 py-20">
      <div className="mx-auto max-w-2xl text-center">
        <h2 className="text-3xl font-semibold sm:text-4xl">
          Everything you need to earn
        </h2>
        <p className="mt-3 text-muted-foreground">
          A complete toolkit for turning tasks into a reliable income stream.
        </p>
      </div>

      <motion.div
        variants={staggerContainer}
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true, amount: 0.3 }}
        className="mt-12 grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3"
      >
        {FEATURES.map((feature) => (
          <motion.div key={feature.id} variants={fadeInUp} whileHover={{ y: -4 }}>
            <Card
              className={cn(
                "h-full rounded-2xl p-6 transition-shadow hover:shadow-lg",
                feature.highlighted && "bg-primary text-primary-foreground"
              )}
            >
              <div
                className={cn(
                  "flex size-10 items-center justify-center rounded-full bg-primary/10 text-primary",
                  feature.highlighted && "bg-primary-foreground/15 text-primary-foreground"
                )}
              >
                <feature.icon className="size-5" />
              </div>
              <h3 className="mt-4 font-heading text-lg font-medium">{feature.title}</h3>
              <p
                className={cn(
                  "mt-2 text-sm text-muted-foreground",
                  feature.highlighted && "text-primary-foreground/80"
                )}
              >
                {feature.description}
              </p>
            </Card>
          </motion.div>
        ))}
      </motion.div>
    </section>
  )
}
