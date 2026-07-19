import { Link } from "react-router-dom"
import { motion, type Variants } from "framer-motion"
import { Home, Compass, ArrowLeft, Leaf, Landmark } from "lucide-react"

import { Button } from "@/components/ui/Button"

export function NotFoundPage() {
  // Animation variants
  const containerVariants: Variants = {
    hidden: { opacity: 0, y: 30 },
    visible: {
      opacity: 1,
      y: 0,
      transition: {
        duration: 0.6,
        ease: "easeOut",
        staggerChildren: 0.1,
      },
    },
  }

  const itemVariants: Variants = {
    hidden: { opacity: 0, y: 20 },
    visible: { opacity: 1, y: 0, transition: { duration: 0.4 } },
  }

  return (
    <div className="relative flex min-h-svh flex-col items-center justify-center overflow-hidden bg-background p-6">
      {/* Subtle Grid Background */}
      <div className="absolute inset-0 bg-[linear-gradient(to_right,rgba(128,128,128,0.05)_1px,transparent_1px),linear-gradient(to_bottom,rgba(128,128,128,0.05)_1px,transparent_1px)] bg-[size:24px_24px] [mask-image:radial-gradient(ellipse_60%_50%_at_50%_50%,#000_70%,transparent_100%)]" />

      {/* Glowing Ambient Blobs */}
      <div className="absolute top-1/4 left-1/4 -z-10 h-72 w-72 rounded-full bg-primary/10 blur-[80px]" />
      <div className="absolute bottom-1/4 right-1/4 -z-10 h-72 w-72 rounded-full bg-emerald-500/10 blur-[80px]" />

      <motion.div
        variants={containerVariants}
        initial="hidden"
        animate="visible"
        className="relative z-10 mx-auto flex max-w-md w-full flex-col items-center justify-center text-center"
      >
        {/* Animated Custom Farm SVG Illustration */}
        <motion.div
          animate={{
            y: [0, -12, 0],
          }}
          transition={{
            duration: 4,
            repeat: Infinity,
            ease: "easeInOut",
          }}
          className="mb-8 flex h-40 w-40 items-center justify-center rounded-full bg-card/45 shadow-inner backdrop-blur-sm border border-border/50"
        >
          <svg
            viewBox="0 0 200 200"
            className="h-32 w-32 drop-shadow-[0_10px_15px_rgba(var(--color-primary),0.2)]"
            fill="none"
            xmlns="http://www.w3.org/2000/svg"
          >
            {/* Soft Shadow on Island */}
            <ellipse cx="100" cy="145" rx="55" ry="12" fill="currentColor" className="text-foreground/5" />
            
            {/* The Floating Dirt Island */}
            <path
              d="M45 130 C45 130, 40 145, 100 150 C160 145, 155 130, 155 130 C155 130, 150 120, 100 120 C50 120, 45 130, 45 130Z"
              fill="currentColor"
              className="text-amber-850/80 dark:text-amber-900/60"
            />
            {/* Grassy Top */}
            <path
              d="M45 130 C45 130, 60 138, 100 138 C140 138, 155 130, 155 130 C155 130, 150 120, 100 120 C50 120, 45 130, 45 130Z"
              fill="currentColor"
              className="text-emerald-500 dark:text-emerald-600"
            />
            
            {/* Glowing Seedling */}
            {/* Stem */}
            <motion.path
              d="M100 120 Q95 90, 105 65"
              stroke="currentColor"
              strokeWidth="5"
              strokeLinecap="round"
              className="text-emerald-400 dark:text-emerald-500"
              animate={{ pathLength: [0.9, 1, 0.9] }}
              transition={{ duration: 2, repeat: Infinity, ease: "easeInOut" }}
            />
            {/* Leaves */}
            <motion.path
              d="M105 65 C105 65, 125 55, 128 70 C125 80, 105 75, 105 75 Z"
              fill="currentColor"
              className="text-primary"
              animate={{ rotate: [0, 5, 0], scale: [1, 1.05, 1] }}
              transition={{ duration: 3, repeat: Infinity, ease: "easeInOut" }}
              style={{ transformOrigin: "105px 75px" }}
            />
            <motion.path
              d="M98 85 C98 85, 78 80, 75 92 C80 100, 96 95, 96 95 Z"
              fill="currentColor"
              className="text-primary/90"
              animate={{ rotate: [0, -5, 0], scale: [1, 1.05, 1] }}
              transition={{ duration: 3.5, repeat: Infinity, ease: "easeInOut" }}
              style={{ transformOrigin: "96px 95px" }}
            />
            
            {/* Sparkles / Fireflies */}
            <motion.circle
              cx="75"
              cy="60"
              r="3"
              fill="currentColor"
              className="text-emerald-300"
              animate={{ opacity: [0.2, 1, 0.2], y: [0, -8, 0] }}
              transition={{ duration: 2.5, repeat: Infinity }}
            />
            <motion.circle
              cx="125"
              cy="85"
              r="2.5"
              fill="currentColor"
              className="text-emerald-300"
              animate={{ opacity: [0.1, 0.9, 0.1], y: [0, -12, 0] }}
              transition={{ duration: 3, repeat: Infinity, delay: 0.5 }}
            />
            <motion.circle
              cx="92"
              cy="45"
              r="4"
              fill="currentColor"
              className="text-emerald-200"
              animate={{ opacity: [0.3, 1, 0.3], scale: [0.8, 1.2, 0.8] }}
              transition={{ duration: 2, repeat: Infinity, delay: 0.2 }}
            />
          </svg>
        </motion.div>

        {/* 404 Glassmorphic Header */}
        <motion.div variants={itemVariants} className="mb-4">
          <span className="inline-flex items-center gap-1.5 rounded-full bg-emerald-500/10 px-3 py-1 text-xs font-semibold text-emerald-600 dark:text-emerald-400 border border-emerald-500/20">
            <Leaf className="size-3.5 animate-pulse" /> Error 404
          </span>
        </motion.div>

        <motion.h1
          variants={itemVariants}
          className="bg-gradient-to-b from-foreground to-foreground/75 bg-clip-text text-5xl font-extrabold tracking-tight text-transparent sm:text-6xl"
        >
          Lost in the Fields?
        </motion.h1>

        <motion.p
          variants={itemVariants}
          className="mt-4 text-base text-muted-foreground leading-relaxed max-w-sm"
        >
          Looks like you've wandered off the track. The crops are green here, but there is no page growing at this location.
        </motion.p>

        {/* Call to Actions */}
        <motion.div
          variants={itemVariants}
          className="mt-8 flex flex-col sm:flex-row gap-3 w-full sm:w-auto"
        >
          <Button
            nativeButton={false}
            render={<Link to="/" />}
            className="gap-2 shadow-lg shadow-primary/20 hover:shadow-primary/30 transition-all font-semibold"
          >
            <Home className="size-4" />
            Back Home
          </Button>
          <Button
            variant="outline"
            nativeButton={false}
            render={<Link to="/tasks" />}
            className="gap-2 shadow-sm font-semibold"
          >
            <Compass className="size-4" />
            Explore Tasks
          </Button>
        </motion.div>

        {/* Quick Links section */}
        <motion.div
          variants={itemVariants}
          className="mt-12 w-full border-t border-border/50 pt-8"
        >
          <p className="text-xs font-medium uppercase tracking-wider text-muted-foreground/80">
            Or try one of these pages
          </p>
          <div className="mt-4 grid grid-cols-2 gap-2 text-sm sm:grid-cols-4">
            <Link
              to="/dashboard"
              className="flex items-center justify-center gap-1.5 rounded-lg border border-border/40 bg-card/30 p-2 text-muted-foreground hover:border-primary/40 hover:bg-primary/5 hover:text-foreground transition-all duration-200"
            >
              <Landmark className="size-3.5" />
              <span>Dashboard</span>
            </Link>
            <Link
              to="/wallet"
              className="flex items-center justify-center gap-1.5 rounded-lg border border-border/40 bg-card/30 p-2 text-muted-foreground hover:border-primary/40 hover:bg-primary/5 hover:text-foreground transition-all duration-200"
            >
              <Landmark className="size-3.5" />
              <span>Wallet</span>
            </Link>
            <Link
              to="/referrals"
              className="flex items-center justify-center gap-1.5 rounded-lg border border-border/40 bg-card/30 p-2 text-muted-foreground hover:border-primary/40 hover:bg-primary/5 hover:text-foreground transition-all duration-200"
            >
              <Compass className="size-3.5" />
              <span>Referrals</span>
            </Link>
            <Link
              to="/profile"
              className="flex items-center justify-center gap-1.5 rounded-lg border border-border/40 bg-card/30 p-2 text-muted-foreground hover:border-primary/40 hover:bg-primary/5 hover:text-foreground transition-all duration-200"
            >
              <ArrowLeft className="size-3.5" strokeWidth={2.5} />
              <span>Profile</span>
            </Link>
          </div>
        </motion.div>
      </motion.div>
    </div>
  )
}
