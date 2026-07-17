export const WALLET_BALANCE = 284.5

export const EARNINGS_SUMMARY = {
  today: 18.5,
  weekly: 96.25,
  monthly: 412.8,
  lifetime: 2840.6,
}

export const TASK_COUNTS = {
  available: 42,
  active: 5,
  pendingVerification: 3,
  completed: 128,
}

export const WEEKLY_EARNINGS_CHART = [
  { label: "Mon", value: 12 },
  { label: "Tue", value: 18 },
  { label: "Wed", value: 9 },
  { label: "Thu", value: 22 },
  { label: "Fri", value: 15 },
  { label: "Sat", value: 24 },
  { label: "Sun", value: 18.5 },
]

export const DAILY_CHALLENGE = {
  title: "Complete 5 tasks today",
  progress: 3,
  goal: 5,
  reward: 5,
}

export const LEADERBOARD_POSITION = {
  rank: 214,
  totalWorkers: 50120,
  percentile: 1,
}

export type RecentTask = {
  id: string
  title: string
  platform: string
  reward: number
  status: "Completed" | "Pending" | "In Progress" | "Rejected"
  date: string
}

export const RECENT_TASKS: RecentTask[] = [
  { id: "TF-3081", title: "Follow @taskfarm on Instagram", platform: "Instagram", reward: 0.4, status: "Completed", date: "17 Jul, 09:45 AM" },
  { id: "TF-3080", title: "Subscribe to tech channel", platform: "YouTube", reward: 0.6, status: "Pending", date: "16 Jul, 04:20 PM" },
  { id: "TF-3079", title: "Vote in product poll", platform: "Website", reward: 0.25, status: "Completed", date: "16 Jul, 11:05 AM" },
  { id: "TF-3078", title: "Share launch post", platform: "Facebook", reward: 0.5, status: "In Progress", date: "15 Jul, 06:15 PM" },
  { id: "TF-3077", title: "Comment on announcement", platform: "Twitter", reward: 0.3, status: "Rejected", date: "14 Jul, 02:40 PM" },
]
