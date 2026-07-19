import * as React from "react"
import { Link, NavLink, Outlet } from "react-router-dom"
import { Bell, ChevronDown, Menu, X, LogOut } from "lucide-react"
import { motion, AnimatePresence } from "framer-motion"

import { Avatar, AvatarFallback } from "@/components/ui/Avatar"
import { ThemeToggle } from "@/components/ThemeToggle"
import { SIDEBAR_NAV_GROUPS } from "@/data/SidebarNavItems"
import { cn } from "@/lib/utils"

function SidebarNav({ onNavigate }: { onNavigate?: () => void }) {
  return (
    <nav className="flex flex-col gap-5">
      {SIDEBAR_NAV_GROUPS.map((group) => (
        <div key={group.label} className="flex flex-col gap-1">
          <p className="px-3 text-[10px] font-bold tracking-widest text-muted-foreground/70 uppercase mb-1">
            {group.label}
          </p>
          {group.items.map((item) => (
            <NavLink
              key={item.to}
              to={item.to}
              onClick={onNavigate}
              className={({ isActive }) =>
                cn(
                  "relative flex items-center gap-3 rounded-2xl px-4 py-2.5 text-xs font-semibold transition-all duration-200 cursor-pointer overflow-hidden",
                  isActive
                    ? "text-primary-foreground font-bold"
                    : "text-muted-foreground hover:bg-muted/50 hover:text-foreground"
                )
              }
            >
              {({ isActive }) => (
                <>
                  {isActive && (
                    <motion.span
                      layoutId="activeNavBackground"
                      className="absolute inset-0 bg-primary shadow-md shadow-primary/20 rounded-2xl z-0"
                      transition={{ type: "spring", stiffness: 350, damping: 30 }}
                    />
                  )}
                  <motion.div
                    whileHover={{ x: 3 }}
                    whileTap={{ scale: 0.97 }}
                    className="relative z-10 flex items-center gap-3 w-full"
                  >
                    <item.icon className="size-4 shrink-0" />
                    <span>{item.label}</span>
                  </motion.div>
                </>
              )}
            </NavLink>
          ))}
        </div>
      ))}
    </nav>
  )
}

