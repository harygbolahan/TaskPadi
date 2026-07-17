import type { LucideIcon } from "lucide-react"
import {
  LayoutGrid,
  ListChecks,
  ClipboardList,
  Wallet,
  Banknote,
  Users,
  Award,
  Bell,
  User,
} from "lucide-react"

export type SidebarNavItem = {
  to: string
  label: string
  icon: LucideIcon
}

export const SIDEBAR_NAV_ITEMS: SidebarNavItem[] = [
  { to: "/dashboard", label: "Dashboard", icon: LayoutGrid },
  { to: "/tasks", label: "Tasks", icon: ClipboardList },
  { to: "/my-tasks", label: "My tasks", icon: ListChecks },
  { to: "/wallet", label: "Wallet", icon: Wallet },
  { to: "/withdrawals", label: "Withdrawals", icon: Banknote },
  { to: "/referrals", label: "Referrals", icon: Users },
  { to: "/achievements", label: "Achievements", icon: Award },
  { to: "/notifications", label: "Notifications", icon: Bell },
  { to: "/profile", label: "Profile", icon: User },
]
