import * as React from "react"
import { Loader2 } from "lucide-react"

import { Switch } from "@/components/ui/Switch"
import {
  notificationsApi,
  type NotificationPreferenceCategory,
  type NotificationChannel,
} from "@/lib/api/notifications"
import { ApiError } from "@/lib/apiClient"
import { toast } from "@/lib/ToastManager"

const CATEGORY_LABELS: Record<string, string> = {
  TASKS: "Task alerts",
  EARNINGS: "Rewards & earnings",
  WITHDRAWALS: "Withdrawal updates",
  ACHIEVEMENTS: "Achievements",
  MARKETING: "Promotions",
  SECURITY: "Security",
}

const CHANNEL_LABELS: Record<NotificationChannel, string> = {
  PUSH: "Push",
  EMAIL: "Email",
  IN_APP: "In-app",
}

function errorMessage(err: unknown): string {
  if (err instanceof ApiError) return err.message
  return "Something went wrong. Please try again."
}

export function NotificationPreferencesGrid() {
  const [preferences, setPreferences] = React.useState<NotificationPreferenceCategory[]>([])
  const [loading, setLoading] = React.useState(true)

  React.useEffect(() => {
    let cancelled = false
    notificationsApi
      .getPreferences()
      .then((prefs) => {
        if (!cancelled) setPreferences(prefs)
      })
      .catch((err: unknown) => {
        if (!cancelled) toast.error(errorMessage(err))
      })
      .finally(() => {
        if (!cancelled) setLoading(false)
      })
    return () => {
      cancelled = true
    }
  }, [])

  const togglePreference = async (category: NotificationPreferenceCategory, channel: NotificationChannel, enabled: boolean) => {
    setPreferences((prev) =>
      prev.map((p) =>
        p.category === category.category
          ? { ...p, channels: p.channels.map((c) => (c.channel === channel ? { ...c, enabled } : c)) }
          : p
      )
    )
    try {
      await notificationsApi.updatePreference(category.category, channel, enabled)
    } catch (err) {
      toast.error(errorMessage(err))
      setPreferences((prev) =>
        prev.map((p) =>
          p.category === category.category
            ? { ...p, channels: p.channels.map((c) => (c.channel === channel ? { ...c, enabled: !enabled } : c)) }
            : p
        )
      )
    }
  }

  if (loading) {
    return (
      <div className="flex justify-center py-6">
        <Loader2 className="size-5 animate-spin text-primary" />
      </div>
    )
  }

  return (
    <div className="space-y-4">
      {preferences.map((pref) => (
        <div key={pref.category} className="space-y-2">
          <div className="flex items-center justify-between">
            <span className="text-xs font-bold text-foreground">
              {CATEGORY_LABELS[pref.category] ?? pref.category}
            </span>
            {pref.locked && (
              <span className="text-[9px] font-bold text-muted-foreground uppercase">Always on</span>
            )}
          </div>
          <div className="flex flex-col gap-1.5">
            {pref.channels.map((c) => (
              <div key={c.channel} className="flex items-center justify-between gap-2">
                <span className="text-[10px] font-semibold text-muted-foreground">
                  {CHANNEL_LABELS[c.channel]}
                </span>
                <Switch
                  size="sm"
                  checked={c.enabled}
                  disabled={pref.locked}
                  onCheckedChange={(checked) => void togglePreference(pref, c.channel, checked)}
                />
              </div>
            ))}
          </div>
        </div>
      ))}
    </div>
  )
}
