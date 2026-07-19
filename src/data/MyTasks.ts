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
  category: string
  reward: number
  status: MyTaskStatus
  date: string
  timeRemaining?: string
  proofSubmitted?: string
  rejectionReason?: string
  instructions?: string
  advertiser?: string
}

export const MY_TASKS: MyTask[] = [
  {
    id: "1",
    title: "Follow @taskfarm on Instagram",
    platform: "Instagram",
    category: "Social Follow",
    reward: 600,
    status: "Approved",
    date: "17 Jul 2026",
    proofSubmitted: "Screenshot of Instagram profile following @taskfarm submitted",
    advertiser: "TaskFarm Official",
  },
  {
    id: "2",
    title: "Subscribe to Tech Weekly on YouTube",
    platform: "YouTube",
    category: "Subscribe",
    reward: 900,
    status: "Submitted",
    date: "16 Jul 2026",
    timeRemaining: "Review in ~2 hrs",
    proofSubmitted: "Username @alex_tech_fan submitted with channel link",
    advertiser: "TechWeekly TV",
  },
  {
    id: "3",
    title: "Vote in our product roadmap poll",
    platform: "Website",
    category: "Survey & Vote",
    reward: 375,
    status: "Approved",
    date: "16 Jul 2026",
    proofSubmitted: "Poll submission ID #90481 verified",
    advertiser: "ProductX Labs",
  },
  {
    id: "4",
    title: "Share our launch post on Facebook",
    platform: "Facebook",
    category: "Social Share",
    reward: 750,
    status: "In Progress",
    date: "15 Jul 2026",
    timeRemaining: "45 mins left",
    instructions: "Share public post with hashtag #TaskFarmLaunch and upload link",
    advertiser: "TaskFarm Marketing",
  },
  {
    id: "5",
    title: "Comment on our announcement tweet",
    platform: "Twitter",
    category: "Engagement",
    reward: 450,
    status: "Rejected",
    date: "14 Jul 2026",
    rejectionReason: "Comment did not meet minimum length requirement (min 10 words)",
    advertiser: "CryptoFarm Media",
  },
  {
    id: "6",
    title: "Join our Telegram community channel",
    platform: "Telegram",
    category: "Community",
    reward: 525,
    status: "Pending",
    date: "13 Jul 2026",
    timeRemaining: "Awaiting system verification",
    advertiser: "TaskFarm Official",
  },
  {
    id: "7",
    title: "Download and rate the Task Farm app",
    platform: "Website",
    category: "App Download",
    reward: 1200,
    status: "Expired",
    date: "10 Jul 2026",
    rejectionReason: "Completion window expired before submission",
    advertiser: "Mobile App Team",
  },
  {
    id: "8",
    title: "Like our latest Instagram reel",
    platform: "Instagram",
    category: "Like & Save",
    reward: 300,
    status: "Pending",
    date: "17 Jul 2026",
    timeRemaining: "Review in ~5 hrs",
    proofSubmitted: "Handle @dev_user liked reel",
    advertiser: "TaskFarm Socials",
  },
]
