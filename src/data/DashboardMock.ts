export const WALLET_BALANCE = 426_750

export const EARNINGS_SUMMARY = {
  today: 27_750,
  weekly: 144_375,
  monthly: 619_200,
  lifetime: 4_260_900,
}

export const TASK_COUNTS = {
  available: 42,
  active: 5,
  pendingVerification: 3,
  completed: 128,
}

export type EarningsPoint = { label: string; value: number }

export type RangeKey = "today" | "week" | "month" | "all"

export const RANGE_OPTIONS: { key: RangeKey; label: string }[] = [
  { key: "today", label: "Today" },
  { key: "week", label: "This week" },
  { key: "month", label: "This month" },
  { key: "all", label: "All time" },
]

export type RangeSummary = {
  chart: EarningsPoint[]
  earned: number
  earnedTrend: number
  tasksCompleted: number
  tasksTrend: number
  pendingEarnings: number
  pendingTrend: number
  withdrawn: number
  withdrawnTrend: number
}

export const RANGE_DATA: Record<RangeKey, RangeSummary> = {
  today: {
    chart: [
      { label: "6am", value: 0 },
      { label: "9am", value: 3_000 },
      { label: "12pm", value: 9_000 },
      { label: "3pm", value: 15_000 },
      { label: "6pm", value: 22_000 },
      { label: "9pm", value: 27_750 },
    ],
    earned: 27_750,
    earnedTrend: 12.5,
    tasksCompleted: 4,
    tasksTrend: 8.3,
    pendingEarnings: 6_000,
    pendingTrend: -2.1,
    withdrawn: 0,
    withdrawnTrend: 0,
  },
  week: {
    chart: [
      { label: "Mon", value: 18_000 },
      { label: "Tue", value: 27_000 },
      { label: "Wed", value: 13_500 },
      { label: "Thu", value: 33_000 },
      { label: "Fri", value: 22_500 },
      { label: "Sat", value: 36_000 },
      { label: "Sun", value: 27_750 },
    ],
    earned: 144_375,
    earnedTrend: 15.4,
    tasksCompleted: 19,
    tasksTrend: 12.8,
    pendingEarnings: 18_900,
    pendingTrend: 4.2,
    withdrawn: 75_000,
    withdrawnTrend: 25.0,
  },
  month: {
    chart: [
      { label: "Week 1", value: 96_000 },
      { label: "Week 2", value: 112_000 },
      { label: "Week 3", value: 144_375 },
      { label: "Week 4", value: 156_000 },
    ],
    earned: 619_200,
    earnedTrend: 22.1,
    tasksCompleted: 84,
    tasksTrend: 18.5,
    pendingEarnings: 32_000,
    pendingTrend: -7.5,
    withdrawn: 225_000,
    withdrawnTrend: 15.2,
  },
  all: {
    chart: [
      { label: "Feb", value: 380_000 },
      { label: "Mar", value: 420_000 },
      { label: "Apr", value: 510_000 },
      { label: "May", value: 470_000 },
      { label: "Jun", value: 560_000 },
      { label: "Jul", value: 619_200 },
    ],
    earned: 4_260_900,
    earnedTrend: 35.8,
    tasksCompleted: 612,
    tasksTrend: 24.6,
    pendingEarnings: 45_000,
    pendingTrend: -12.3,
    withdrawn: 1_850_000,
    withdrawnTrend: 8.9,
  },
}

export const DAILY_CHALLENGE = {
  title: "Complete 5 tasks today",
  progress: 3,
  goal: 5,
  reward: 7_500,
}

export const LEADERBOARD_POSITION = {
  rank: 214,
  totalWorkers: 50120,
  percentile: 1,
}

export type LeaderboardWorker = {
  rank: number
  name: string
  earnings: number
  avatar: string
  isCurrentUser?: boolean
}

export const LEADERBOARD_TOP_WORKERS: LeaderboardWorker[] = [
  { rank: 1, name: "Sarah Chen", earnings: 420500, avatar: "SC" },
  { rank: 2, name: "Alex Rivera", earnings: 385000, avatar: "AR" },
  { rank: 3, name: "Marcus Johnson", earnings: 312000, avatar: "MJ" },
  { rank: 214, name: "Jamie Doe", earnings: 144375, avatar: "JD", isCurrentUser: true },
]

export type RecentTask = {
  id: string
  title: string
  platform: string
  reward: number
  status: "Completed" | "Pending" | "In Progress" | "Rejected"
  date: string
}

export const RECENT_TASKS: RecentTask[] = [
  { id: "TF-3081", title: "Follow @taskfarm on Instagram", platform: "Instagram", reward: 600, status: "Completed", date: "17 Jul, 09:45 AM" },
  { id: "TF-3080", title: "Subscribe to tech channel", platform: "YouTube", reward: 900, status: "Pending", date: "16 Jul, 04:20 PM" },
  { id: "TF-3079", title: "Vote in product poll", platform: "Website", reward: 375, status: "Completed", date: "16 Jul, 11:05 AM" },
  { id: "TF-3078", title: "Share launch post", platform: "Facebook", reward: 750, status: "In Progress", date: "15 Jul, 06:15 PM" },
  { id: "TF-3077", title: "Comment on announcement", platform: "Twitter", reward: 450, status: "Rejected", date: "14 Jul, 02:40 PM" },
]
