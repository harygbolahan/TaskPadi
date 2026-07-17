import type { LucideIcon } from "lucide-react"
import {
  Wallet,
  Users,
  Award,
  ShieldCheck,
  Layers,
  Headphones,
} from "lucide-react"

export type Feature = {
  id: string
  title: string
  description: string
  icon: LucideIcon
  highlighted?: boolean
}

export const FEATURES: Feature[] = [
  {
    id: "wallet",
    title: "Instant wallet & withdrawals",
    description:
      "Track every earning in real time and cash out to your bank account whenever you're ready.",
    icon: Wallet,
    highlighted: true,
  },
  {
    id: "referrals",
    title: "Referral earnings",
    description:
      "Invite friends and earn a share of what they make, for as long as they keep working.",
    icon: Users,
  },
  {
    id: "achievements",
    title: "Achievements & streaks",
    description:
      "Level up, collect badges, and unlock bonus rewards for daily and weekly streaks.",
    icon: Award,
    highlighted: true,
  },
  {
    id: "verified",
    title: "Verified tasks",
    description:
      "Every task is reviewed before it's approved, so your effort always gets paid fairly.",
    icon: ShieldCheck,
  },
  {
    id: "multi-platform",
    title: "Multi-platform support",
    description:
      "Complete tasks across social media, apps, and websites — all from one dashboard.",
    icon: Layers,
  },
  {
    id: "support",
    title: "24/7 support",
    description:
      "Questions or issues with a task? Our team is on hand around the clock to help.",
    icon: Headphones,
  },
]
