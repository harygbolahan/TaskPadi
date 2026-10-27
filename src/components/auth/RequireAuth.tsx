import { Loader2 } from "lucide-react"
import { Navigate, Outlet, useLocation } from "react-router-dom"

import { Button } from "@/components/ui/Button"
import { useAuth } from "@/context/AuthContext"

export function RequireAuth() {
  const { status, user, retrySession } = useAuth()
  const location = useLocation()

  if (status === "loading") {
    return (
      <div className="flex min-h-screen items-center justify-center">
        <Loader2 className="size-6 animate-spin text-muted-foreground" />
      </div>
    )
  }

  if (status === "error") {
    return (
      <div className="flex min-h-screen flex-col items-center justify-center gap-4 px-6 text-center">
        <p className="text-sm text-muted-foreground">
          We couldn't reach TaskPadi. Check your connection and try again.
        </p>
        <Button onClick={retrySession}>Try again</Button>
      </div>
    )
  }

  if (status === "guest") {
    const redirect = encodeURIComponent(`${location.pathname}${location.search}`)
    return <Navigate to={`/login?redirect=${redirect}`} replace />
  }

  if (user && !user.email_verified && location.pathname !== "/verify-email") {
    return <Navigate to="/verify-email" replace />
  }

  return <Outlet />
}
