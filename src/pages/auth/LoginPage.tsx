import * as React from "react"
import { Link, useNavigate, useSearchParams } from "react-router-dom"
import { Mail, Lock, Eye, EyeOff, Loader2, ShieldCheck } from "lucide-react"

import { AuthLayout } from "@/components/layout/AuthLayout"
import { Button } from "@/components/ui/Button"
import { Input } from "@/components/ui/Input"
import { Label } from "@/components/ui/Label"
import { toast } from "@/lib/ToastManager"
import { useAuth } from "@/context/AuthContext"
import { ApiError } from "@/lib/apiClient"

function loginErrorMessage(error: unknown): string {
  if (error instanceof ApiError) {
    switch (error.code) {
      case "INVALID_CREDENTIALS":
        return "Incorrect email/username or password"
      case "ACCOUNT_SUSPENDED":
        return "This account is suspended. Contact support for help."
      case "ACCOUNT_BANNED":
        return "This account has been banned."
      case "ACCOUNT_LOCKED":
        return "Too many attempts. Please try again later."
      case "OTP_INVALID":
        return "Enter the 6-digit code from your authenticator app"
      default:
        return error.message
    }
  }
  return "Something went wrong. Please try again."
}

export function LoginPage() {
  const navigate = useNavigate()
  const [searchParams] = useSearchParams()
  const { login } = useAuth()
  const [email, setEmail] = React.useState("")
  const [password, setPassword] = React.useState("")
  const [totpCode, setTotpCode] = React.useState("")
  const [requires2FA, setRequires2FA] = React.useState(false)
  const [showPassword, setShowPassword] = React.useState(false)
  const [isLoading, setIsLoading] = React.useState(false)

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    if (!email || !password) {
      toast.error("Please enter both email and password")
      return
    }
    if (requires2FA && !totpCode) {
      toast.error("Enter your 6-digit authentication code")
      return
    }

    setIsLoading(true)

    login({ login: email, password, ...(requires2FA ? { totp_code: totpCode } : {}) })
      .then(() => {
        toast.success("Welcome back! Logged in successfully.")
        const redirect = searchParams.get("redirect")
        navigate(redirect || "/dashboard")
      })
      .catch((error: unknown) => {
        if (error instanceof ApiError && error.code === "OTP_INVALID") {
          setRequires2FA(true)
        }
        toast.error(loginErrorMessage(error))
      })
      .finally(() => {
        setIsLoading(false)
      })
  }

  return (
    <AuthLayout
      title="Welcome back"
      description="Log in to continue earning with Task Farm"
      footer={
        <>
          Don't have an account?{" "}
          <Link
            to="/register"
            className={`font-bold text-primary hover:text-emerald-500 transition-colors ${
              isLoading ? "pointer-events-none opacity-50" : ""
            }`}
          >
            Sign up
          </Link>
        </>
      }
    >
      <form className="flex flex-col gap-5" onSubmit={handleSubmit}>
        {/* Email Field */}
        <div className="flex flex-col gap-2">
          <Label htmlFor="email" className="text-xs font-bold uppercase tracking-wider text-muted-foreground">
            Email or username
          </Label>
          <div className="relative">
            <div className="absolute left-3.5 top-1/2 -translate-y-1/2 text-muted-foreground/80 pointer-events-none">
              <Mail className="size-4" />
            </div>
            <Input
              id="email"
              type="text"
              placeholder="name@example.com"
              required
              disabled={isLoading}
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              className="pl-10 pr-4 h-11 rounded-xl bg-background/40 dark:bg-black/20 border-border/80 focus-visible:border-primary focus-visible:ring-primary/10 transition-all placeholder:text-muted-foreground/60"
            />
          </div>
        </div>

        {/* Password Field */}
        <div className="flex flex-col gap-2">
          <div className="flex items-center justify-between">
            <Label htmlFor="password" className="text-xs font-bold uppercase tracking-wider text-muted-foreground">
              Password
            </Label>
            <Link
              to="/forgot-password"
              className={`text-xs font-semibold text-primary hover:text-emerald-500 transition-colors ${
                isLoading ? "pointer-events-none opacity-50" : ""
              }`}
            >
              Forgot password?
            </Link>
          </div>
          <div className="relative">
            <div className="absolute left-3.5 top-1/2 -translate-y-1/2 text-muted-foreground/80 pointer-events-none">
              <Lock className="size-4" />
            </div>
            <Input
              id="password"
              type={showPassword ? "text" : "password"}
              placeholder="••••••••"
              required
              disabled={isLoading}
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              className="pl-10 pr-10 h-11 rounded-xl bg-background/40 dark:bg-black/20 border-border/80 focus-visible:border-primary focus-visible:ring-primary/10 transition-all placeholder:text-muted-foreground/60"
            />
            <button
              type="button"
              disabled={isLoading}
              onClick={() => setShowPassword(!showPassword)}
              className="absolute right-3 top-1/2 -translate-y-1/2 text-muted-foreground/70 hover:text-foreground transition-colors cursor-pointer"
            >
              {showPassword ? <EyeOff className="size-4" /> : <Eye className="size-4" />}
            </button>
          </div>
        </div>

        {/* 2FA Code Field — only shown once the backend reports the account requires it */}
        {requires2FA && (
          <div className="flex flex-col gap-2">
            <Label htmlFor="totpCode" className="text-xs font-bold uppercase tracking-wider text-muted-foreground">
              Authentication code
            </Label>
            <div className="relative">
              <div className="absolute left-3.5 top-1/2 -translate-y-1/2 text-muted-foreground/80 pointer-events-none">
                <ShieldCheck className="size-4" />
              </div>
              <Input
                id="totpCode"
                type="text"
                inputMode="numeric"
                autoComplete="one-time-code"
                placeholder="6-digit code"
                maxLength={10}
                required
                autoFocus
                disabled={isLoading}
                value={totpCode}
                onChange={(e) => setTotpCode(e.target.value)}
                className="pl-10 pr-4 h-11 rounded-xl bg-background/40 dark:bg-black/20 border-border/80 focus-visible:border-primary focus-visible:ring-primary/10 transition-all placeholder:text-muted-foreground/60"
              />
            </div>
            <p className="text-xs text-muted-foreground">
              Enter the 6-digit code from your authenticator app.
            </p>
          </div>
        )}

        <Button
          type="submit"
          disabled={isLoading}
          className="mt-2 h-11 rounded-xl font-bold bg-primary text-primary-foreground hover:bg-primary/95 shadow-md shadow-primary/10 transition-all hover:scale-[1.01] flex items-center justify-center gap-2"
        >
          {isLoading ? (
            <>
              <Loader2 className="size-4 animate-spin" />
              Logging in...
            </>
          ) : requires2FA ? (
            "Verify & Log in"
          ) : (
            "Log in"
          )}
        </Button>
      </form>
    </AuthLayout>
  )
}
