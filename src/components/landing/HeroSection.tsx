import type { ComponentType } from "react"
import { Link } from "react-router-dom"
import { motion } from "framer-motion"
import { ArrowRight, MessageCircle, Send } from "lucide-react"

import { STATS } from "@/data/Stats"
import { InteractiveGrid } from "@/components/landing/InteractiveGrid"
import {
  FacebookIcon,
  InstagramIcon,
  TikTokIcon,
  XIcon,
  YoutubeIcon,
} from "@/components/landing/SocialIcons"

type FloatingIcon = {
  Icon: ComponentType<{ className?: string }>
  position: string
  size: string
  color: string
  drift: number
  tilt: number
  duration: number
  delay: number
}

const FLOATING_ICONS: FloatingIcon[] = [
  { Icon: FacebookIcon, position: "top-24 left-[10%]", size: "size-10 md:size-14", color: "text-blue-600", drift: -20, tilt: 5, duration: 8, delay: 0 },
  { Icon: InstagramIcon, position: "top-40 right-[15%]", size: "size-12 md:size-16", color: "text-pink-600", drift: 20, tilt: -5, duration: 10, delay: 1 },
  { Icon: XIcon, position: "bottom-32 left-[15%] hidden sm:block", size: "size-10 md:size-14", color: "text-foreground", drift: -15, tilt: 3, duration: 9, delay: 2 },
  { Icon: YoutubeIcon, position: "bottom-40 right-[10%]", size: "size-12 md:size-16", color: "text-red-600", drift: 25, tilt: -4, duration: 11, delay: 0.5 },
  { Icon: TikTokIcon, position: "top-1/2 left-[5%]", size: "size-10 md:size-14", color: "text-foreground", drift: -12, tilt: 4, duration: 10, delay: 3 },
  { Icon: Send, position: "top-1/3 right-[6%]", size: "size-8 md:size-12", color: "text-sky-500", drift: 18, tilt: -5, duration: 11, delay: 1.8 },
  { Icon: MessageCircle, position: "top-32 right-[30%]", size: "size-8 md:size-12", color: "text-green-500", drift: -20, tilt: 6, duration: 13, delay: 2.2 },
  { Icon: FacebookIcon, position: "bottom-6 right-[4%] hidden sm:block", size: "size-8 md:size-12", color: "text-blue-600", drift: 15, tilt: -3, duration: 9, delay: 3.5 },
]

const HERO_STATS = STATS.slice(0, 3)

export function HeroSection() {
  return (
    <section className="relative flex min-h-svh items-center justify-center overflow-hidden bg-linear-to-b from-muted/60 via-background to-muted/30 pt-20">
      <InteractiveGrid className="opacity-60" />

      {/* Ambient glows */}
      <div className="pointer-events-none absolute inset-0 overflow-hidden" aria-hidden>
        <div className="absolute top-1/4 left-1/4 size-96 animate-pulse rounded-full bg-primary/10 blur-3xl" />
        <div
          className="absolute right-1/4 bottom-1/4 size-96 animate-pulse rounded-full bg-primary/5 blur-3xl"
          style={{ animationDelay: "1s" }}
        />
      </div>

      {/* Drifting platform icons */}
      <div className="pointer-events-none absolute inset-0 overflow-hidden" aria-hidden>
        {FLOATING_ICONS.map(({ Icon, position, size, color, drift, tilt, duration, delay }, i) => (
          <motion.div
            key={i}
            animate={{ y: [0, drift, 0], rotate: [0, tilt, 0] }}
            transition={{ duration, delay, repeat: Infinity, ease: "easeInOut" }}
            className={`absolute opacity-10 ${position}`}
          >
            <Icon className={`${size} ${color}`} />
          </motion.div>
        ))}
      </div>

      {/* pointer-events pass through to the grid; interactive children opt back in */}
      <div className="pointer-events-none relative z-10 mx-auto max-w-6xl px-4 py-12 text-center">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
        >
          <div className="mb-8 inline-flex items-center gap-2 rounded-full border border-primary/20 bg-primary/10 px-5 py-2.5 backdrop-blur-sm">
            <span className="relative flex size-2">
              <span className="absolute inline-flex size-full animate-ping rounded-full bg-primary opacity-75" />
              <span className="relative inline-flex size-2 rounded-full bg-primary" />
            </span>
            <span className="text-sm font-semibold text-primary">
              Join {HERO_STATS[0].value} Active Earners
            </span>
          </div>
        </motion.div>

        <motion.h1
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.2, duration: 0.6 }}
          className="font-heading text-4xl font-bold tracking-tight text-foreground sm:text-5xl md:text-6xl"
        >
          <span className="block bg-linear-to-r from-foreground via-foreground/80 to-foreground bg-clip-text text-transparent">
            Turn Simple Tasks Into
          </span>
          <span className="relative mt-2 inline-block text-primary">
            Daily Income
            <svg
              className="absolute -bottom-1 left-0 w-full sm:-bottom-2"
              height="8"
              viewBox="0 0 200 8"
              fill="none"
              preserveAspectRatio="none"
              aria-hidden
            >
              <path
                d="M0 4C50 4 50 4 100 4C150 4 150 4 200 4"
                stroke="currentColor"
                strokeWidth="6"
                strokeLinecap="round"
              />
            </svg>
          </span>
        </motion.h1>

        <motion.p
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.4, duration: 0.6 }}
          className="mx-auto mt-8 mb-10 max-w-2xl px-4 text-base leading-relaxed text-muted-foreground sm:text-lg md:text-xl"
        >
          Complete verified social media tasks, test apps, and share reviews to earn
          instantly — or post your own tasks to grow your brand's reach.
        </motion.p>

        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.5, duration: 0.6 }}
          className="mb-12 flex flex-col items-center justify-center gap-3 sm:flex-row sm:gap-4 md:mb-16"
        >
          <Link
            to="/register"
            className="group pointer-events-auto flex w-full items-center justify-center gap-2 rounded-full bg-primary px-8 py-4 text-base font-bold text-primary-foreground shadow-2xl shadow-primary/30 transition-all duration-300 hover:scale-105 hover:shadow-primary/50 sm:w-auto"
          >
            Get Started Free
            <ArrowRight className="size-5 transition-transform group-hover:translate-x-1" />
          </Link>
          <Link
            to="/login"
            className="pointer-events-auto flex w-full items-center justify-center rounded-full border-2 border-border bg-background/80 px-8 py-4 text-base font-bold text-foreground backdrop-blur-sm transition-all duration-300 hover:border-primary/50 hover:bg-muted sm:w-auto"
          >
            Sign In
          </Link>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.6, duration: 0.6 }}
          className="mx-auto grid max-w-2xl grid-cols-3 gap-4 border-t border-border px-4 pt-6 sm:gap-8 sm:pt-8 md:gap-12"
        >
          {HERO_STATS.map((stat) => (
            <div key={stat.id}>
              <p className="font-heading text-2xl font-bold text-primary sm:text-3xl md:text-4xl">
                {stat.value}
              </p>
              <p className="mt-1 text-[10px] font-medium text-muted-foreground sm:text-xs md:text-sm">
                {stat.label}
              </p>
            </div>
          ))}
        </motion.div>
      </div>
    </section>
  )
}
