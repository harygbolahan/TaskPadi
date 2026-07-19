import * as React from "react"
import { Link } from "react-router-dom"
import { Menu, X, Leaf } from "lucide-react"
import { motion, AnimatePresence } from "framer-motion"

import { Button } from "@/components/ui/Button"
import { ThemeToggle } from "@/components/ThemeToggle"
import { cn } from "@/lib/utils"

const NAV_LINKS = [
  { href: "#how-it-works", label: "How it works" },
  { href: "#tasks", label: "Tasks" },
  { href: "#features", label: "Earnings" },
  { href: "#testimonials", label: "Stories" },
]

export function LandingNav() {
  const [open, setOpen] = React.useState(false)
  const [hoveredLink, setHoveredLink] = React.useState<string | null>(null)
  const [scrolled, setScrolled] = React.useState(false)

  React.useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 20)
    }
    window.addEventListener("scroll", handleScroll)
    return () => window.removeEventListener("scroll", handleScroll)
  }, [])

  return (
    <header
      className={cn(
        "sticky top-0 z-50 w-full transition-all duration-300",
        scrolled
          ? "border-b border-border/40 bg-background/70 backdrop-blur-xl shadow-sm py-2"
          : "border-b border-transparent bg-transparent py-4"
      )}
    >
      <div className="mx-auto flex max-w-6xl items-center justify-between px-6">
        <Link
          to="/"
          className="flex items-center gap-2 font-heading text-lg font-bold tracking-tight text-foreground transition-transform hover:scale-[1.02]"
        >
          <div className="flex size-8 items-center justify-center rounded-xl bg-gradient-to-tr from-primary to-emerald-400 text-primary-foreground shadow-md shadow-primary/20">
            <Leaf className="size-4.5" />
          </div>
          <span className="bg-gradient-to-r from-foreground to-foreground/80 bg-clip-text text-transparent">
            Task Farm
          </span>
        </Link>

        {/* Desktop Nav Links */}
        <nav className="hidden items-center gap-1 md:flex">
          {NAV_LINKS.map((link) => (
            <a
              key={link.href}
              href={link.href}
              onMouseEnter={() => setHoveredLink(link.href)}
              onMouseLeave={() => setHoveredLink(null)}
              className="relative rounded-full px-4 py-2 text-sm font-medium text-muted-foreground transition-colors hover:text-foreground"
            >
              {hoveredLink === link.href && (
                <motion.span
                  layoutId="nav-hover-pill"
                  className="absolute inset-0 rounded-full bg-muted/65 dark:bg-muted/40"
                  transition={{ type: "spring", stiffness: 350, damping: 25 }}
                />
              )}
              {link.label}
            </a>
          ))}
        </nav>

        {/* CTA Buttons */}
        <div className="hidden items-center gap-2 md:flex">
          <ThemeToggle />
          <Button
            variant="ghost"
            nativeButton={false}
            render={<Link to="/login" />}
            className="hover:bg-muted/50 font-semibold"
          >
            Log in
          </Button>
          <Button
            nativeButton={false}
            render={<Link to="/register" />}
            className="shadow-md shadow-primary/10 hover:shadow-primary/20 transition-all font-semibold"
          >
            Get started
          </Button>
        </div>

        {/* Mobile controls */}
        <div className="flex items-center gap-1 md:hidden">
          <ThemeToggle />
          <button
            type="button"
            className="inline-flex size-9 items-center justify-center rounded-xl hover:bg-muted transition-colors"
            onClick={() => setOpen((v) => !v)}
            aria-label="Toggle menu"
          >
            {open ? <X className="size-5" /> : <Menu className="size-5" />}
          </button>
        </div>
      </div>

      {/* Mobile Menu Dropdown */}
      <AnimatePresence>
        {open && (
          <motion.div
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: "auto", opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            transition={{ duration: 0.25, ease: "easeInOut" }}
            className="overflow-hidden border-t border-border/40 bg-background/95 backdrop-blur-xl md:hidden"
          >
            <div className="flex flex-col gap-1 px-6 py-4">
              {NAV_LINKS.map((link) => (
                <a
                  key={link.href}
                  href={link.href}
                  onClick={() => setOpen(false)}
                  className="rounded-xl px-3 py-2.5 text-sm font-semibold text-muted-foreground hover:bg-muted hover:text-foreground transition-colors"
                >
                  {link.label}
                </a>
              ))}
              <div className="mt-4 flex flex-col gap-2 pt-4 border-t border-border/40">
                <Button
                  variant="outline"
                  nativeButton={false}
                  render={<Link to="/login" />}
                  onClick={() => setOpen(false)}
                  className="w-full font-semibold"
                >
                  Log in
                </Button>
                <Button
                  nativeButton={false}
                  render={<Link to="/register" />}
                  onClick={() => setOpen(false)}
                  className="w-full font-semibold"
                >
                  Get started
                </Button>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  )
}
