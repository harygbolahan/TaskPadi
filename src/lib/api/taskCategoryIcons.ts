import { Users, Heart, Download, Clipboard, Share2, MessageSquare, Tv, Zap, type LucideIcon } from "lucide-react"

export const TASK_CATEGORY_ICON_MAP: Record<string, LucideIcon> = {
  users: Users,
  heart: Heart,
  download: Download,
  clipboard: Clipboard,
  share2: Share2,
  "message-square": MessageSquare,
  tv: Tv,
  zap: Zap,
}

export function getTaskCategoryIcon(icon: string | null): LucideIcon {
  return (icon && TASK_CATEGORY_ICON_MAP[icon]) || Zap
}
