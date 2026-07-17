import { Card } from "@/components/ui/Card"
import { NOTIFICATIONS, NOTIFICATION_ICONS } from "@/data/Notifications"
import { cn } from "@/lib/utils"

export function NotificationsPage() {
  return (
    <div className="mx-auto flex max-w-2xl flex-col gap-6 p-6">
      <div>
        <h1 className="text-2xl font-semibold">Notifications</h1>
        <p className="mt-1 text-sm text-muted-foreground">
          New tasks, withdrawal updates, rewards, and announcements.
        </p>
      </div>

      <Card className="rounded-2xl p-0">
        <div className="flex flex-col divide-y divide-border">
          {NOTIFICATIONS.map((notification) => {
            const Icon = NOTIFICATION_ICONS[notification.type]
            return (
              <div
                key={notification.id}
                className={cn(
                  "flex gap-3 p-4",
                  !notification.read && "bg-primary/5"
                )}
              >
                <div className="flex size-9 shrink-0 items-center justify-center rounded-full bg-primary/10 text-primary">
                  <Icon className="size-4" />
                </div>
                <div className="min-w-0 flex-1">
                  <div className="flex items-center justify-between gap-2">
                    <p className="text-sm font-medium">{notification.title}</p>
                    {!notification.read ? (
                      <span className="size-2 shrink-0 rounded-full bg-primary" />
                    ) : null}
                  </div>
                  <p className="mt-0.5 text-sm text-muted-foreground">
                    {notification.description}
                  </p>
                  <p className="mt-1 text-xs text-muted-foreground">{notification.date}</p>
                </div>
              </div>
            )
          })}
        </div>
      </Card>
    </div>
  )
}
