export type TaskListing = {
  id: string
  title: string
  description: string
  instructions: string[]
  platform: string
  category: string
  country: string
  reward: number
  estimatedMinutes: number
  link: string
}

export const PLATFORMS = ["All platforms", "Instagram", "Twitter", "Facebook", "YouTube", "Telegram", "Website"]
export const CATEGORIES = ["All categories", "Follow", "Like", "Comment", "Share", "Subscribe", "Download", "Visit", "Vote"]
export const COUNTRIES = ["All countries", "Global", "Nigeria", "India", "Philippines", "United States"]

export const TASKS: TaskListing[] = [
  {
    id: "1",
    title: "Follow @taskfarm on Instagram",
    description: "Follow our official Instagram account and stay for at least 24 hours.",
    instructions: [
      "Open the Instagram link below",
      "Tap the Follow button on the profile",
      "Take a screenshot showing you're following",
      "Upload the screenshot as proof",
    ],
    platform: "Instagram",
    category: "Follow",
    country: "Global",
    reward: 0.4,
    estimatedMinutes: 2,
    link: "https://instagram.com/taskfarm",
  },
  {
    id: "2",
    title: "Subscribe to Tech Weekly on YouTube",
    description: "Subscribe to the channel and enable notifications.",
    instructions: [
      "Open the YouTube link below",
      "Click Subscribe and enable the bell icon",
      "Take a screenshot of your subscription",
      "Upload the screenshot as proof",
    ],
    platform: "YouTube",
    category: "Subscribe",
    country: "Global",
    reward: 0.6,
    estimatedMinutes: 3,
    link: "https://youtube.com/@techweekly",
  },
  {
    id: "3",
    title: "Vote in our product roadmap poll",
    description: "Cast your vote on which feature we should build next.",
    instructions: [
      "Open the poll link below",
      "Select any option and submit your vote",
      "Take a screenshot of your submitted vote",
    ],
    platform: "Website",
    category: "Vote",
    country: "Global",
    reward: 0.25,
    estimatedMinutes: 1,
    link: "https://taskfarm.example/poll",
  },
  {
    id: "4",
    title: "Share our launch post on Facebook",
    description: "Share the pinned launch announcement to your timeline.",
    instructions: [
      "Open the Facebook post link below",
      "Click Share and post it publicly",
      "Take a screenshot of your shared post",
    ],
    platform: "Facebook",
    category: "Share",
    country: "Nigeria",
    reward: 0.5,
    estimatedMinutes: 2,
    link: "https://facebook.com/taskfarm/posts/1",
  },
  {
    id: "5",
    title: "Comment on our announcement tweet",
    description: "Leave a genuine comment on the pinned announcement.",
    instructions: [
      "Open the tweet link below",
      "Leave a comment of at least 10 words",
      "Take a screenshot of your comment",
    ],
    platform: "Twitter",
    category: "Comment",
    country: "India",
    reward: 0.3,
    estimatedMinutes: 2,
    link: "https://twitter.com/taskfarm/status/1",
  },
  {
    id: "6",
    title: "Join our Telegram community",
    description: "Join the Task Farm Telegram channel for updates.",
    instructions: [
      "Open the Telegram link below",
      "Tap Join Channel",
      "Take a screenshot showing you've joined",
    ],
    platform: "Telegram",
    category: "Follow",
    country: "Philippines",
    reward: 0.35,
    estimatedMinutes: 1,
    link: "https://t.me/taskfarm",
  },
  {
    id: "7",
    title: "Download the Task Farm mobile app",
    description: "Install our app from the store and open it once.",
    instructions: [
      "Open the store link below",
      "Download and install the app",
      "Open the app and take a screenshot of the home screen",
    ],
    platform: "Website",
    category: "Download",
    country: "United States",
    reward: 0.8,
    estimatedMinutes: 4,
    link: "https://taskfarm.example/app",
  },
  {
    id: "8",
    title: "Like our latest Instagram post",
    description: "Like the most recent post on our Instagram feed.",
    instructions: [
      "Open the Instagram link below",
      "Like the most recent post",
      "Take a screenshot showing the like",
    ],
    platform: "Instagram",
    category: "Like",
    country: "Global",
    reward: 0.2,
    estimatedMinutes: 1,
    link: "https://instagram.com/p/taskfarm-latest",
  },
]
