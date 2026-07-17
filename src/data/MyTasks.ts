export type MyTaskStatus =
  | "Pending"
  | "In Progress"
  | "Submitted"
  | "Approved"
  | "Rejected"
  | "Expired"

export type MyTask = {
  id: string
  title: string
  platform: string
  reward: number
  status: MyTaskStatus
  date: string
}

export const MY_TASKS: MyTask[] = [
  { id: "1", title: "Follow @taskfarm on Instagram", platform: "Instagram", reward: 0.4, status: "Approved", date: "17 Jul 2026" },
  { id: "2", title: "Subscribe to Tech Weekly on YouTube", platform: "YouTube", reward: 0.6, status: "Submitted", date: "16 Jul 2026" },
  { id: "3", title: "Vote in our product roadmap poll", platform: "Website", reward: 0.25, status: "Approved", date: "16 Jul 2026" },
  { id: "4", title: "Share our launch post on Facebook", platform: "Facebook", reward: 0.5, status: "In Progress", date: "15 Jul 2026" },
  { id: "5", title: "Comment on our announcement tweet", platform: "Twitter", reward: 0.3, status: "Rejected", date: "14 Jul 2026" },
  { id: "6", title: "Join our Telegram community", platform: "Telegram", reward: 0.35, status: "Pending", date: "13 Jul 2026" },
  { id: "7", title: "Download the Task Farm mobile app", platform: "Website", reward: 0.8, status: "Expired", date: "10 Jul 2026" },
  { id: "8", title: "Like our latest Instagram post", platform: "Instagram", reward: 0.2, status: "Pending", date: "17 Jul 2026" },
]
