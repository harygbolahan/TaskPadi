import { Globe, Send, Music2, ClipboardList, BarChart3, Download, type LucideIcon } from "lucide-react"
import { InstagramIcon, YoutubeIcon } from "@/lib/platformIcons"

export type TaskTypeMeta = { label: string; icon: LucideIcon | typeof InstagramIcon; tagStyle: string }

export const TASK_TYPE_META: Record<string, TaskTypeMeta> = {
  INSTAGRAM_FOLLOW: { label: "Instagram", icon: InstagramIcon, tagStyle: "bg-pink-500/10 text-pink-600 dark:text-pink-400 border-pink-500/20" },
  INSTAGRAM_LIKE: { label: "Instagram", icon: InstagramIcon, tagStyle: "bg-pink-500/10 text-pink-600 dark:text-pink-400 border-pink-500/20" },
  TIKTOK_FOLLOW: { label: "TikTok", icon: Music2, tagStyle: "bg-neutral-800/10 text-neutral-800 dark:text-neutral-200 dark:bg-white/10 border-neutral-500/20" },
  TELEGRAM_JOIN: { label: "Telegram", icon: Send, tagStyle: "bg-sky-500/10 text-sky-600 dark:text-sky-400 border-sky-500/20" },
  YOUTUBE_SUBSCRIBE: { label: "YouTube", icon: YoutubeIcon, tagStyle: "bg-red-500/10 text-red-600 dark:text-red-400 border-red-500/20" },
  WEBSITE_VISIT: { label: "Website", icon: Globe, tagStyle: "bg-teal-500/10 text-teal-600 dark:text-teal-400 border-teal-500/20" },
  APP_DOWNLOAD: { label: "App", icon: Download, tagStyle: "bg-indigo-500/10 text-indigo-600 dark:text-indigo-400 border-indigo-500/20" },
  POLL_VOTE: { label: "Poll", icon: BarChart3, tagStyle: "bg-amber-500/10 text-amber-600 dark:text-amber-400 border-amber-500/20" },
  SURVEY: { label: "Survey", icon: ClipboardList, tagStyle: "bg-purple-500/10 text-purple-600 dark:text-purple-400 border-purple-500/20" },
}

export const DEFAULT_TASK_TYPE_META: TaskTypeMeta = {
  label: "Task",
  icon: Globe,
  tagStyle: "bg-muted text-muted-foreground border-border",
}

export function getTaskTypeMeta(type: string): TaskTypeMeta {
  return TASK_TYPE_META[type] ?? DEFAULT_TASK_TYPE_META
}

/** Unique platform labels, in the same order tasks types are declared above — for filter dropdowns. */
export const PLATFORM_LABELS: string[] = Array.from(new Set(Object.values(TASK_TYPE_META).map((meta) => meta.label)))

/**
 * Middle step per action, keyed on the verb suffix of a task type (e.g.
 * "TIKTOK_LIKE" -> "LIKE"). Mirrors CampaignHQBackend's
 * IntegrationSyncService::defaultInstructions() so a task reads the same way
 * whether the fallback fired server-side (new pushes) or here (tasks synced
 * before that fix, or created without real instructions some other way).
 */
const ACTION_STEP: Record<string, string> = {
  FOLLOW: "Follow the account.",
  LIKE: "Like the post.",
  COMMENT: "Leave a comment as instructed.",
  SHARE: "Share the post.",
  VIEW: "View the content fully.",
  SUBSCRIBE: "Subscribe to the channel.",
  JOIN: "Join the group or channel.",
  VISIT: "Browse the page for a moment.",
  SIGNUP: "Complete the sign-up form.",
  DOWNLOAD: "Install the app on your device.",
  VOTE: "Cast your vote in the poll.",
  SURVEY: "Complete the survey fully.",
}

/** Actions with no real link/account to open — the first step reads generically instead of "Open the {platform} link". */
const LINKLESS_ACTIONS = new Set(["VISIT", "SIGNUP", "DOWNLOAD", "VOTE", "SURVEY"])

function titleCase(word: string): string {
  return word.charAt(0) + word.slice(1).toLowerCase()
}

interface TaskInstructionsInput {
  type: string
  title: string
  instructions: string
  category?: { name: string } | null
}

/** Generates 3 numbered steps for a task type when there's no better source for real instructions. */
export function getDefaultInstructions(task: Pick<TaskInstructionsInput, "type" | "category">): string {
  const platform = task.category?.name ?? titleCase(task.type.split("_")[0] ?? task.type)
  const actionKey = task.type.split("_").pop() ?? ""
  const middleStep = ACTION_STEP[actionKey] ?? "Complete the required action."

  const steps = [
    LINKLESS_ACTIONS.has(actionKey) ? "Open the link below." : `Open the ${platform} link below.`,
    middleStep,
    "Upload a screenshot as proof of completion.",
  ]

  return steps.map((step, index) => `${index + 1}. ${step}`).join("\n")
}

/**
 * The instructions to actually show a worker: the task's own `instructions`
 * when it's real content, or a generated default when it's blank or is just
 * the task type's display name echoed back (the historical CampaignHQ bug —
 * fixed at the source now, but already-synced tasks still carry it).
 */
export function getEffectiveInstructions(task: TaskInstructionsInput): string {
  const raw = task.instructions?.trim()
  if (raw && raw.toLowerCase() !== task.title?.trim().toLowerCase()) return raw

  return getDefaultInstructions(task)
}
