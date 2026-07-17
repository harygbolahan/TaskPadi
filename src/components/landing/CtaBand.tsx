import { motion } from "framer-motion"
import { Link } from "react-router-dom"
import { ArrowRight } from "lucide-react"

import { Button } from "@/components/ui/Button"
import { fadeInUp } from "@/lib/motion"

export function CtaBand() {
  return (
    <section className="mx-auto max-w-6xl px-6 py-20">
      <motion.div
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true, amount: 0.4 }}
        variants={fadeInUp}
        className="flex flex-col items-center gap-6 rounded-3xl bg-primary px-8 py-16 text-center text-primary-foreground"
      >
        <h2 className="text-3xl font-semibold sm:text-4xl">
          Ready to start earning?
        </h2>
        <p className="max-w-md text-primary-foreground/80">
          Join thousands of workers already getting paid for tasks they'd do
          anyway.
        </p>
        <Button size="lg" variant="secondary" nativeButton={false} render={<Link to="/register" />}>
          Create your free account
          <ArrowRight />
        </Button>
      </motion.div>
    </section>
  )
}
