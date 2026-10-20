import type { ReactNode } from "react"
import { motion } from "framer-motion"

import { fadeInUp } from "@/lib/motion"

type SectionHeadingProps = {
  title: ReactNode
  description: string
}

/** Wrap the accented word in `<span className="text-primary">` inside `title`. */
export function SectionHeading({ title, description }: SectionHeadingProps) {
  return (
    <motion.div
      variants={fadeInUp}
      initial="hidden"
      whileInView="visible"
      viewport={{ once: true, amount: 0.4 }}
      className="mb-14 text-center md:mb-16"
    >
      <h2 className="font-heading text-3xl font-bold text-foreground sm:text-4xl md:text-5xl">
        {title}
      </h2>
      <p className="mx-auto mt-4 max-w-2xl text-base text-muted-foreground md:text-lg">
        {description}
      </p>
    </motion.div>
  )
}
