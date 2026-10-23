import { Link } from "react-router-dom"
import { motion } from "framer-motion"
import {} from "lucide-react"

import { ThemeToggle } from "@/components/ThemeToggle"
import { BrandLogo } from "@/components/brand/BrandLogo"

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
    <div className="relative flex min-h-svh items-center justify-center overflow-hidden bg-background px-6 py-12">
      {/* Glowing background light nodes */}
      <div className="absolute top-1/4 left-1/4 -z-10 h-80 w-80 rounded-full bg-primary/10 blur-[90px] dark:bg-primary/5" />
      <div className="absolute right-1/4 bottom-1/4 -z-10 h-80 w-80 animate-pulse rounded-full bg-brand-ink/10 blur-[90px] dark:bg-primary/10" />

      {/* Grid Pattern */}
      <div className="absolute inset-0 -z-20 bg-[linear-gradient(to_right,rgba(128,128,128,0.03)_1px,transparent_1px),linear-gradient(to_bottom,rgba(128,128,128,0.03)_1px,transparent_1px)] mask-[radial-gradient(ellipse_60%_50%_at_50%_50%,#000_80%,transparent_100%)] bg-size-[32px_32px]" />

      <div className="absolute top-6 right-6 z-20">
        <ThemeToggle />
      </div>

      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5, ease: "easeOut" }}
        className="z-10 w-full max-w-97.5"
      >
        {/* Brand Logo Header */}
        <Link
          to="/"
          aria-label="Taskpadi home"
          className="mb-8 flex items-center justify-center transition-transform hover:scale-[1.02]"
        >
          <BrandLogo className="h-9" />
        </Link>

        {/* Glassmorphic Form Card */}
        <div className="rounded-[28px] border border-border/80 bg-white/45 p-7 shadow-2xl backdrop-blur-md sm:p-8 dark:border-white/10 dark:bg-black/35">
          <div className="mb-6 text-center">
            <h1 className="font-heading text-xl font-extrabold tracking-tight text-foreground sm:text-2xl">
              {title}
            </h1>
            <p className="mt-2 text-xs text-muted-foreground sm:text-sm">
              {description}
            </p>
          </div>

          {children}
        </div>

        {/* Footer info links */}
        {footer ? (
          <p className="mt-5 text-center text-xs text-muted-foreground sm:text-sm">
            {footer}
          </p>
        ) : null}
      </motion.div>
    </div>
  )
}
