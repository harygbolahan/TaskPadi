import * as React from "react"

import { Button } from "@/components/ui/Button"
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/Dialog"
import { useAuth } from "@/context/AuthContext"
import { popupBroadcastsApi, type PopupBroadcast } from "@/lib/api/popupBroadcasts"

const DISMISSED_STORAGE_KEY = "tf_dismissed_popup_broadcasts"

/**
 * Server-side dismissal (recorded via `popupBroadcastsApi.dismiss`) is the
 * source of truth — the user may open the app on multiple devices. This
 * localStorage cache is only a fast local dedupe so a popup already
 * dismissed on this device doesn't flash on screen again while the
 * dismiss GET/POST round-trip settles.
 */
function readDismissedCache(): Set<string> {
  try {
    const raw = localStorage.getItem(DISMISSED_STORAGE_KEY)
    return new Set(raw ? (JSON.parse(raw) as string[]) : [])
  } catch {
    return new Set()
  }
}

function cacheDismissedLocally(uuid: string): void {
  try {
    const next = readDismissedCache()
    next.add(uuid)
    localStorage.setItem(DISMISSED_STORAGE_KEY, JSON.stringify([...next]))
  } catch {
    // Private-mode / quota errors just mean no fast local cache — the
    // server-recorded dismissal still excludes it from the next GET.
  }
}

/**
 * A genuine pop-up modal shown app-wide — distinct from the notification
 * inbox (`/notifications`). Mounted once in the authenticated app shell.
 * Checks `GET /me/popup-broadcasts` on mount and, if any are active and
 * undismissed, shows the first as a blocking overlay.
 */
export function PopupBanner() {
  const { user } = useAuth()
  const [popup, setPopup] = React.useState<PopupBroadcast | null>(null)
  const [open, setOpen] = React.useState(false)
  const [dismissing, setDismissing] = React.useState(false)

  // Mirrors `popup` so the poll below can skip re-checking while one is
  // already on screen without re-subscribing every time it changes.
  const showingRef = React.useRef(false)
  showingRef.current = popup !== null && open

  React.useEffect(() => {
    if (!user) return

    let cancelled = false

    const check = () => {
      if (showingRef.current) return

      popupBroadcastsApi
        .getActive()
        .then((popups) => {
          if (cancelled || showingRef.current) return
          const dismissedLocally = readDismissedCache()
          const next = popups.find((p) => !dismissedLocally.has(p.uuid))
          if (next) {
            setPopup(next)
            setOpen(true)
          }
        })
        .catch(() => {
          // A popup that fails to load just doesn't show — never blocks the app.
        })
    }

    // A worker who already has the app open when an admin publishes a popup
    // would otherwise never see it until a full reload — re-check when the
    // tab regains focus and on a slow interval.
    const onVisible = () => {
      if (document.visibilityState === "visible") check()
    }

    check()
    document.addEventListener("visibilitychange", onVisible)
    window.addEventListener("focus", check)
    const interval = window.setInterval(check, 60_000)

    return () => {
      cancelled = true
      document.removeEventListener("visibilitychange", onVisible)
      window.removeEventListener("focus", check)
      window.clearInterval(interval)
    }
  }, [user])

  const handleDismiss = React.useCallback(() => {
    if (!popup) return

    cacheDismissedLocally(popup.uuid)
    setOpen(false)
    setDismissing(true)
    popupBroadcastsApi
      .dismiss(popup.uuid)
      .catch(() => {
        // Best-effort — the localStorage cache already prevents a re-flash
        // on this device; a failed call just means another device may see
        // it once more, which is an acceptable degradation.
      })
      .finally(() => setDismissing(false))
  }, [popup])

  if (!popup) return null

  return (
    <Dialog
      open={open}
      modal={popup.dismissible ? true : "trap-focus"}
      onOpenChange={(nextOpen) => {
        if (nextOpen) return
        // Non-dismissible popups have no close affordance at all: ignore
        // escape/outside-press close attempts so it can only go away via
        // the "Got it" button below. `modal="trap-focus"` still leaves
        // pointer interaction with the rest of the app enabled underneath.
        if (!popup.dismissible) return
        handleDismiss()
      }}
    >
      <DialogContent showClose={popup.dismissible} className="max-w-md">
        <DialogHeader>
          <DialogTitle>{popup.title}</DialogTitle>
        </DialogHeader>
        <DialogDescription className="text-sm whitespace-pre-wrap text-foreground/90">
          {popup.body}
        </DialogDescription>
        {(popup.action_url || popup.dismissible) && (
          <DialogFooter>
            {popup.action_url && (
              <Button
                render={<a href={popup.action_url} target="_blank" rel="noopener noreferrer" />}
                nativeButton={false}
              >
                {popup.action_label || "Open link"}
              </Button>
            )}
            {popup.dismissible && (
              <Button
                variant={popup.action_url ? "outline" : "default"}
                onClick={handleDismiss}
                disabled={dismissing}
              >
                {popup.action_url ? "Dismiss" : "Got it"}
              </Button>
            )}
          </DialogFooter>
        )}
      </DialogContent>
    </Dialog>
  )
}
