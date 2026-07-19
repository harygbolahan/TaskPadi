import { motion } from "framer-motion"
import { Link } from "react-router-dom"
import { ArrowRight, Sparkles, DollarSign, Wallet, Users } from "lucide-react"

import { Button } from "@/components/ui/Button"
import { fadeInUp } from "@/lib/motion"

export function CtaBand() {
  return (
    <section className="relative mx-auto max-w-6xl overflow-hidden px-6 py-24">
      {/* Immersive mesh backglows */}
      <div className="absolute -bottom-20 -left-20 -z-10 h-96 w-96 animate-pulse rounded-full bg-primary/10 blur-[120px]" />
      <div className="absolute -top-20 -right-20 -z-10 h-96 w-96 animate-pulse rounded-full bg-emerald-500/10 blur-[120px]" />

      <motion.div
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true, amount: 0.3 }}
        variants={fadeInUp}
        className="relative z-10 flex flex-col items-center gap-7 overflow-hidden rounded-[32px] border border-emerald-500/20 bg-linear-to-br from-neutral-900 via-emerald-950 to-neutral-950 px-8 py-16 text-center text-primary-foreground shadow-2xl sm:py-20"
      >
        {/* Subtle grid pattern overlay */}
        <div className="absolute inset-0 -z-10 bg-[linear-gradient(to_right,rgba(255,255,255,0.02)_1px,transparent_1px),linear-gradient(to_bottom,rgba(255,255,255,0.02)_1px,transparent_1px)] mask-[radial-gradient(ellipse_60%_50%_at_50%_50%,#000_80%,transparent_100%)] bg-size-[28px_28px]" />

        {/* Floating Glassmorphic Icons */}
        <motion.div
          animate={{ y: [0, -10, 0], rotate: [0, 8, 0] }}
          transition={{ duration: 4.5, repeat: Infinity, ease: "easeInOut" }}
          className="absolute top-10 left-8 hidden size-12 items-center justify-center rounded-xl border border-white/10 bg-white/6 text-white shadow-[0_8px_32px_0_rgba(0,0,0,0.2)] backdrop-blur-md md:flex"
        >
          <DollarSign className="size-5.5 text-emerald-400" />
        </motion.div>

        <motion.div
          animate={{ y: [0, 10, 0], rotate: [0, -8, 0] }}
          transition={{
            duration: 5,
            repeat: Infinity,
            ease: "easeInOut",
            delay: 0.6,
          }}
          className="absolute top-16 right-10 hidden size-12 items-center justify-center rounded-xl border border-white/10 bg-white/6 text-white shadow-[0_8px_32px_0_rgba(0,0,0,0.2)] backdrop-blur-md md:flex"
        >
          <Wallet className="size-5.5 text-emerald-400" />
        </motion.div>

        <motion.div
          animate={{ y: [0, -8, 0] }}
          transition={{
            duration: 5.5,
            repeat: Infinity,
            ease: "easeInOut",
            delay: 0.3,
          }}
          className="absolute bottom-10 left-16 hidden size-12 items-center justify-center rounded-xl border border-white/10 bg-white/6 text-white shadow-[0_8px_32px_0_rgba(0,0,0,0.2)] backdrop-blur-md md:flex"
        >
          <Users className="size-5.5 text-emerald-400" />
        </motion.div>

        {/* Sparkle Badge */}
        <span className="inline-flex items-center gap-1.5 rounded-full border border-emerald-500/25 bg-emerald-500/10 px-3 py-1 text-xs font-semibold tracking-wider text-emerald-400 uppercase backdrop-blur-md">
          <Sparkles className="animate-spin-slow size-3.5" /> Fast Setup
        </span>

        {/* Content */}
        <h2 className="max-w-xl font-heading text-3xl leading-tight font-black tracking-tight text-white sm:text-4xl lg:text-5xl">
          Ready to start earning steady rewards?
        </h2>
        <p className="max-w-md text-sm leading-relaxed text-white/70 sm:text-base">
          Join thousands of workers already getting paid for tasks they'd do
          anyway. Set up your profile and pick your first task in less than 2
          minutes.
        </p>

        {/* Actions with proper high contrast buttons */}
        <div className="mt-3 flex w-full flex-col items-center justify-center gap-3.5 sm:w-auto sm:flex-row">
          <Button
            size="lg"
            nativeButton={false}
            render={<Link to="/register" />}
            className="w-full gap-2 bg-white font-bold text-emerald-950 shadow-lg transition-all hover:scale-[1.02] hover:bg-slate-100 sm:w-auto"
          >
            Create your free account
            <ArrowRight className="size-4" />
          </Button>
          <Button
            size="lg"
            variant="outline"
            nativeButton={false}
            render={<Link to="/login" />}
            className="w-full border-white/20 bg-accent-foreground font-bold text-white transition-all hover:border-white/30 hover:bg-white/10 sm:w-auto"
          >
            Log in to account
          </Button>
        </div>
      </motion.div>
    </section>
  )
}
