import * as React from "react"
import {
  Bell,
  BellOff,
  CheckCircle2,
  Trash2,
  Search,
  X,
  ClipboardList,
  Banknote,
  Gift,
  Sparkles,
  Megaphone,
  ShieldCheck,
  Check,
  Settings,
  Clock,
  RefreshCw,
  Loader2,
} from "lucide-react"
import type { LucideIcon } from "lucide-react"
import { motion, AnimatePresence, type Variants } from "framer-motion"

import { Button } from "@/components/ui/Button"
import { Card } from "@/components/ui/Card"
import { NotificationPreferencesGrid } from "@/components/NotificationPreferencesGrid"
import { notificationsApi, type AppNotification, type NotificationType } from "@/lib/api/notifications"
import { ApiError } from "@/lib/apiClient"
import { toast } from "@/lib/ToastManager"
import { cn } from "@/lib/utils"

const listVariants: Variants = {
  hidden: { opacity: 0 },
  show: {
    opacity: 1,
    transition: {
      staggerChildren: 0.04,
      delayChildren: 0.02,
    },
  },
}

const itemVariants: Variants = {
  hidden: { opacity: 0, y: 12, scale: 0.98 },
  show: {
    opacity: 1,
    y: 0,
    scale: 1,
    transition: {
      type: "spring",
      stiffness: 300,
      damping: 24,
    },
  },
  exit: {
    opacity: 0,
    x: -30,
    scale: 0.95,
    transition: {
      duration: 0.2,
    },
  },
}

const FILTER_TABS = [
  { value: "All", label: "All Alerts" },
  { value: "Unread", label: "Unread" },
  { value: "task", label: "Tasks" },
  { value: "withdrawal", label: "Payments" },
  { value: "reward", label: "Rewards" },
  { value: "promotion", label: "Promos" },
  { value: "security", label: "Security" },
  { value: "announcement", label: "News" },
] as const

function getNotificationTypeStyles(type: NotificationType) {
  switch (type) {
    case "task":
      return {
        badgeBg: "bg-sky-500/10 text-sky-600 dark:text-sky-400 border-sky-500/20",
        borderAccent: "before:bg-sky-500",
        icon: ClipboardList as LucideIcon,
        label: "Task Activity",
      }
    case "withdrawal":
      return {
        badgeBg: "bg-emerald-500/10 text-emerald-600 dark:text-emerald-400 border-emerald-500/20",
        borderAccent: "before:bg-emerald-500",
        icon: Banknote as LucideIcon,
        label: "Payout Alert",
      }
    case "reward":
      return {
        badgeBg: "bg-amber-500/10 text-amber-600 dark:text-amber-400 border-amber-500/20",
        borderAccent: "before:bg-amber-500",
        icon: Gift as LucideIcon,
        label: "Bonus Reward",
      }
    case "promotion":
      return {
        badgeBg: "bg-purple-500/10 text-purple-600 dark:text-purple-400 border-purple-500/20",
        borderAccent: "before:bg-purple-500",
        icon: Sparkles as LucideIcon,
        label: "Promo Event",
      }
    case "security":
      return {
        badgeBg: "bg-slate-500/10 text-slate-600 dark:text-slate-400 border-slate-500/20",
        borderAccent: "before:bg-slate-500",
        icon: ShieldCheck as LucideIcon,
        label: "Account Security",
      }
    default:
      return {
        badgeBg: "bg-rose-500/10 text-rose-600 dark:text-rose-400 border-rose-500/20",
        borderAccent: "before:bg-rose-500",
        icon: Megaphone as LucideIcon,
        label: "Platform News",
      }
  }
}

function errorMessage(err: unknown): string {
  if (err instanceof ApiError) return err.message
  return "Something went wrong. Please try again."
}

