import type { LucideIcon } from "lucide-react"
import {
  LayoutGrid,
  ListChecks,
  ClipboardList,
  Wallet,
  Banknote,
  Users,
  // Award,
  Trophy,
  Bell,
  User,
  MessageCircle,
  GraduationCap,
} from "lucide-react"

export type SidebarNavItem = {
  to: string
  label: string
  icon: LucideIcon
  /** Marks this item as the one that shows the live support-unread badge. */
  badgeKey?: "support"
}

export type SidebarNavGroup = {
  label: string
  items: SidebarNavItem[]
}

export const SIDEBAR_NAV_GROUPS: SidebarNavGroup[] = [
  {
    label: "Main",
    items: [
      { to: "/dashboard", label: "Dashboard", icon: LayoutGrid },
      { to: "/tasks", label: "Tasks", icon: ClipboardList },
      { to: "/my-tasks", label: "My tasks", icon: ListChecks },
    ],
  },
  {
    label: "Earnings",
    items: [
      { to: "/wallet", label: "Wallet", icon: Wallet },
      { to: "/withdrawals", label: "Withdrawals", icon: Banknote },
      { to: "/referrals", label: "Referrals", icon: Users },
      { to: "/leaderboard", label: "Leaderboard", icon: Trophy },
    ],
  },
  {
    label: "Account",
    items: [
      // { to: "/achievements", label: "Achievements", icon: Award },
      { to: "/tutorials", label: "Tutorials", icon: GraduationCap },
      { to: "/support", label: "Support", icon: MessageCircle, badgeKey: "support" },
      { to: "/notifications", label: "Notifications", icon: Bell },
      { to: "/profile", label: "Profile", icon: User },
    ],
  },
]

export const SIDEBAR_NAV_ITEMS: SidebarNavItem[] = SIDEBAR_NAV_GROUPS.flatMap(
  (group) => group.items
)
