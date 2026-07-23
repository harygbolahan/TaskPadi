import { Navigate, Outlet } from "react-router-dom"

import { useAuth } from "@/context/AuthContext"

export function RequireGuest() {
  const { status } = useAuth()

  if (status === "authenticated") {
    return <Navigate to="/dashboard" replace />
  }

  return <Outlet />
}
