import * as React from "react"
import { Link, NavLink, Outlet, useNavigate } from "react-router-dom"
import { Bell, ChevronDown, Menu, X, LogOut, ShieldAlert } from "lucide-react"
import { motion, AnimatePresence } from "framer-motion"

import { Avatar, AvatarFallback } from "@/components/ui/Avatar"
import { ThemeToggle } from "@/components/ThemeToggle"
import { UniversalFooter } from "@/components/layout/UniversalFooter"
import { SIDEBAR_NAV_GROUPS } from "@/data/SidebarNavItems"
import { useAuth } from "@/context/AuthContext"
import { supportApi } from "@/lib/api/support"
import { getEcho } from "@/lib/echoClient"
import { cn, getInitials } from "@/lib/utils"

function SidebarNav({
  onNavigate,
  supportUnreadCount,
}: {
  onNavigate?: () => void
  supportUnreadCount: number
}) {
  return (
    <nav className="flex flex-col gap-5">
      {SIDEBAR_NAV_GROUPS.map((group) => (
        <div key={group.label} className="flex flex-col gap-1">
          <p className="mb-1 px-3 text-[10px] font-bold tracking-widest text-muted-foreground/70 uppercase">
            {group.label}
          </p>
          {group.items.map((item) => {
            const badgeCount = item.badgeKey === "support" ? supportUnreadCount : 0

            return (
              <NavLink
                key={item.to}
                to={item.to}
                onClick={onNavigate}
                className={({ isActive }) =>
                  cn(
                    "relative flex cursor-pointer items-center gap-3 overflow-hidden rounded-2xl px-4 py-2.5 text-xs font-semibold transition-all duration-200",
                    isActive
                      ? "font-bold text-primary-foreground"
                      : "text-muted-foreground hover:bg-muted/50 hover:text-foreground"
                  )
                }
              >
                {({ isActive }) => (
                  <>
                    {isActive && (
                      <motion.span
                        layoutId="activeNavBackground"
                        className="absolute inset-0 z-0 rounded-2xl bg-primary shadow-md shadow-primary/20"
                        transition={{
                          type: "spring",
                          stiffness: 350,
                          damping: 30,
                        }}
                      />
                    )}
                    <motion.div
                      whileHover={{ x: 3 }}
                      whileTap={{ scale: 0.97 }}
                      className="relative z-10 flex w-full items-center gap-3"
                    >
                      <item.icon className="size-4 shrink-0" />
                      <span className="flex-1">{item.label}</span>
                      {badgeCount > 0 && (
                        <span
                          className={cn(
                            "flex h-4.5 min-w-4.5 items-center justify-center rounded-full px-1 text-[10px] font-extrabold",
                            isActive
                              ? "bg-primary-foreground/25 text-primary-foreground"
                              : "bg-primary text-primary-foreground"
                          )}
                        >
                          {badgeCount > 9 ? "9+" : badgeCount}
                        </span>
                      )}
                    </motion.div>
                  </>
                )}
              </NavLink>
            )
          })}
        </div>
      ))}
    </nav>
  )
}

const ONBOARDING_BANNER_DISMISS_KEY = "tf_onboarding_banner_dismissed"

function OnboardingBanner() {
  const { profile } = useAuth()
  const [dismissed, setDismissed] = React.useState(
    () => sessionStorage.getItem(ONBOARDING_BANNER_DISMISS_KEY) === "1"
  )

  if (!profile || !profile.onboarding_required || profile.onboarded || dismissed) {
    return null
  }

  return (
    <div className="flex items-center gap-3 border-b border-amber-500/30 bg-amber-500/10 px-4 py-2.5 text-xs font-semibold text-amber-700 sm:px-6 dark:text-amber-400">
      <ShieldAlert className="size-4 shrink-0" />
      <span className="flex-1">
        Complete onboarding to start accepting tasks.{" "}
        <Link
          to="/onboarding"
          className="underline underline-offset-2 hover:text-amber-600 dark:hover:text-amber-300"
        >
          Verify a social account
        </Link>
      </span>
      <button
        type="button"
        onClick={() => {
          sessionStorage.setItem(ONBOARDING_BANNER_DISMISS_KEY, "1")
          setDismissed(true)
        }}
        aria-label="Dismiss"
        className="shrink-0 rounded-md p-1 text-amber-700/70 transition-colors hover:bg-amber-500/15 hover:text-amber-700 dark:text-amber-400/70 dark:hover:text-amber-300"
      >
        <X className="size-3.5" />
      </button>
    </div>
  )
}

