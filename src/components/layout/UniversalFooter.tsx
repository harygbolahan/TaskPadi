import * as React from "react"
import { NavLink } from "react-router-dom"
import { motion } from "framer-motion"
import { Home, ClipboardList, Wallet, GraduationCap, User } from "lucide-react"

import { cn } from "@/lib/utils"

export type FooterNavItem = {
  to: string
  label: string
  icon: React.ElementType
}

const NAV_ITEMS: FooterNavItem[] = [
  { to: "/dashboard", label: "Home", icon: Home },
  { to: "/tasks", label: "Tasks", icon: ClipboardList },
  { to: "/withdrawals", label: "Withdrawal", icon: Wallet },
  { to: "/tutorials", label: "Tutorials", icon: GraduationCap },
  { to: "/profile", label: "Profile", icon: User },
]

export function UniversalFooter() {
  return (
    <div
      className="fixed bottom-3 inset-x-0 z-50 flex justify-center px-4 md:hidden pointer-events-none"
      style={{ paddingBottom: "max(0.25rem, env(safe-area-inset-bottom))" }}
    >
      <nav
        aria-label="Mobile Navigation"
        className="pointer-events-auto flex w-full max-w-sm items-center justify-around rounded-3xl border border-border/40 bg-background/80 p-2 shadow-[0_10px_35px_-5px_rgba(0,0,0,0.15)] backdrop-blur-2xl transition-all dark:border-white/10 dark:bg-neutral-900/80 dark:shadow-[0_12px_40px_-5px_rgba(0,0,0,0.5)]"
      >
        {NAV_ITEMS.map((item) => (
          <NavLink
            key={item.to}
            to={item.to}
            className={({ isActive }) =>
              cn(
                "relative flex flex-1 flex-col items-center justify-center py-2 transition-colors duration-200",
                isActive
                  ? "text-primary dark:text-emerald-400"
                  : "text-muted-foreground hover:text-foreground"
              )
            }
          >
            {({ isActive }) => (
              <>
                {isActive && (
                  <motion.span
                    layoutId="mobileFooterActivePill"
                    className="absolute inset-x-1.5 inset-y-0 z-0 rounded-2xl bg-primary/10 dark:bg-emerald-500/15 dark:border dark:border-emerald-500/30"
                    transition={{
                      type: "spring",
                      stiffness: 400,
                      damping: 32,
                    }}
                  />
                )}
                <motion.div
                  whileTap={{ scale: 0.88 }}
                  className="relative z-10 flex flex-col items-center gap-1"
                >
                  <div className="relative">
                    <item.icon
                      className={cn(
                        "size-5 transition-all duration-200",
                        isActive && "scale-110 stroke-[2.25] text-primary dark:text-emerald-400"
                      )}
                    />
                    {isActive && (
                      <motion.span
                        initial={{ scale: 0 }}
                        animate={{ scale: 1 }}
                        className="absolute -top-1 -right-1 size-1.5 rounded-full bg-primary dark:bg-emerald-400 ring-2 ring-background dark:ring-neutral-900"
                      />
                    )}
                  </div>
                  <span
                    className={cn(
                      "text-[10px] font-semibold tracking-tight transition-all",
                      isActive
                        ? "font-extrabold text-primary dark:text-emerald-400"
                        : "text-muted-foreground"
                    )}
                  >
                    {item.label}
                  </span>
                </motion.div>
              </>
            )}
          </NavLink>
        ))}
      </nav>
    </div>
  )
}
