/* eslint-disable react-refresh/only-export-components */
import * as React from "react"

import { ApiError, getStoredToken, setStoredToken, setUnauthorizedHandler } from "@/lib/apiClient"
import { authApi } from "@/lib/api/auth"
import { disconnectEcho } from "@/lib/echoClient"
import type { AuthUser, WorkerProfile, WalletSummary, RegisterPayload, LoginPayload, MeResponse } from "@/lib/api/auth"

// "error" = a token is stored but the session check failed for a transient reason
// (network, 5xx); the token is kept so the user can retry instead of being logged out.
type AuthStatus = "loading" | "authenticated" | "guest" | "error"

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
  retrySession: () => void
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

  const loadSession = React.useCallback(() => {
    if (!getStoredToken()) {
      return
    }

    authApi
      .me()
      .then((me) => {
        setState({ status: "authenticated", user: me.user, profile: me.profile, wallet: me.wallet })
      })
      .catch((error: unknown) => {
        // Only a rejected token ends the session. A 401 has already been handled by the
        // unauthorized handler; 403 means the token can't act as a worker. Anything else
        // (offline, 5xx, timeouts) must not log the user out.
        if (error instanceof ApiError && (error.status === 401 || error.status === 403)) {
          clearSession()
          return
        }
        setState((current) => ({ ...current, status: "error" }))
      })
  }, [clearSession])

  React.useEffect(() => {
    loadSession()
  }, [loadSession])

  const retrySession = React.useCallback(() => {
    setState((current) => ({ ...current, status: "loading" }))
    loadSession()
  }, [loadSession])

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
    () => ({ ...state, login, register, logout, refreshUser, retrySession }),
    [state, login, register, logout, refreshUser, retrySession],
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
