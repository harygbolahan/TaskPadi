import * as React from "react"
import { Link } from "react-router-dom"
import { Menu, X, Leaf } from "lucide-react"
import { motion } from "framer-motion"

import { ThemeToggle } from "@/components/ThemeToggle"

const NAV_LINKS = [
  { href: "#features", label: "Features" },
  { href: "#how-it-works", label: "How It Works" },
  { href: "#tasks", label: "Tasks" },
  { href: "#testimonials", label: "Testimonials" },
  { href: "#faq", label: "FAQ" },
]

const LINK_CLASS = "font-medium text-muted-foreground transition-colors hover:text-primary"

function Brand() {
  return (
    <Link to="/" className="flex items-center gap-2">
      <div className="flex size-8 items-center justify-center rounded-lg bg-primary text-primary-foreground">
        <Leaf className="size-4.5" />
      </div>
      <span className="font-heading text-2xl font-bold text-foreground">
        Task<span className="text-primary">Farm</span>
      </span>
    </Link>
  )
}

export function LandingNav() {
  const [open, setOpen] = React.useState(false)

  return (
    <header className="fixed inset-x-0 top-0 z-50 border-b border-border bg-background/80 backdrop-blur-md">
      <nav className="mx-auto flex h-16 max-w-7xl items-center justify-between px-4 sm:px-6 lg:px-8">
        <Brand />

        <div className="hidden items-center gap-8 md:flex">
          {NAV_LINKS.map((link) => (
            <a key={link.href} href={link.href} className={LINK_CLASS}>
              {link.label}
            </a>
          ))}
          <Link to="/login" className={LINK_CLASS}>
            Sign In
          </Link>
          <ThemeToggle />
          <Link
            to="/register"
            className="rounded-full bg-primary px-5 py-2 text-sm font-semibold text-primary-foreground transition hover:bg-primary/90"
          >
            Get Started
          </Link>
        </div>

        <div className="flex items-center gap-1 md:hidden">
          <ThemeToggle />
          <button
            type="button"
            onClick={() => setOpen((prev) => !prev)}
            aria-label={open ? "Close menu" : "Open menu"}
            aria-expanded={open}
            className="flex size-10 items-center justify-center rounded-lg text-foreground"
          >
            {open ? <X className="size-6" /> : <Menu className="size-6" />}
          </button>
        </div>
      </nav>

      {open && (
        <motion.div
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          className="border-t border-border bg-background md:hidden"
        >
          <div className="space-y-1 px-4 py-4">
            {NAV_LINKS.map((link) => (
              <a
                key={link.href}
                href={link.href}
                onClick={() => setOpen(false)}
                className={`block py-2 ${LINK_CLASS}`}
              >
                {link.label}
              </a>
            ))}
            <Link
              to="/login"
              onClick={() => setOpen(false)}
              className={`block py-2 ${LINK_CLASS}`}
            >
              Sign In
            </Link>
            <Link
              to="/register"
              onClick={() => setOpen(false)}
              className="mt-2 block rounded-full bg-primary py-2.5 text-center font-semibold text-primary-foreground transition hover:bg-primary/90"
            >
              Get Started
            </Link>
          </div>
        </motion.div>
      )}
    </header>
  )
}
