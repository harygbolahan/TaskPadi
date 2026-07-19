import { Link } from "react-router-dom"
import { motion } from "framer-motion"
import { Leaf } from "lucide-react"

import { ThemeToggle } from "@/components/ThemeToggle"

export function AuthLayout({
  title,
  description,
  children,
  footer,
}: {
  title: string
  description: string
  children: React.ReactNode
  footer?: React.ReactNode
}) {
  return (
    <div className="relative flex min-h-svh items-center justify-center bg-background px-6 py-12 overflow-hidden">
      {/* Glowing background light nodes */}
      <div className="absolute top-1/4 left-1/4 -z-10 h-80 w-80 rounded-full bg-primary/10 blur-[90px] dark:bg-primary/5" />
      <div className="absolute bottom-1/4 right-1/4 -z-10 h-80 w-80 rounded-full bg-indigo-500/10 blur-[90px] dark:bg-indigo-500/5 animate-pulse" />

      {/* Grid Pattern */}
      <div className="absolute inset-0 -z-20 bg-[linear-gradient(to_right,rgba(128,128,128,0.03)_1px,transparent_1px),linear-gradient(to_bottom,rgba(128,128,128,0.03)_1px,transparent_1px)] bg-[size:32px_32px] [mask-image:radial-gradient(ellipse_60%_50%_at_50%_50%,#000_80%,transparent_100%)]" />

      <div className="absolute top-6 right-6 z-20">
        <ThemeToggle />
      </div>

      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5, ease: "easeOut" }}
        className="w-full max-w-[390px] z-10"
      >
        {/* Brand Logo Header */}
        <Link
          to="/"
          className="mb-8 flex items-center justify-center gap-2.5 font-heading text-xl font-bold tracking-tight text-foreground transition-transform hover:scale-[1.02]"
        >
          <div className="flex size-8 items-center justify-center rounded-lg bg-gradient-to-tr from-primary to-emerald-400 text-primary-foreground">
            <Leaf className="size-4.5" />
          </div>
          <span className="bg-gradient-to-r from-foreground to-foreground/80 bg-clip-text text-transparent">
            Task Farm
          </span>
        </Link>

        {/* Glassmorphic Form Card */}
        <div className="rounded-[28px] border border-border/80 dark:border-white/10 bg-white/45 dark:bg-black/35 p-7 sm:p-8 shadow-2xl backdrop-blur-md">
          <div className="mb-6 text-center">
            <h1 className="text-xl font-extrabold tracking-tight text-foreground sm:text-2xl font-heading">
              {title}
            </h1>
            <p className="mt-2 text-xs sm:text-sm text-muted-foreground">
              {description}
            </p>
          </div>

          {children}
        </div>

        {/* Footer info links */}
        {footer ? (
          <p className="mt-5 text-center text-xs sm:text-sm text-muted-foreground">
            {footer}
          </p>
        ) : null}
      </motion.div>
    </div>
  )
}
