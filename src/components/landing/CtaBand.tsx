import { Link } from "react-router-dom"
import { motion } from "framer-motion"
import { ArrowRight } from "lucide-react"

import { fadeInUp } from "@/lib/motion"

export function CtaBand() {
  return (
    <section className="relative overflow-hidden bg-linear-to-b from-background to-muted/40 px-4 py-24">
      <div className="pointer-events-none absolute inset-0" aria-hidden>
        <div className="absolute top-1/2 left-1/2 size-150 -translate-x-1/2 -translate-y-1/2 animate-pulse rounded-full bg-primary/10 blur-3xl" />
      </div>

      <motion.div
        variants={fadeInUp}
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true, amount: 0.4 }}
        className="relative mx-auto max-w-4xl text-center"
      >
        <h2 className="font-heading text-4xl font-bold text-foreground md:text-5xl">
          Ready to Get <span className="text-primary">Started</span>?
        </h2>
        <p className="mx-auto mt-6 mb-10 max-w-2xl text-lg leading-relaxed text-muted-foreground">
          Join thousands of earners and task creators already using Task Farm. Sign up free and
          complete your first task in minutes.
        </p>
        <div className="flex flex-col items-center justify-center gap-3 sm:flex-row sm:gap-4">
          <Link
            to="/register"
            className="group flex w-full items-center justify-center gap-2 rounded-full bg-primary px-10 py-5 text-base font-bold text-primary-foreground shadow-2xl shadow-primary/40 transition-all duration-300 hover:scale-105 hover:shadow-primary/60 sm:w-auto"
          >
            Create Free Account
            <ArrowRight className="size-5 transition-transform group-hover:translate-x-1" />
          </Link>
          <Link
            to="/login"
            className="flex w-full items-center justify-center rounded-full border-2 border-border bg-background/80 px-10 py-5 text-base font-bold text-foreground backdrop-blur-sm transition-all duration-300 hover:border-primary/50 hover:bg-muted sm:w-auto"
          >
            Sign In
          </Link>
        </div>
      </motion.div>
    </section>
  )
}
