import * as React from "react"
import { useNavigate, useSearchParams } from "react-router-dom"
import { Lock, Eye, EyeOff, Loader2, Mail, KeyRound } from "lucide-react"

import { AuthLayout } from "@/components/layout/AuthLayout"
import { Button } from "@/components/ui/Button"
import { Input } from "@/components/ui/Input"
import { Label } from "@/components/ui/Label"
import { toast } from "@/lib/ToastManager"
import { authApi } from "@/lib/api/auth"
import { ApiError } from "@/lib/apiClient"

function resetErrorMessage(error: unknown): string {
  if (error instanceof ApiError) {
    switch (error.code) {
      case "OTP_INVALID":
        return "That reset code is incorrect. Please try again."
      case "OTP_EXPIRED":
        return "That reset code has expired. Please request a new one."
      default:
        return error.message
    }
  }
  return "Something went wrong. Please try again."
}

export function ResetPasswordPage() {
  const navigate = useNavigate()
  const [searchParams] = useSearchParams()
  const [email, setEmail] = React.useState(searchParams.get("email") ?? "")
  const [code, setCode] = React.useState("")
  const [password, setPassword] = React.useState("")
  const [confirmPassword, setConfirmPassword] = React.useState("")
  const [showPassword, setShowPassword] = React.useState(false)
  const [showConfirmPassword, setShowConfirmPassword] = React.useState(false)
  const [isLoading, setIsLoading] = React.useState(false)

  const passwordRegex = /^(?=.*[a-z])(?=.*[A-Z])(?=.*\d).{8,}$/

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault()

    if (!email) {
      toast.error("Please enter your email address")
      return
    }
    if (!code.trim()) {
      toast.error("Please enter the reset code sent to your email")
      return
    }
    if (!password) {
      toast.error("Please enter a new password")
      return
    }
    if (!passwordRegex.test(password)) {
      toast.error("Password must be at least 8 characters and contain at least one uppercase letter, one lowercase letter, and one number")
      return
    }
    if (password !== confirmPassword) {
      toast.error("Passwords do not match")
      return
    }

    setIsLoading(true)

    authApi
      .resetPassword({ email, code: code.trim(), password, password_confirmation: confirmPassword })
      .then(() => {
        toast.success("Password reset successfully! Please log in with your new password.")
        navigate("/login")
      })
      .catch((error: unknown) => {
        toast.error(resetErrorMessage(error))
      })
      .finally(() => {
        setIsLoading(false)
      })
  }

  return (
    <AuthLayout
      title="Reset your password"
      description="Choose a strong, secure new password for your account"
    >
      <form className="flex flex-col gap-5" onSubmit={handleSubmit}>
        {/* Email */}
        <div className="flex flex-col gap-2">
          <Label htmlFor="email" className="text-xs font-bold uppercase tracking-wider text-muted-foreground">
            Email address
          </Label>
          <div className="relative">
            <div className="absolute left-3.5 top-1/2 -translate-y-1/2 text-muted-foreground/80 pointer-events-none">
              <Mail className="size-4" />
            </div>
            <Input
              id="email"
              type="email"
              placeholder="you@example.com"
              required
              disabled={isLoading}
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              className="pl-10 pr-4 h-11 rounded-xl bg-background/40 dark:bg-black/20 border-border/80 focus-visible:border-primary focus-visible:ring-primary/10 transition-all placeholder:text-muted-foreground/60"
            />
          </div>
        </div>

        {/* Reset Code */}
        <div className="flex flex-col gap-2">
          <Label htmlFor="code" className="text-xs font-bold uppercase tracking-wider text-muted-foreground">
            Reset code
          </Label>
          <div className="relative">
            <div className="absolute left-3.5 top-1/2 -translate-y-1/2 text-muted-foreground/80 pointer-events-none">
              <KeyRound className="size-4" />
            </div>
            <Input
              id="code"
              inputMode="numeric"
              placeholder="6-digit code"
              required
              disabled={isLoading}
              value={code}
              onChange={(e) => setCode(e.target.value)}
              className="pl-10 pr-4 h-11 rounded-xl bg-background/40 dark:bg-black/20 border-border/80 focus-visible:border-primary focus-visible:ring-primary/10 transition-all placeholder:text-muted-foreground/60"
            />
          </div>
        </div>

        {/* New Password */}
        <div className="flex flex-col gap-2">
          <Label htmlFor="password" className="text-xs font-bold uppercase tracking-wider text-muted-foreground">
            New password
          </Label>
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

        {/* Confirm Password */}
        <div className="flex flex-col gap-2">
          <Label htmlFor="confirm-password" className="text-xs font-bold uppercase tracking-wider text-muted-foreground">
            Confirm new password
          </Label>
          <div className="relative">
            <div className="absolute left-3.5 top-1/2 -translate-y-1/2 text-muted-foreground/80 pointer-events-none">
              <Lock className="size-4" />
            </div>
            <Input
              id="confirm-password"
              type={showConfirmPassword ? "text" : "password"}
              placeholder="••••••••"
              required
              disabled={isLoading}
              value={confirmPassword}
              onChange={(e) => setConfirmPassword(e.target.value)}
              className="pl-10 pr-10 h-11 rounded-xl bg-background/40 dark:bg-black/20 border-border/80 focus-visible:border-primary focus-visible:ring-primary/10 transition-all placeholder:text-muted-foreground/60"
            />
            <button
              type="button"
              disabled={isLoading}
              onClick={() => setShowConfirmPassword(!showConfirmPassword)}
              className="absolute right-3 top-1/2 -translate-y-1/2 text-muted-foreground/70 hover:text-foreground transition-colors cursor-pointer"
            >
              {showConfirmPassword ? <EyeOff className="size-4" /> : <Eye className="size-4" />}
            </button>
          </div>
        </div>

        <Button
          type="submit"
          disabled={isLoading}
          className="mt-1 h-11 rounded-xl font-bold bg-primary text-primary-foreground hover:bg-primary/95 shadow-md shadow-primary/10 transition-all hover:scale-[1.01] flex items-center justify-center gap-2"
        >
          {isLoading ? (
            <>
              <Loader2 className="size-4 animate-spin" />
              Resetting password...
            </>
          ) : (
            "Reset password"
          )}
        </Button>
      </form>
    </AuthLayout>
  )
}
