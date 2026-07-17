import type { LucideIcon } from "lucide-react"
import { Award, Flame, Rocket, ShieldCheck, Star, Target, Trophy, Zap } from "lucide-react"

export const PROFILE_PROGRESS = {
  level: 12,
  xp: 3420,
  xpForNextLevel: 4000,
  currentStreak: 7,
  longestStreak: 21,
}

export type AchievementBadge = {
  id: string
  title: string
  description: string
  icon: LucideIcon
  earned: boolean
}

export const BADGES: AchievementBadge[] = [
  { id: "first-task", title: "First task", description: "Complete your first task", icon: Rocket, earned: true },
  { id: "streak-7", title: "Week streak", description: "7-day daily streak", icon: Flame, earned: true },
  { id: "verified", title: "Verified worker", description: "Complete identity verification", icon: ShieldCheck, earned: true },
  { id: "top-100", title: "Top 100", description: "Reach the top 100 leaderboard", icon: Trophy, earned: false },
  { id: "hundred-tasks", title: "Centurion", description: "Complete 100 tasks", icon: Target, earned: true },
  { id: "fast-worker", title: "Speed runner", description: "Complete 10 tasks in a day", icon: Zap, earned: false },
  { id: "five-star", title: "Five star", description: "Maintain a perfect approval rate for a month", icon: Star, earned: false },
  { id: "referrer", title: "Recruiter", description: "Refer 10 active workers", icon: Award, earned: true },
]

export type Milestone = {
  id: string
  title: string
  reward: number
  achievedDate?: string
}

export const MONTHLY_MILESTONES: Milestone[] = [
  { id: "1", title: "Complete 50 tasks this month", reward: 7_500, achievedDate: "05 Jul 2026" },
  { id: "2", title: "Earn ₦150,000 this month", reward: 15_000, achievedDate: "15 Jul 2026" },
  { id: "3", title: "Refer 3 new workers this month", reward: 12_000 },
]
