import type { LucideIcon } from "lucide-react"
import {
  Download,
  Heart,
  MessageCircle,
  Send,
  Share2,
  UserPlus,
  Vote,
  Globe,
  PlayCircle,
} from "lucide-react"

export type TaskCategory = {
  id: string
  label: string
  icon: LucideIcon
}

export const TASK_CATEGORIES: TaskCategory[] = [
  { id: "follow", label: "Follow an account", icon: UserPlus },
  { id: "like", label: "Like a post", icon: Heart },
  { id: "comment", label: "Comment on a post", icon: MessageCircle },
  { id: "share", label: "Share a post", icon: Share2 },
  { id: "telegram", label: "Join a Telegram channel", icon: Send },
  { id: "youtube", label: "Subscribe on YouTube", icon: PlayCircle },
  { id: "download", label: "Download an app", icon: Download },
  { id: "visit", label: "Visit a website", icon: Globe },
  { id: "vote", label: "Vote in a poll", icon: Vote },
]
