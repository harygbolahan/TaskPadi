import * as React from "react"
import { Link } from "react-router-dom"
import { Menu, X, Leaf, ArrowRight } from "lucide-react"
import { motion, AnimatePresence } from "framer-motion"

import { ThemeToggle } from "@/components/ThemeToggle"
import { cn } from "@/lib/utils"

const NAV_LINKS = [
  { href: "#how-it-works", label: "How It Works" },
  { href: "#what-we-offer", label: "What We Offer" },
  { href: "#why-us", label: "Why Task Farm" },
  { href: "#tasks", label: "Tasks" },
  { href: "#testimonials", label: "Reviews" },
  { href: "#faq", label: "FAQ" },
]

export function LandingNav() {
  const [open, setOpen] = React.useState(false)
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
          ? "border-b border-[#3d4ef3]/15 bg-[#E8EEFF]/90 py-3 shadow-sm backdrop-blur-md dark:border-slate-800 dark:bg-slate-900/90"
          : "border-b border-transparent bg-[#E8EEFF]/60 py-4 dark:bg-slate-950/60"
      )}
    >
      <div className="mx-auto flex max-w-7xl items-center justify-between px-4 sm:px-6 lg:px-8">
        {/* Brand Logo */}
        <Link
          to="/"
          className="flex items-center gap-2.5 transition-transform hover:scale-[1.02]"
        >
          <div className="flex size-9 items-center justify-center rounded-2xl bg-linear-to-tr from-[#3d4ef3] to-blue-500 text-white shadow-md shadow-[#3d4ef3]/25">
            <Leaf className="size-5" />
          </div>
          <span className="font-heading text-xl font-bold tracking-tight text-[#232434] dark:text-white">
            Task<span className="text-[#3d4ef3]">Farm</span>
          </span>
        </Link>

        {/* Desktop Nav Links */}
        <nav className="hidden items-center gap-7 lg:flex">
          {NAV_LINKS.map((link) => (
            <a
              key={link.href}
              href={link.href}
              className="text-[15px] font-semibold text-[#424242] transition-colors hover:text-[#3d4ef3] dark:text-slate-300 dark:hover:text-[#3d4ef3]"
            >
              {link.label}
            </a>
          ))}
        </nav>

        {/* Desktop Buttons */}
        <div className="hidden items-center gap-3 md:flex">
          <ThemeToggle />
          <Link
            to="/login"
            className="rounded-full border-2 border-[#3d4ef3] bg-transparent px-7 py-2 text-sm font-semibold text-[#3d4ef3] transition hover:bg-[#3d4ef3] hover:text-white dark:border-[#3d4ef3] dark:text-white"
          >
            Login
          </Link>
          <Link
            to="/register"
            className="flex items-center gap-1.5 rounded-full bg-[#3d4ef3] px-8 py-2 text-sm font-semibold text-white shadow-md shadow-[#3d4ef3]/25 transition hover:bg-blue-700"
          >
            <span>Sign up</span>
            <ArrowRight className="size-4" />
          </Link>
        </div>

        {/* Mobile controls */}
        <div className="flex items-center gap-2 lg:hidden">
          <ThemeToggle />
          <button
            type="button"
            onClick={() => setOpen((prev) => !prev)}
            aria-label="Toggle menu"
            className="flex size-10 items-center justify-center rounded-xl text-[#3d4ef3] hover:bg-white/40 focus:outline-hidden dark:hover:bg-slate-800"
          >
            {open ? <X className="size-6" /> : <Menu className="size-6" />}
          </button>
        </div>
      </div>

      {/* Mobile Drawer Overlay */}
      <AnimatePresence>
        {open && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-50 bg-black/40 lg:hidden"
            onClick={() => setOpen(false)}
          >
            <motion.div
              initial={{ x: "100%" }}
              animate={{ x: 0 }}
              exit={{ x: "100%" }}
              transition={{ type: "spring", damping: 25, stiffness: 200 }}
              onClick={(e) => e.stopPropagation()}
              className="absolute top-0 right-0 flex h-full w-72 flex-col justify-between bg-white p-6 shadow-2xl dark:bg-slate-900"
            >
              <div>
                <div className="flex items-center justify-between border-b border-gray-100 pb-4 dark:border-slate-800">
                  <div className="flex items-center gap-2">
                    <div className="flex size-8 items-center justify-center rounded-xl bg-[#3d4ef3] text-white">
                      <Leaf className="size-4.5" />
                    </div>
                    <span className="font-heading text-lg font-bold text-[#232434] dark:text-white">
                      Task<span className="text-[#3d4ef3]">Farm</span>
                    </span>
                  </div>
                  <button
                    type="button"
                    onClick={() => setOpen(false)}
                    className="p-1 text-gray-500 hover:text-gray-800 dark:text-gray-400 dark:hover:text-white"
                  >
                    <X className="size-6" />
                  </button>
                </div>

                <div className="mt-6 flex flex-col gap-4">
                  {NAV_LINKS.map((link) => (
                    <a
                      key={link.href}
                      href={link.href}
                      onClick={() => setOpen(false)}
                      className="text-base font-semibold text-gray-700 transition hover:text-[#3d4ef3] dark:text-gray-200"
                    >
                      {link.label}
                    </a>
                  ))}
                </div>
              </div>

              <div className="flex flex-col gap-3 pt-6 border-t border-gray-100 dark:border-slate-800">
                <Link
                  to="/login"
                  onClick={() => setOpen(false)}
                  className="w-full rounded-full border-2 border-[#3d4ef3] py-2.5 text-center font-semibold text-[#3d4ef3] transition hover:bg-[#3d4ef3] hover:text-white dark:border-[#3d4ef3] dark:text-white"
                >
                  Login
                </Link>
                <Link
                  to="/register"
                  onClick={() => setOpen(false)}
                  className="flex w-full items-center justify-center gap-2 rounded-full bg-[#3d4ef3] py-2.5 text-center font-semibold text-white shadow-md transition hover:bg-blue-700"
                >
                  <span>Sign up</span>
                  <ArrowRight className="size-4" />
                </Link>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  )
}
