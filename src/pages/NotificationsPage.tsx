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
  MessageCircle,
  Check,
  // Settings,
  Clock,
  Loader2,
} from "lucide-react"
import type { LucideIcon } from "lucide-react"
import { motion, AnimatePresence, type Variants } from "framer-motion"

import { Button } from "@/components/ui/Button"
import { Card } from "@/components/ui/Card"
// import { NotificationPreferencesGrid } from "@/components/NotificationPreferencesGrid"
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
  { value: "All", label: "All" },
  { value: "Unread", label: "Unread" },
  { value: "task", label: "Tasks" },
  { value: "withdrawal", label: "Payments" },
  { value: "reward", label: "Rewards" },
  { value: "security", label: "Security" },
  { value: "support", label: "Support" },
] as const

function getNotificationTypeStyles(type: NotificationType) {
  switch (type) {
    case "task":
      return {
        badgeBg: "bg-sky-500/10 text-sky-600 dark:text-sky-400 border-sky-500/20",
        borderAccent: "before:bg-sky-500",
        icon: ClipboardList as LucideIcon,
        label: "Task",
      }
    case "withdrawal":
      return {
        badgeBg: "bg-emerald-500/10 text-emerald-600 dark:text-emerald-400 border-emerald-500/20",
        borderAccent: "before:bg-emerald-500",
        icon: Banknote as LucideIcon,
        label: "Payment",
      }
    case "reward":
      return {
        badgeBg: "bg-amber-500/10 text-amber-600 dark:text-amber-400 border-amber-500/20",
        borderAccent: "before:bg-amber-500",
        icon: Gift as LucideIcon,
        label: "Reward",
      }
    case "promotion":
      return {
        badgeBg: "bg-purple-500/10 text-purple-600 dark:text-purple-400 border-purple-500/20",
        borderAccent: "before:bg-purple-500",
        icon: Sparkles as LucideIcon,
        label: "Promo",
      }
    case "security":
      return {
        badgeBg: "bg-slate-500/10 text-slate-600 dark:text-slate-400 border-slate-500/20",
        borderAccent: "before:bg-slate-500",
        icon: ShieldCheck as LucideIcon,
        label: "Security",
      }
    case "support":
      return {
        badgeBg: "bg-violet-500/10 text-violet-600 dark:text-violet-400 border-violet-500/20",
        borderAccent: "before:bg-violet-500",
        icon: MessageCircle as LucideIcon,
        label: "Support",
      }
    default:
      return {
        badgeBg: "bg-rose-500/10 text-rose-600 dark:text-rose-400 border-rose-500/20",
        borderAccent: "before:bg-rose-500",
        icon: Megaphone as LucideIcon,
        label: "Platform",
      }
  }
}