export function AppShellLayout() {
  const [mobileNavOpen, setMobileNavOpen] = React.useState(false)
  const [supportUnreadCount, setSupportUnreadCount] = React.useState(0)
  const { user, profile, logout } = useAuth()
  const navigate = useNavigate()

  const displayName = user ? `${user.first_name} ${user.last_name}`.trim() : ""
  const initials = getInitials(user?.first_name, user?.last_name)
  const levelBadge = profile ? `Level ${profile.level}` : ""

  const refreshSupportUnreadCount = React.useCallback(() => {
    supportApi
      .getCurrentTicket()
      .then((ticket) => setSupportUnreadCount(ticket?.unread_count ?? 0))
      .catch(() => {
        // Fallback-only signal — a failed poll just leaves the last known count.
      })
  }, [])

  // Mounted once at the shell level (not page level) so the badge stays
  // live even when the worker isn't on /support. 60s poll is the fallback;
  // the Echo subscription below triggers an immediate refresh on new
  // messages when Pusher is configured.
  React.useEffect(() => {
    refreshSupportUnreadCount()
    const interval = setInterval(refreshSupportUnreadCount, 60_000)
    return () => clearInterval(interval)
  }, [refreshSupportUnreadCount])

  React.useEffect(() => {
    if (!user) return

    const echo = getEcho()
    if (!echo) return

    const channel = echo.private(`worker.${user.uuid}`)
    channel.listen(".support.message.posted", refreshSupportUnreadCount)

    return () => {
      channel.stopListening(".support.message.posted")
      echo.leave(`worker.${user.uuid}`)
    }
  }, [user, refreshSupportUnreadCount])

  function handleLogout(e: React.MouseEvent) {
    e.preventDefault()
    setMobileNavOpen(false)
    void logout().then(() => navigate("/login"))
  }

  return (
    <div className="flex min-h-svh bg-background text-foreground">
      {/* Animated Desktop Sidebar */}
      <motion.aside
        initial={{ x: -20, opacity: 0 }}
        animate={{ x: 0, opacity: 1 }}
        transition={{ duration: 0.35, ease: "easeOut" }}
        id="sidebar"
        className="sticky top-0 hidden h-svh w-64 shrink-0 flex-col justify-between border-r border-sidebar-border bg-sidebar p-4.5 md:flex"
      >
        <div className="flex flex-col gap-5">
          {/* Logo Section */}
          <Link to="/" className="flex items-center gap-2.5 px-2">
            <span className="flex size-9 shrink-0 items-center justify-center rounded-xl bg-linear-to-tr from-primary to-primary/80 font-heading text-sm font-bold text-white shadow-lg shadow-primary/20">
              TF
            </span>
            <div className="flex flex-col">
              <span className="font-heading text-sm leading-tight font-bold text-foreground">
                Task Farm
              </span>
              <span className="text-[10px] font-medium text-muted-foreground">
                SAAS Platform
              </span>
            </div>
          </Link>

          {/* Profile Card under Logo */}
          <div className="mx-1 mt-2 flex items-center gap-3 rounded-2xl border border-border/40 bg-muted/40 p-3">
            <Avatar size="default" className="size-10">
              <AvatarFallback className="bg-primary/10 text-xs font-bold text-primary">
                {initials}
              </AvatarFallback>
            </Avatar>
            <div className="flex min-w-0 flex-col">
              <span className="truncate text-xs font-bold text-foreground">
                {displayName}
              </span>
              {levelBadge && (
                <span className="mt-0.5 w-fit rounded-md bg-primary/10 px-1.5 py-0.5 text-[9px] font-bold text-primary">
                  {levelBadge}
                </span>
              )}
            </div>
          </div>

          <SidebarNav supportUnreadCount={supportUnreadCount} />
        </div>

        {/* Sidebar Footer Logout */}
        <div className="pt-4">
          <button
            type="button"
            onClick={handleLogout}
            className="flex w-full cursor-pointer items-center gap-3 rounded-2xl px-4 py-2.5 text-xs font-bold text-rose-500 transition-all duration-200 hover:bg-rose-500/10 hover:text-rose-600"
          >
            <LogOut className="size-4" />
            <span>Logout</span>
          </button>
        </div>
      </motion.aside>

      {/* Main Content Area */}
      <div className="flex min-w-0 flex-1 flex-col">
        {/* Sticky Glassmorphic Header */}
        <header className="sticky top-0 z-40 flex h-14 items-center justify-between border-b border-border/40 bg-background/70 px-4 backdrop-blur-md sm:px-6">
          <div className="flex flex-1 items-center gap-3">
            <button
              type="button"
              className="inline-flex size-9 cursor-pointer items-center justify-center rounded-lg text-foreground hover:bg-muted md:hidden"
              onClick={() => setMobileNavOpen((v) => !v)}
              aria-label="Toggle navigation menu"
            >
              {mobileNavOpen ? (
                <X className="size-5" />
              ) : (
                <Menu className="size-5" />
              )}
            </button>
            <Link
              to="/"
              className="flex items-center gap-2 font-heading text-sm font-bold md:hidden"
            >
              <span className="flex size-6 items-center justify-center rounded-md bg-primary text-[10px] font-bold text-white">
                TF
              </span>
              <span className="text-foreground">Task Farm</span>
            </Link>
          </div>

          {/* Right Header Navigation */}
          <div className="flex items-center gap-3">
            <ThemeToggle />
            <NavLink
              to="/notifications"
              className="relative flex size-8.5 items-center justify-center rounded-lg border border-border/40 text-muted-foreground transition-all hover:bg-muted/50 hover:text-foreground"
            >
              <Bell className="size-4" />
              <span className="absolute top-1.5 right-1.5 size-1.5 rounded-full bg-primary ring-2 ring-background" />
            </NavLink>
            <NavLink
              to="/profile"
              className="flex items-center gap-2 rounded-full border border-transparent py-1 pr-2.5 pl-1.5 transition-all hover:border-border/30 hover:bg-muted/40"
            >
              <Avatar size="sm">
                <AvatarFallback className="bg-primary/10 font-bold text-primary">
                  {initials}
                </AvatarFallback>
              </Avatar>
              <span className="hidden text-xs font-semibold text-foreground/80 sm:inline">
                {displayName}
              </span>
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
                className="fixed inset-y-0 left-0 z-55 flex w-72 max-w-[80vw] flex-col justify-between border-r border-sidebar-border bg-sidebar p-5 shadow-2xl md:hidden"
              >
                <div className="flex flex-col gap-6">
                  <div className="flex items-center justify-between px-2">
                    <Link
                      to="/"
                      className="flex items-center gap-2.5"
                      onClick={() => setMobileNavOpen(false)}
                    >
                      <span className="flex size-8 shrink-0 items-center justify-center rounded-lg bg-primary font-heading text-xs font-bold text-white">
                        TF
                      </span>
                      <span className="font-heading text-sm font-bold text-foreground">
                        Task Farm
                      </span>
                    </Link>
                    <button
                      type="button"
                      className="flex size-8 cursor-pointer items-center justify-center rounded-lg text-neutral-400 hover:bg-muted/40"
                      onClick={() => setMobileNavOpen(false)}
                    >
                      <X className="size-5 text-foreground" />
                    </button>
                  </div>

                  {/* Profile block in mobile drawer */}
                  <div className="mx-1 flex items-center gap-3 rounded-2xl border border-border/40 bg-muted/40 p-3">
                    <Avatar size="default" className="size-10">
                      <AvatarFallback className="bg-primary/10 text-xs font-bold text-primary">
                        {initials}
                      </AvatarFallback>
                    </Avatar>
                    <div className="flex min-w-0 flex-col">
                      <span className="truncate text-xs font-bold text-foreground">
                        {displayName}
                      </span>
                      {levelBadge && (
                        <span className="mt-0.5 w-fit rounded-md bg-primary/10 px-1.5 py-0.5 text-[9px] font-bold text-primary">
                          {levelBadge}
                        </span>
                      )}
                    </div>
                  </div>

                  <SidebarNav
                    onNavigate={() => setMobileNavOpen(false)}
                    supportUnreadCount={supportUnreadCount}
                  />
                </div>

                <div className="border-t border-sidebar-border pt-4">
                  <button
                    type="button"
                    onClick={handleLogout}
                    className="flex w-full cursor-pointer items-center gap-3 rounded-xl px-4 py-2.5 text-xs font-semibold text-rose-500 transition-all hover:bg-rose-500/5"
                  >
                    <LogOut className="size-4" />
                    <span>Logout</span>
                  </button>
                </div>
              </motion.aside>
            </>
          )}
        </AnimatePresence>

        <OnboardingBanner />

        {/* Page Content Viewport */}
        <main className="flex-1 pb-20 md:pb-6">
          <Outlet />
        </main>

        {/* Universal Mobile Bottom Footer */}
        <UniversalFooter />
      </div>
    </div>
  )
}