export function NotificationsPage() {
  const [notifications, setNotifications] = React.useState<AppNotification[]>([])
  const [loading, setLoading] = React.useState(true)
  const [searchQuery, setSearchQuery] = React.useState("")
  const [activeFilter, setActiveFilter] = React.useState<string>("All")

  const loadNotifications = React.useCallback(async () => {
    try {
      const result = await notificationsApi.getNotifications({ limit: 50 })
      setNotifications(result.data)
    } catch (err) {
      toast.error(errorMessage(err))
    } finally {
      setLoading(false)
    }
  }, [])

  React.useEffect(() => {
    async function load() {
      try {
        const result = await notificationsApi.getNotifications({ limit: 50 })
        setNotifications(result.data)
      } catch (err) {
        toast.error(errorMessage(err))
      } finally {
        setLoading(false)
      }
    }

    void load()
  }, [])

  const unreadCount = React.useMemo(() => {
    return notifications.filter((n) => !n.read_at).length
  }, [notifications])

  const filteredNotifications = React.useMemo(() => {
    return notifications.filter((notif) => {
      const matchesSearch =
        notif.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
        notif.description.toLowerCase().includes(searchQuery.toLowerCase())

      if (!matchesSearch) return false

      if (activeFilter === "Unread") return !notif.read_at
      if (activeFilter === "All") return true
      return notif.type === activeFilter
    })
  }, [notifications, searchQuery, activeFilter])

  const markAsRead = async (uuid: string) => {
    setNotifications((prev) => prev.map((n) => (n.uuid === uuid ? { ...n, read_at: new Date().toISOString() } : n)))
    try {
      await notificationsApi.markAsRead(uuid)
    } catch (err) {
      toast.error(errorMessage(err))
      void loadNotifications()
    }
  }

  const markAllAsRead = async () => {
    const previous = notifications
    setNotifications((prev) => prev.map((n) => ({ ...n, read_at: n.read_at ?? new Date().toISOString() })))
    try {
      await notificationsApi.markAllAsRead()
    } catch (err) {
      toast.error(errorMessage(err))
      setNotifications(previous)
    }
  }

  const deleteNotification = async (uuid: string) => {
    const previous = notifications
    setNotifications((prev) => prev.filter((n) => n.uuid !== uuid))
    try {
      await notificationsApi.deleteNotification(uuid)
    } catch (err) {
      toast.error(errorMessage(err))
      setNotifications(previous)
    }
  }

  const clearAllNotifications = async () => {
    const previous = notifications
    setNotifications([])
    try {
      await notificationsApi.clearAll()
      toast.success("All notifications cleared.")
    } catch (err) {
      toast.error(errorMessage(err))
      setNotifications(previous)
    }
  }

  if (loading) {
    return (
      <div className="flex w-full items-center justify-center p-16">
        <Loader2 className="size-8 animate-spin text-primary" />
      </div>
    )
  }

  return (
    <div className="flex flex-col gap-4 p-4 sm:p-6 max-w-7xl mx-auto w-full sm:gap-6">
      {/* Page Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
        <div>
          <div className="inline-flex items-center gap-2 px-2 py-0.5 rounded-full bg-primary/10 border border-primary/20 text-[10px] font-bold text-primary mb-2 sm:px-3 sm:py-1 sm:text-xs">
            <Bell className="size-3 sm:size-3.5" /> Notifications Center
          </div>
          <h1 className="text-xl sm:text-2xl lg:text-3xl font-extrabold font-heading text-foreground tracking-tight">
            Notifications Hub
          </h1>
          <p className="text-xs text-muted-foreground mt-1 sm:text-sm">
            New tasks, withdrawal updates, streaks, and platform announcements.
          </p>
        </div>

        {notifications.length > 0 && (
          <div className="flex items-center gap-2">
            {unreadCount > 0 && (
              <Button
                variant="outline"
                onClick={() => void markAllAsRead()}
                className="w-full sm:w-auto font-bold rounded-xl gap-1.5 cursor-pointer text-[10px] h-9 border-border sm:rounded-2xl sm:gap-2 sm:text-xs sm:h-10"
              >
                <CheckCircle2 className="size-3 sm:size-4" /> Mark all read
              </Button>
            )}
            <Button
              variant="destructive"
              onClick={() => void clearAllNotifications()}
              className="w-full sm:w-auto font-bold rounded-xl gap-1.5 cursor-pointer text-[10px] h-9 bg-rose-500/10 hover:bg-rose-500/20 text-rose-600 dark:text-rose-400 border-0 sm:rounded-2xl sm:gap-2 sm:text-xs sm:h-10"
            >
              <Trash2 className="size-3 sm:size-4" /> Clear all
            </Button>
          </div>
        )}
      </div>

      {/* Main Layout Grid */}
      <div className="grid grid-cols-1 lg:grid-cols-4 gap-4 w-full lg:gap-6">
        {/* Left Column: Notifications Listing */}
        <div className="lg:col-span-3 space-y-4 flex flex-col">
          {/* Filters Toolbar */}
          <div className="flex flex-col md:flex-row items-stretch md:items-center justify-between gap-2 bg-card p-3 rounded-2xl shadow-[0_4px_20px_-4px_rgba(0,0,0,0.05)] border border-border/40 sm:rounded-3xl sm:p-4 sm:gap-3">
            <div className="relative flex-1">
              <Search className="absolute left-3 top-1/2 -translate-y-1/2 size-3.5 text-muted-foreground pointer-events-none sm:left-3.5 sm:size-4" />
              <input
                type="text"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                placeholder="Search alerts..."
                className="w-full pl-9 pr-8 py-2 bg-muted/40 hover:bg-muted/60 dark:hover:bg-muted/30 focus:bg-background border border-border/40 focus:border-primary/50 rounded-xl text-[11px] sm:text-sm font-semibold transition-colors duration-200 outline-hidden sm:pl-10 sm:pr-9 sm:rounded-2xl"
              />
              {searchQuery && (
                <button
                  onClick={() => setSearchQuery("")}
                  className="absolute right-3 top-1/2 -translate-y-1/2 p-1 rounded-full hover:bg-muted text-muted-foreground cursor-pointer"
                >
                  <X className="size-3.5" />
                </button>
              )}
            </div>

            <div className="flex flex-wrap items-center gap-1 shrink-0 sm:gap-1.5">
              {FILTER_TABS.map((tab) => {
                const isActive = activeFilter === tab.value
                const count =
                  tab.value === "All"
                    ? notifications.length
                    : tab.value === "Unread"
                    ? unreadCount
                    : notifications.filter((n) => n.type === tab.value).length

                return (
                  <button
                    key={tab.value}
                    onClick={() => setActiveFilter(tab.value)}
                    className={cn(
                      "relative px-2 py-1 rounded-xl text-[10px] font-bold whitespace-nowrap transition-all cursor-pointer flex items-center gap-1.5 border-0 overflow-hidden sm:px-3.5 sm:py-2 sm:text-xs sm:rounded-2xl sm:gap-2",
                      isActive
                        ? "bg-primary text-primary-foreground shadow-md shadow-primary/20 font-extrabold"
                        : "bg-muted/40 text-muted-foreground hover:text-foreground hover:bg-muted/75"
                    )}
                  >
                    <span>{tab.label}</span>
                    <span
                      className={cn(
                        "px-1 py-0.5 rounded-full text-[9px] font-extrabold transition-colors sm:px-1.5 sm:py-0.5 sm:text-[10px]",
                        isActive
                          ? "bg-primary-foreground/20 text-primary-foreground"
                          : "bg-background text-muted-foreground border border-border/50"
                      )}
                    >
                      {count}
                    </span>
                  </button>
                )
              })}
            </div>
          </div>

          {/* Active Status Bar */}
          <div className="flex items-center justify-between text-xs font-medium text-muted-foreground px-1">
            <span>
              Showing <strong className="text-foreground font-bold">{filteredNotifications.length}</strong> notification{filteredNotifications.length === 1 ? "" : "s"}
            </span>

            {searchQuery || activeFilter !== "All" ? (
              <button
                onClick={() => {
                  setSearchQuery("")
                  setActiveFilter("All")
                }}
                className="flex items-center gap-1 text-xs font-bold text-primary hover:underline cursor-pointer"
              >
                <RefreshCw className="size-3" /> Reset filters
              </button>
            ) : null}
          </div>

          {/* Notifications List */}
          <Card className="rounded-3xl border border-border/40 p-0 shadow-[0_4px_20px_-4px_rgba(0,0,0,0.05)] overflow-hidden bg-card">
            <motion.div
              variants={listVariants}
              initial="hidden"
              animate="show"
              className="flex flex-col divide-y divide-border/40"
            >
              <AnimatePresence mode="popLayout">
                {filteredNotifications.length === 0 ? (
                  <motion.div
                    key="empty"
                    variants={itemVariants}
                    className="flex flex-col items-center justify-center py-16 px-4 text-center space-y-4"
                  >
                    <div className="p-4 rounded-3xl bg-muted/50 text-muted-foreground border border-border/50">
                      <BellOff className="size-10 stroke-1 text-primary animate-pulse-subtle" />
                    </div>
                    <div className="max-w-md space-y-1">
                      <h3 className="text-base font-bold font-heading text-foreground">
                        No notifications found
                      </h3>
                      <p className="text-xs text-muted-foreground">
                        {searchQuery || activeFilter !== "All"
                          ? "Try clearing your search query or adjusting your filters."
                          : "You are all caught up! There are no new alerts in your inbox."}
                      </p>
                    </div>
                  </motion.div>
                ) : (
                  filteredNotifications.map((notif) => {
                    const styles = getNotificationTypeStyles(notif.type)
                    const IconComponent = styles.icon
                    const isRead = !!notif.read_at

                    return (
                      <motion.div
                        key={notif.uuid}
                        variants={itemVariants}
                        layout
                        className={cn(
                          "relative flex items-start gap-4 p-4.5 transition-all duration-300 group/item border-l-3 border-transparent",
                          !isRead && "bg-primary/5 hover:bg-primary/8 focus:bg-primary/8 before:absolute before:left-0 before:top-0 before:bottom-0 before:w-1",
                          !isRead && styles.borderAccent
                        )}
                      >
                        <div
                          className={cn(
                            "flex size-10 shrink-0 items-center justify-center rounded-2xl border transition-all duration-300 group-hover/item:scale-105 shadow-2xs",
                            styles.badgeBg
                          )}
                        >
                          <IconComponent className="size-4.5 stroke-2" />
                        </div>

                        <div className="min-w-0 flex-1 space-y-1">
                          <div className="flex items-start justify-between gap-3">
                            <div>
                              <span className="text-[10px] text-muted-foreground font-extrabold tracking-wider uppercase block">
                                {styles.label}
                              </span>
                              <h4 className={cn(
                                "text-sm font-extrabold leading-tight text-foreground transition-colors group-hover/item:text-primary",
                                !isRead ? "font-black" : "font-semibold opacity-90"
                              )}>
                                {notif.title}
                              </h4>
                            </div>

                            <div className="flex items-center gap-1.5 shrink-0">
                              {!isRead ? (
                                <span className="size-2 rounded-full bg-primary shadow-[0_0_8px_rgba(var(--primary),0.8)] animate-pulse" />
                              ) : null}
                            </div>
                          </div>

                          <p className="text-xs text-muted-foreground leading-relaxed">
                            {notif.description}
                          </p>

                          <div className="flex items-center gap-1 text-[10px] text-muted-foreground/80 font-bold pt-1">
                            <Clock className="size-3" />
                            <span>{new Date(notif.created_at).toLocaleString()}</span>
                          </div>
                        </div>

                        <div className="flex items-center gap-1 sm:opacity-0 group-hover/item:opacity-100 transition-opacity duration-200 shrink-0 self-center">
                          {!isRead && (
                            <button
                              onClick={() => void markAsRead(notif.uuid)}
                              className="p-1.5 rounded-xl bg-emerald-500/10 hover:bg-emerald-500 text-emerald-500 hover:text-white transition-all cursor-pointer border border-emerald-500/20"
                              title="Mark as read"
                            >
                              <Check className="size-3.5 stroke-[3]" />
                            </button>
                          )}
                          <button
                            onClick={() => void deleteNotification(notif.uuid)}
                            className="p-1.5 rounded-xl bg-rose-500/10 hover:bg-rose-500 text-rose-500 hover:text-white transition-all cursor-pointer border border-rose-500/20"
                            title="Delete alert"
                          >
                            <X className="size-3.5 stroke-[2.5]" />
                          </button>
                        </div>
                      </motion.div>
                    )
                  })
                )}
              </AnimatePresence>
            </motion.div>
          </Card>
        </div>

        {/* Right Column: Alerts Summary + Preferences */}
        <motion.div variants={itemVariants} className="space-y-4">
          <Card className="p-5.5 rounded-3xl border border-border/40 shadow-sm space-y-4 bg-card relative overflow-hidden">
            <div className="absolute right-0 top-0 size-24 bg-primary/5 blur-xl pointer-events-none" />
            <h3 className="font-heading text-sm font-extrabold text-foreground">Alert Statistics</h3>

            <div className="grid grid-cols-2 gap-3">
              <div className="p-3 bg-muted/40 rounded-2xl border border-border/40 text-center">
                <span className="text-[10px] text-muted-foreground font-bold uppercase block">Unread</span>
                <span className="text-xl font-extrabold font-heading text-primary">{unreadCount}</span>
              </div>
              <div className="p-3 bg-muted/40 rounded-2xl border border-border/40 text-center">
                <span className="text-[10px] text-muted-foreground font-bold uppercase block">Total</span>
                <span className="text-xl font-extrabold font-heading text-foreground">{notifications.length}</span>
              </div>
            </div>

            <p className="text-[11px] text-muted-foreground leading-relaxed text-center">
              {unreadCount > 0
                ? `You have ${unreadCount} unread alert${unreadCount === 1 ? "" : "s"} waiting for review.`
                : "You are all caught up! Good job keeping your inbox clear."}
            </p>
          </Card>

          <Card className="p-5.5 rounded-3xl border border-border/40 shadow-sm space-y-4 bg-card">
            <div className="flex items-center gap-2 border-b border-border/40 pb-2.5">
              <Settings className="size-4 text-primary" />
              <h3 className="font-heading text-sm font-extrabold text-foreground">Preferences</h3>
            </div>

            <NotificationPreferencesGrid />
          </Card>
        </motion.div>
      </div>
    </div>
  )
}