function formatRelativeTime(isoString: string): string {
  try {
    const date = new Date(isoString)
    const now = new Date()
    const diffSeconds = Math.floor((now.getTime() - date.getTime()) / 1000)

    if (diffSeconds < 60) return "Just now"
    if (diffSeconds < 3600) return `${Math.floor(diffSeconds / 60)}m ago`
    if (diffSeconds < 86400) return `${Math.floor(diffSeconds / 3600)}h ago`
    if (diffSeconds < 172800) return "Yesterday"
    return new Intl.DateTimeFormat("en-GB", { day: "2-digit", month: "short" }).format(date)
  } catch {
    return isoString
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
    <div className="mx-auto flex w-full max-w-7xl flex-col gap-5 p-4 sm:gap-6 sm:p-6">
      {/* Page Header */}
      <div className="flex flex-col justify-between gap-3 sm:flex-row sm:items-center">
        <div>
          <div className="mb-1.5 inline-flex items-center gap-2 rounded-full border border-primary/20 bg-primary/10 px-3 py-1 text-xs font-bold text-primary">
            <Bell className="size-3.5" /> Notifications
          </div>
          <h1 className="font-heading text-2xl font-extrabold tracking-tight text-foreground sm:text-3xl">
            Notifications Center
          </h1>
          <p className="mt-1 text-xs text-muted-foreground sm:text-sm">
            Stay updated with your tasks, earnings, payouts, and platform alerts.
          </p>
        </div>

        {notifications.length > 0 && (
          <div className="flex items-center gap-2">
            {unreadCount > 0 && (
              <Button
                variant="outline"
                onClick={() => void markAllAsRead()}
                className="h-9 cursor-pointer gap-1.5 rounded-2xl border-border text-xs font-bold sm:h-10 sm:gap-2"
              >
                <CheckCircle2 className="size-3.5 sm:size-4" /> Mark all read
              </Button>
            )}
            <Button
              variant="destructive"
              onClick={() => void clearAllNotifications()}
              className="h-9 cursor-pointer gap-1.5 rounded-2xl border-0 bg-rose-500/10 text-xs font-bold text-rose-600 hover:bg-rose-500/20 dark:text-rose-400 sm:h-10 sm:gap-2"
            >
              <Trash2 className="size-3.5 sm:size-4" /> Clear all
            </Button>
          </div>
        )}
      </div>

      {/* Main Layout Grid */}
      <div className="grid w-full grid-cols-1 gap-5 lg:grid-cols-4 lg:gap-6">
        {/* Left Column: Notifications Listing */}
        <div className="flex flex-col space-y-4 lg:col-span-4">
          {/* Search & Filter Toolbar */}
          <Card className="flex flex-col gap-3 rounded-3xl border border-border/50 bg-card p-3.5 shadow-xs sm:p-4 md:flex-row md:items-center md:justify-between">
            {/* Search Bar */}
            <div className="relative flex-1">
              <Search className="pointer-events-none absolute top-1/2 left-3.5 size-4 -translate-y-1/2 text-muted-foreground" />
              <input
                type="text"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                placeholder="Search notifications..."
                className="w-full rounded-2xl border border-border/60 bg-muted/40 py-2 pr-8 pl-10 text-xs font-semibold text-foreground transition-colors outline-hidden focus:border-primary/50 focus:bg-background sm:text-sm"
              />
              {searchQuery && (
                <button
                  onClick={() => setSearchQuery("")}
                  className="absolute top-1/2 right-3 -translate-y-1/2 cursor-pointer rounded-full p-1 text-muted-foreground hover:bg-muted"
                >
                  <X className="size-3.5" />
                </button>
              )}
            </div>

            {/* Filter Tabs */}
            <div className="flex shrink-0 items-center gap-1.5 overflow-x-auto scrollbar-none">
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
                      "relative flex shrink-0 cursor-pointer items-center gap-1.5 rounded-2xl border-0 px-3 py-1.5 text-xs font-bold whitespace-nowrap transition-all",
                      isActive
                        ? "bg-primary font-extrabold text-primary-foreground shadow-md shadow-primary/20"
                        : "bg-muted/40 text-muted-foreground hover:bg-muted/75 hover:text-foreground"
                    )}
                  >
                    <span>{tab.label}</span>
                    <span
                      className={cn(
                        "rounded-full px-1.5 py-0.5 text-[10px] font-extrabold transition-colors",
                        isActive
                          ? "bg-primary-foreground/20 text-primary-foreground"
                          : "border border-border/50 bg-background text-muted-foreground"
                      )}
                    >
                      {count}
                    </span>
                  </button>
                )
              })}
            </div>
          </Card>

          {/* Notifications List Card */}
          <Card className="overflow-hidden rounded-3xl border border-border/50 bg-card p-0 shadow-xs">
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
                    className="flex flex-col items-center justify-center space-y-3 py-16 px-4 text-center"
                  >
                    <div className="rounded-3xl border border-border/50 bg-muted/50 p-4 text-muted-foreground">
                      <BellOff className="size-9 stroke-1 text-primary" />
                    </div>
                    <div className="max-w-md space-y-1">
                      <h3 className="font-heading text-base font-bold text-foreground">
                        No notifications
                      </h3>
                      <p className="text-xs text-muted-foreground">
                        {searchQuery || activeFilter !== "All"
                          ? "Try clearing your search query or switching filters."
                          : "You're all caught up! No notifications in your inbox."}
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
                          "group/item relative flex items-start gap-3.5 p-4 transition-all duration-200 border-l-3",
                          !isRead
                            ? "border-l-primary bg-primary/5 hover:bg-primary/8"
                            : "border-l-transparent hover:bg-muted/30"
                        )}
                      >
                        <div
                          className={cn(
                            "flex size-9 shrink-0 items-center justify-center rounded-2xl border shadow-2xs",
                            styles.badgeBg
                          )}
                        >
                          <IconComponent className="size-4 stroke-2" />
                        </div>

                        <div className="min-w-0 flex-1 space-y-1">
                          <div className="flex items-center justify-between gap-2">
                            <div className="flex items-center gap-2">
                              <span className="text-[10px] font-extrabold text-muted-foreground uppercase">
                                {styles.label}
                              </span>
                              {!isRead && (
                                <span className="size-2 rounded-full bg-primary" />
                              )}
                            </div>
                            <span className="flex items-center gap-1 text-[11px] font-medium text-muted-foreground">
                              <Clock className="size-3 opacity-60" />
                              {formatRelativeTime(notif.created_at)}
                            </span>
                          </div>

                          <h4
                            className={cn(
                              "text-sm font-extrabold leading-tight text-foreground",
                              !isRead ? "font-black" : "font-semibold text-foreground/90"
                            )}
                          >
                            {notif.title}
                          </h4>

                          <p className="text-xs leading-relaxed text-muted-foreground">
                            {notif.description}
                          </p>
                        </div>

                        <div className="flex shrink-0 items-center gap-1 opacity-80 sm:opacity-0 group-hover/item:opacity-100 transition-opacity">
                          {!isRead && (
                            <button
                              onClick={() => void markAsRead(notif.uuid)}
                              className="cursor-pointer rounded-xl border border-emerald-500/20 bg-emerald-500/10 p-1.5 text-emerald-500 hover:bg-emerald-500 hover:text-primary-foreground transition-all"
                              title="Mark as read"
                            >
                              <Check className="size-3.5 stroke-3" />
                            </button>
                          )}
                          <button
                            onClick={() => void deleteNotification(notif.uuid)}
                            className="cursor-pointer rounded-xl border border-rose-500/20 bg-rose-500/10 p-1.5 text-rose-500 hover:bg-rose-500 hover:text-white transition-all"
                            title="Delete"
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

        {/* Right Column: Preferences & Stats */}
        {/* <motion.div variants={itemVariants} className="space-y-4">
          <Card className="space-y-4 rounded-3xl border border-border/50 bg-card p-5 shadow-xs">
            <div className="flex items-center justify-between border-b border-border/40 pb-3">
              <div className="flex items-center gap-2">
                <Settings className="size-4 text-primary" />
                <h3 className="font-heading text-sm font-extrabold text-foreground">
                  Alert Preferences
                </h3>
              </div>
              <span className="rounded-full bg-primary/10 px-2 py-0.5 text-[10px] font-bold text-primary">
                {unreadCount} unread
              </span>
            </div>

            <NotificationPreferencesGrid />
          </Card>
        </motion.div> */}
      </div>
    </div>
  )
}
