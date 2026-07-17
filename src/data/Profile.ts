export const PROFILE_INFO = {
  fullName: "Jamie Doe",
  email: "jamie.doe@example.com",
  phone: "+1 555 123 4567",
  country: "United States",
}

export type SocialAccount = {
  id: string
  platform: string
  handle: string
  connected: boolean
}

export const SOCIAL_ACCOUNTS: SocialAccount[] = [
  { id: "instagram", platform: "Instagram", handle: "@jamie.doe", connected: true },
  { id: "twitter", platform: "Twitter / X", handle: "@jamiedoe", connected: true },
  { id: "youtube", platform: "YouTube", handle: "", connected: false },
  { id: "telegram", platform: "Telegram", handle: "", connected: false },
]

export const VERIFICATION_STATUS = {
  email: true,
  phone: true,
  identity: false,
}

export const NOTIFICATION_PREFERENCES = [
  { id: "new-tasks", label: "New task alerts", description: "Get notified when new tasks match your interests", enabled: true },
  { id: "withdrawals", label: "Withdrawal updates", description: "Status updates on your withdrawal requests", enabled: true },
  { id: "rewards", label: "Reward notifications", description: "Bonuses, streaks, and milestone rewards", enabled: true },
  { id: "promotions", label: "Promotions", description: "Special offers and double-reward events", enabled: false },
  { id: "announcements", label: "Announcements", description: "Product updates and scheduled maintenance", enabled: true },
]
