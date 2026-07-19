import type { LucideIcon } from "lucide-react"
import { Banknote, Gift, ClipboardList, Megaphone, Sparkles } from "lucide-react"

export type NotificationType = "task" | "withdrawal" | "reward" | "promotion" | "announcement"

export type Notification = {
  id: string
  type: NotificationType
  title: string
  description: string
  date: string
  read: boolean
}

export const NOTIFICATION_ICONS: Record<NotificationType, LucideIcon> = {
  task: ClipboardList,
  withdrawal: Banknote,
  reward: Gift,
  promotion: Sparkles,
  announcement: Megaphone,
}

export const NOTIFICATIONS: Notification[] = [
  { id: "1", type: "task", title: "New tasks available", description: "12 new tasks matching your interests just went live.", date: "2 minutes ago", read: false },
  { id: "2", type: "withdrawal", title: "Withdrawal completed", description: "Your withdrawal of ₦50,000 to GTBank ****1234 has been completed.", date: "1 hour ago", read: false },
  { id: "3", type: "reward", title: "Streak bonus earned", description: "You earned a ₦2,000 bonus for your 7-day streak.", date: "3 hours ago", read: false },
  { id: "4", type: "task", title: "Task approved", description: "Your submission for \"Follow @taskfarm on Instagram\" was approved.", date: "Yesterday", read: true },
  { id: "5", type: "promotion", title: "Double rewards weekend", description: "Earn 2x rewards on all Instagram tasks this weekend only.", date: "2 days ago", read: true },
  { id: "6", type: "announcement", title: "Scheduled maintenance", description: "Task Farm will be briefly unavailable on Sunday at 2 AM UTC.", date: "3 days ago", read: true },
]
