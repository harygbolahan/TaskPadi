/* eslint-disable react-refresh/only-export-components */
import * as React from "react"

import { getStoredToken, setStoredToken, setUnauthorizedHandler } from "@/lib/apiClient"
import { authApi } from "@/lib/api/auth"
import { disconnectEcho } from "@/lib/echoClient"
import type { AuthUser, WorkerProfile, WalletSummary, RegisterPayload, LoginPayload, MeResponse } from "@/lib/api/auth"

type AuthStatus = "loading" | "authenticated" | "guest"

interface AuthState {
  status: AuthStatus
  user: AuthUser | null
  profile: WorkerProfile | null
  wallet: WalletSummary | null
}

interface AuthContextValue extends AuthState {
  login: (payload: LoginPayload) => Promise<void>
  register: (payload: RegisterPayload) => Promise<void>
  logout: () => Promise<void>
  refreshUser: () => Promise<MeResponse>
}

const AuthContext = React.createContext<AuthContextValue | null>(null)

function getInitialState(): AuthState {
  return getStoredToken()
    ? { status: "loading", user: null, profile: null, wallet: null }
    : { status: "guest", user: null, profile: null, wallet: null }
}

export function AuthProvider({ children }: { children: React.ReactNode }) {
  const [state, setState] = React.useState<AuthState>(getInitialState)

  const clearSession = React.useCallback(() => {
    setStoredToken(null)
    disconnectEcho()
    setState({ status: "guest", user: null, profile: null, wallet: null })
  }, [])

  React.useEffect(() => {
    setUnauthorizedHandler(clearSession)
    return () => setUnauthorizedHandler(null)
  }, [clearSession])

  React.useEffect(() => {
    if (!getStoredToken()) {
      return
    }

    authApi
      .me()
      .then((me) => {
        setState({ status: "authenticated", user: me.user, profile: me.profile, wallet: me.wallet })
      })
      .catch(() => {
        clearSession()
      })
  }, [clearSession])

  const login = React.useCallback(async (payload: LoginPayload) => {
    const session = await authApi.login(payload)
    setStoredToken(session.token)
    setState({ status: "authenticated", user: session.user, profile: session.profile, wallet: null })
  }, [])

  const register = React.useCallback(async (payload: RegisterPayload) => {
    const session = await authApi.register(payload)
    setStoredToken(session.token)
    setState({ status: "authenticated", user: session.user, profile: session.profile, wallet: null })
  }, [])

  const logout = React.useCallback(async () => {
    try {
      await authApi.logout()
    } catch {
      // Best-effort revoke; the local session is cleared regardless.
    } finally {
      clearSession()
    }
  }, [clearSession])

  const refreshUser = React.useCallback(async () => {
    const me = await authApi.me()
    setState((current) => ({ ...current, user: me.user, profile: me.profile, wallet: me.wallet }))
    return me
  }, [])

  const value = React.useMemo<AuthContextValue>(
    () => ({ ...state, login, register, logout, refreshUser }),
    [state, login, register, logout, refreshUser],
  )

  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>
}

export function useAuth(): AuthContextValue {
  const ctx = React.useContext(AuthContext)
  if (!ctx) {
    throw new Error("useAuth must be used within an AuthProvider")
  }
  return ctx
}
