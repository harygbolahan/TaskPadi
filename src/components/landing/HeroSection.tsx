import { motion } from "framer-motion"
import { Link } from "react-router-dom"
import { ArrowRight, Sparkles } from "lucide-react"

import { Button } from "@/components/ui/Button"
import { Card } from "@/components/ui/Card"
import { staggerContainer, fadeInUp } from "@/lib/motion"

export function HeroSection() {
  return (
    <section className="mx-auto max-w-6xl px-6 pt-16 pb-20 sm:pt-24 sm:pb-28">
      <motion.div
        variants={staggerContainer}
        initial="hidden"
        animate="visible"
        className="grid items-center gap-12 lg:grid-cols-2"
      >
        <div className="flex flex-col gap-6">
          <motion.div variants={fadeInUp}>
            <span className="inline-flex items-center gap-1.5 rounded-full bg-primary/10 px-3 py-1 text-xs font-medium text-primary">
              <Sparkles className="size-3.5" />
              Earn money completing simple tasks
            </span>
          </motion.div>

          <motion.h1
            variants={fadeInUp}
            className="text-4xl leading-tight font-semibold sm:text-5xl"
          >
            Turn your spare time into steady income
          </motion.h1>

          <motion.p variants={fadeInUp} className="max-w-md text-lg text-muted-foreground">
            Follow, like, share, subscribe, and vote your way to real rewards.
            Task Farm connects you with paid social tasks from advertisers
            around the world — no experience required.
          </motion.p>

          <motion.div variants={fadeInUp} className="flex flex-col gap-3 sm:flex-row">
            <Button size="lg" nativeButton={false} render={<Link to="/register" />}>
              Start earning
              <ArrowRight />
            </Button>
            <Button
              size="lg"
              variant="outline"
              nativeButton={false}
              render={<a href="#tasks" />}
            >
              Browse tasks
            </Button>
          </motion.div>
        </div>

        <motion.div variants={fadeInUp} className="relative">
          <Card className="rounded-3xl bg-primary p-8 text-primary-foreground shadow-lg">
            <p className="text-sm font-medium opacity-80">Paid out to workers</p>
            <p className="mt-2 text-4xl font-semibold">$1,284,900+</p>
            <p className="mt-1 text-sm opacity-80">and growing every day</p>
          </Card>

          <Card className="absolute -bottom-6 -left-6 hidden rounded-2xl px-5 py-4 shadow-md sm:block">
            <p className="text-xs text-muted-foreground">Today's earnings</p>
            <p className="text-lg font-semibold">$18.50</p>
          </Card>

          <Card className="absolute -top-6 -right-4 hidden rounded-2xl px-5 py-4 shadow-md sm:block">
            <p className="text-xs text-muted-foreground">Active workers</p>
            <p className="text-lg font-semibold">50k+</p>
          </Card>
        </motion.div>
      </motion.div>
    </section>
  )
}
