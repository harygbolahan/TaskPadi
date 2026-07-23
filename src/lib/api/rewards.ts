import { apiRequest } from "@/lib/apiClient"
import type { Money } from "@/lib/api/types"

export interface RewardsSummary {
  xp_total: number
  level: number
  next_level_at_xp: number | null
  streak_days: number
  longest_streak_days: number
}

export interface Achievement {
  uuid: string
  code: string
  name: string
  description: string
  icon: string | null
  xp_reward: number
  bonus_reward_kobo: number
}

export interface UnlockedAchievement extends Achievement {
  unlocked_at: string | null
}

export interface LockedAchievement extends Achievement {
  progress: { current: number; threshold: number }
}

export interface AchievementsResponse {
  unlocked: UnlockedAchievement[]
  locked: LockedAchievement[]
}

export interface Milestone {
  uuid: string
  code: string
  title: string
  description: string
  reward_kobo: number
  progress: { current: number; target: number }
  achieved_at: string | null
}

export interface LeaderboardEntry {
  rank: number
  username: string | null
  avatar_url: string | null
  level: number
  earnings: Money
  is_current_user: boolean
}

export interface Leaderboard {
  top: LeaderboardEntry[]
  me: {
    rank: number
    earnings: Money
    percentile: number
    total_workers: number
  }
}

export type ReferralCommissionSchedule = "one_time" | "recurring"
export type ReferralCommissionRateType = "flat" | "percent"

export interface ReferralCommissionConfig {
  schedule: ReferralCommissionSchedule
  rate_type: ReferralCommissionRateType
  /** Kobo amount when rate_type is "flat", basis points (1 bp = 0.01%) when "percent". */
  value: number
  qualifying_tasks: number
}

export type ReferralEntryStatus = "PENDING" | "QUALIFIED" | "REWARDED" | "VOID"

export interface ReferralEntry {
  uuid: string
  referred_username: string | null
  referred_email: string | null
  tasks_completed: number
  last_active_at: string | null
  status: ReferralEntryStatus
  qualified_at: string | null
  rewarded_at: string | null
  earned: Money
}

export interface ReferralStats {
  code: string
  share_url: string
  stats: { pending: number; qualified: number; rewarded: number }
  earnings_total: Money
  commission_config: ReferralCommissionConfig
  referrals: ReferralEntry[]
}

export interface PlatformStats {
  payouts_completed: number
  global_workers: number
  total_payouts: Money
  tasks_completed: number
  active_pool: Money
}

function getRewardsSummary(): Promise<RewardsSummary> {
  return apiRequest<RewardsSummary>("/me/rewards/summary")
}

function getPlatformStats(): Promise<PlatformStats> {
  return apiRequest<PlatformStats>("/me/platform-stats")
}

function getLeaderboard(): Promise<Leaderboard> {
  return apiRequest<Leaderboard>("/me/leaderboard")
}

function getReferrals(): Promise<ReferralStats> {
  return apiRequest<ReferralStats>("/me/referrals")
}

function getAchievements(): Promise<AchievementsResponse> {
  return apiRequest<AchievementsResponse>("/me/achievements")
}

function getMilestones(): Promise<Milestone[]> {
  return apiRequest<Milestone[]>("/me/milestones")
}

export const rewardsApi = {
  getRewardsSummary,
  getPlatformStats,
  getLeaderboard,
  getReferrals,
  getAchievements,
  getMilestones,
}