export function AppShellLayout() {
  const [mobileNavOpen, setMobileNavOpen] = React.useState(false)

  return (
    <div className="flex min-h-svh bg-background text-foreground">
      {/* Animated Desktop Sidebar */}
      <motion.aside
        initial={{ x: -20, opacity: 0 }}
        animate={{ x: 0, opacity: 1 }}
        transition={{ duration: 0.35, ease: "easeOut" }}
        id="sidebar"
        className="sticky top-0 hidden h-svh w-64 shrink-0 flex-col border-r border-sidebar-border bg-sidebar p-4.5 md:flex justify-between"
      >
        <div className="flex flex-col gap-5">
          {/* Logo Section */}
          <Link to="/" className="flex items-center gap-2.5 px-2">
            <span className="flex size-9 shrink-0 items-center justify-center rounded-xl bg-gradient-to-tr from-primary to-primary/80 font-heading text-sm font-bold text-white shadow-lg shadow-primary/20">
              TF
            </span>
            <div className="flex flex-col">
              <span className="font-heading text-sm font-bold leading-tight text-foreground">Task Farm</span>
              <span className="text-[10px] text-muted-foreground font-medium">SAAS Platform</span>
            </div>
          </Link>

          {/* Profile Card under Logo */}
          <div className="flex items-center gap-3 rounded-2xl bg-muted/40 border border-border/40 p-3 mx-1 mt-2">
            <Avatar size="default" className="size-10">
              <AvatarFallback className="bg-primary/10 text-primary font-bold text-xs">JD</AvatarFallback>
            </Avatar>
            <div className="flex flex-col min-w-0">
              <span className="text-xs font-bold text-foreground truncate">Jamie Doe</span>
              <span className="text-[9px] text-primary bg-primary/10 px-1.5 py-0.5 rounded-md font-bold mt-0.5 w-fit">
                Pro Worker
              </span>
            </div>
          </div>

          <SidebarNav />
        </div>

        {/* Sidebar Footer Logout */}
        <div className="pt-4">
          <Link
            to="/login"
            className="flex items-center gap-3 rounded-2xl px-4 py-2.5 text-xs font-bold text-rose-500 hover:text-rose-600 hover:bg-rose-500/10 transition-all duration-200"
          >
            <LogOut className="size-4" />
            <span>Logout</span>
          </Link>
        </div>
      </motion.aside>

      {/* Main Content Area */}
      <div className="flex min-w-0 flex-1 flex-col">
        {/* Sticky Glassmorphic Header */}
        <header className="sticky top-0 z-40 flex h-14 items-center justify-between border-b border-border/40 bg-background/70 backdrop-blur-md px-4 sm:px-6">
          <div className="flex items-center gap-3 flex-1">
            <button
              type="button"
              className="inline-flex size-9 items-center justify-center rounded-lg text-foreground hover:bg-muted md:hidden cursor-pointer"
              onClick={() => setMobileNavOpen((v) => !v)}
              aria-label="Toggle navigation menu"
            >
              {mobileNavOpen ? <X className="size-5" /> : <Menu className="size-5" />}
            </button>
            <Link to="/" className="font-heading text-sm font-bold md:hidden flex items-center gap-2">
              <span className="size-6 bg-primary rounded-md flex items-center justify-center text-white text-[10px] font-bold">TF</span>
              <span className="text-foreground">Task Farm</span>
            </Link>

           
          </div>

          {/* Right Header Navigation */}
          <div className="flex items-center gap-3">
            <ThemeToggle />
            <NavLink
              to="/notifications"
              className="relative flex size-8.5 items-center justify-center rounded-lg border border-border/40 hover:bg-muted/50 text-muted-foreground hover:text-foreground transition-all"
            >
              <Bell className="size-4" />
              <span className="absolute top-1.5 right-1.5 size-1.5 rounded-full bg-primary ring-2 ring-background" />
            </NavLink>
            <NavLink to="/profile" className="flex items-center gap-2 pl-1.5 py-1 pr-2.5 rounded-full hover:bg-muted/40 transition-all border border-transparent hover:border-border/30">
              <Avatar size="sm">
                <AvatarFallback className="bg-primary/10 text-primary font-bold">JD</AvatarFallback>
              </Avatar>
              <span className="hidden text-xs font-semibold text-foreground/80 sm:inline">Jamie Doe</span>
              <ChevronDown className="hidden size-3 text-muted-foreground sm:inline" />
            </NavLink>
          </div>
        </header>

        {/* Sliding Mobile Side Navigation Drawer with AnimatePresence */}
        <AnimatePresence>
          {mobileNavOpen && (
            <>
              <motion.div
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0 }}
                transition={{ duration: 0.2 }}
                className="fixed inset-0 z-50 bg-black/60 backdrop-blur-xs md:hidden"
                onClick={() => setMobileNavOpen(false)}
              />
              <motion.aside
                initial={{ x: "-100%" }}
                animate={{ x: 0 }}
                exit={{ x: "-100%" }}
                transition={{ type: "spring", stiffness: 300, damping: 28 }}
                className="fixed inset-y-0 left-0 z-55 w-72 max-w-[80vw] bg-sidebar border-r border-sidebar-border p-5 flex flex-col justify-between shadow-2xl md:hidden"
              >
                <div className="flex flex-col gap-6">
                  <div className="flex items-center justify-between px-2">
                    <Link to="/" className="flex items-center gap-2.5" onClick={() => setMobileNavOpen(false)}>
                      <span className="flex size-8 shrink-0 items-center justify-center rounded-lg bg-primary font-heading text-xs font-bold text-white">
                        TF
                      </span>
                      <span className="font-heading text-sm font-bold text-foreground">Task Farm</span>
                    </Link>
                    <button
                      type="button"
                      className="size-8 flex items-center justify-center rounded-lg text-neutral-400 hover:bg-muted/40 cursor-pointer"
                      onClick={() => setMobileNavOpen(false)}
                    >
                      <X className="size-5 text-foreground" />
                    </button>
                  </div>

                  {/* Profile block in mobile drawer */}
                  <div className="flex items-center gap-3 rounded-2xl bg-muted/40 border border-border/40 p-3 mx-1">
                    <Avatar size="default" className="size-10">
                      <AvatarFallback className="bg-primary/10 text-primary font-bold text-xs">JD</AvatarFallback>
                    </Avatar>
                    <div className="flex flex-col min-w-0">
                      <span className="text-xs font-bold text-foreground truncate">Jamie Doe</span>
                      <span className="text-[9px] text-primary bg-primary/10 px-1.5 py-0.5 rounded-md font-bold mt-0.5 w-fit">
                        Pro Worker
                      </span>
                    </div>
                  </div>

                  <SidebarNav onNavigate={() => setMobileNavOpen(false)} />
                </div>

                <div className="border-t border-sidebar-border pt-4">
                  <Link
                    to="/login"
                    onClick={() => setMobileNavOpen(false)}
                    className="flex items-center gap-3 rounded-xl px-4 py-2.5 text-xs font-semibold text-rose-500 hover:bg-rose-500/5 transition-all"
                  >
                    <LogOut className="size-4" />
                    <span>Logout</span>
                  </Link>
                </div>
              </motion.aside>
            </>
          )}
        </AnimatePresence>

        {/* Page Content Viewport */}
        <main className="flex-1">
          <Outlet />
        </main>
      </div>
    </div>
  )
}
