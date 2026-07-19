import { motion } from "framer-motion"
import { Link } from "react-router-dom"
import { ArrowRight, Sparkles, DollarSign, Wallet, Users } from "lucide-react"

import { Button } from "@/components/ui/Button"
import { fadeInUp } from "@/lib/motion"

export function CtaBand() {
  return (
    <section className="relative mx-auto max-w-6xl px-6 py-24 overflow-hidden">
      {/* Immersive mesh backglows */}
      <div className="absolute -bottom-20 -left-20 -z-10 h-96 w-96 rounded-full bg-primary/10 blur-[120px] animate-pulse" />
      <div className="absolute -top-20 -right-20 -z-10 h-96 w-96 rounded-full bg-emerald-500/10 blur-[120px] animate-pulse" />

      <motion.div
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true, amount: 0.3 }}
        variants={fadeInUp}
        className="relative flex flex-col items-center gap-7 overflow-hidden rounded-[32px] bg-gradient-to-br from-neutral-900 via-emerald-950 to-neutral-950 border border-emerald-500/20 px-8 py-16 sm:py-20 text-center text-primary-foreground shadow-2xl z-10"
      >
        {/* Subtle grid pattern overlay */}
        <div className="absolute inset-0 bg-[linear-gradient(to_right,rgba(255,255,255,0.02)_1px,transparent_1px),linear-gradient(to_bottom,rgba(255,255,255,0.02)_1px,transparent_1px)] bg-[size:28px_28px] [mask-image:radial-gradient(ellipse_60%_50%_at_50%_50%,#000_80%,transparent_100%)] -z-10" />

        {/* Floating Glassmorphic Icons */}
        <motion.div
          animate={{ y: [0, -10, 0], rotate: [0, 8, 0] }}
          transition={{ duration: 4.5, repeat: Infinity, ease: "easeInOut" }}
          className="absolute left-8 top-10 hidden md:flex size-12 items-center justify-center rounded-xl bg-white/[0.06] border border-white/10 text-white backdrop-blur-md shadow-[0_8px_32px_0_rgba(0,0,0,0.2)]"
        >
          <DollarSign className="size-5.5 text-emerald-400" />
        </motion.div>

        <motion.div
          animate={{ y: [0, 10, 0], rotate: [0, -8, 0] }}
          transition={{ duration: 5, repeat: Infinity, ease: "easeInOut", delay: 0.6 }}
          className="absolute right-10 top-16 hidden md:flex size-12 items-center justify-center rounded-xl bg-white/[0.06] border border-white/10 text-white backdrop-blur-md shadow-[0_8px_32px_0_rgba(0,0,0,0.2)]"
        >
          <Wallet className="size-5.5 text-emerald-400" />
        </motion.div>

        <motion.div
          animate={{ y: [0, -8, 0] }}
          transition={{ duration: 5.5, repeat: Infinity, ease: "easeInOut", delay: 0.3 }}
          className="absolute left-16 bottom-10 hidden md:flex size-12 items-center justify-center rounded-xl bg-white/[0.06] border border-white/10 text-white backdrop-blur-md shadow-[0_8px_32px_0_rgba(0,0,0,0.2)]"
        >
          <Users className="size-5.5 text-emerald-400" />
        </motion.div>

        {/* Sparkle Badge */}
        <span className="inline-flex items-center gap-1.5 rounded-full bg-emerald-500/10 border border-emerald-500/25 px-3 py-1 text-xs font-semibold uppercase tracking-wider text-emerald-400 backdrop-blur-md">
          <Sparkles className="size-3.5 animate-spin-slow" /> Fast Setup
        </span>

        {/* Content */}
        <h2 className="font-heading text-3xl font-black tracking-tight sm:text-4xl lg:text-5xl max-w-xl leading-tight text-white">
          Ready to start earning steady rewards?
        </h2>
        <p className="max-w-md text-sm sm:text-base text-white/70 leading-relaxed">
          Join thousands of workers already getting paid for tasks they'd do anyway. Set up your profile and pick your first task in less than 2 minutes.
        </p>

        {/* Actions with proper high contrast buttons */}
        <div className="mt-3 flex flex-col sm:flex-row gap-3.5 w-full sm:w-auto items-center justify-center">
          <Button
            size="lg"
            nativeButton={false}
            render={<Link to="/register" />}
            className="w-full sm:w-auto gap-2 bg-white text-emerald-950 hover:bg-slate-100 font-bold transition-all shadow-lg hover:scale-[1.02]"
          >
            Create your free account
            <ArrowRight className="size-4" />
          </Button>
          <Button
            size="lg"
            variant="outline"
            nativeButton={false}
            render={<Link to="/login" />}
            className="w-full sm:w-auto border-white/20 text-white bg-accent-foreground hover:bg-white/10 hover:border-white/30 font-bold transition-all"
          >
            Log in to account
          </Button>
        </div>
      </motion.div>
    </section>
  )
}
