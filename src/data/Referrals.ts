export const REFERRAL_CODE = "JAMIE2026"
export const REFERRAL_LINK = `https://taskfarm.example/join?ref=${REFERRAL_CODE}`

export type ReferredUserStatus = "Active" | "Inactive"

export type ReferredUser = {
  id: string
  name: string
  email: string
  joinedDate: string
  status: ReferredUserStatus
  earned: number
  tasksCompleted: number
  lastActive: string
  avatarColor: string
}

export const REFERRAL_SUMMARY = {
  totalReferrals: 18,
  activeReferrals: 11,
  totalEarnings: 64_125,
  commissionRate: 10,
  tier: "Gold Referrer (10% Lifetime)",
}

export const REFERRED_USERS: ReferredUser[] = [
  {
    id: "REF-101",
    name: "Amara Okeke",
    email: "amara.o@example.com",
    joinedDate: "12 Jul 2026",
    status: "Active",
    earned: 12_600,
    tasksCompleted: 24,
    lastActive: "Today",
    avatarColor: "bg-emerald-500",
  },
  {
    id: "REF-102",
    name: "Daniel Richards",
    email: "daniel.r@example.com",
    joinedDate: "05 Jul 2026",
    status: "Active",
    earned: 9_150,
    tasksCompleted: 18,
    lastActive: "Yesterday",
    avatarColor: "bg-amber-500",
  },
  {
    id: "REF-103",
    name: "Priya Kumar",
    email: "priya.k@example.com",
    joinedDate: "28 Jun 2026",
    status: "Active",
    earned: 16_875,
    tasksCompleted: 32,
    lastActive: "2 days ago",
    avatarColor: "bg-purple-500",
  },
  {
    id: "REF-104",
    name: "Michael Chen",
    email: "michael.c@example.com",
    joinedDate: "20 Jun 2026",
    status: "Inactive",
    earned: 3_000,
    tasksCompleted: 5,
    lastActive: "2 weeks ago",
    avatarColor: "bg-slate-500",
  },
  {
    id: "REF-105",
    name: "Sofia Lopez",
    email: "sofia.l@example.com",
    joinedDate: "10 Jun 2026",
    status: "Active",
    earned: 8_250,
    tasksCompleted: 15,
    lastActive: "Today",
    avatarColor: "bg-sky-500",
  },
  {
    id: "REF-106",
    name: "Emmanuel Ade",
    email: "emmanuel.a@example.com",
    joinedDate: "02 Jun 2026",
    status: "Active",
    earned: 14_250,
    tasksCompleted: 27,
    lastActive: "3 days ago",
    avatarColor: "bg-rose-500",
  },
]
