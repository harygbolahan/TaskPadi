import * as React from "react"
import { useNavigate } from "react-router-dom"
import { Loader2 } from "lucide-react"

import { AuthLayout } from "@/components/layout/AuthLayout"
import { Button } from "@/components/ui/Button"
import { Input } from "@/components/ui/Input"
import { toast } from "@/lib/ToastManager"
import { authApi } from "@/lib/api/auth"
import { ApiError } from "@/lib/apiClient"
import { useAuth } from "@/context/AuthContext"

function verifyErrorMessage(error: unknown): string {
  if (error instanceof ApiError) {
    switch (error.code) {
      case "OTP_INVALID":
        return "That code is incorrect. Please try again."
      case "OTP_EXPIRED":
        return "That code has expired. Please request a new one."
      default:
        return error.message
    }
  }
  return "Something went wrong. Please try again."
}

export function VerifyEmailPage() {
  const navigate = useNavigate()
  const { logout, refreshUser } = useAuth()
  const [code, setCode] = React.useState(["", "", "", "", "", ""])
  const [isLoading, setIsLoading] = React.useState(false)
  const [isResending, setIsResending] = React.useState(false)
  const [isLoggingOut, setIsLoggingOut] = React.useState(false)
  const inputRefs = React.useRef<(HTMLInputElement | null)[]>([])

  function handleChange(index: number, value: string) {
    const digit = value.replace(/\D/g, "").slice(-1)
    setCode((current) => current.map((c, i) => (i === index ? digit : c)))
    if (digit && index < code.length - 1) {
      inputRefs.current[index + 1]?.focus()
    }
  }

  // Handle backspace navigation between fields
  function handleKeyDown(index: number, e: React.KeyboardEvent<HTMLInputElement>) {
    if (e.key === "Backspace" && !code[index] && index > 0) {
      inputRefs.current[index - 1]?.focus()
    }
  }

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault()

    const fullCode = code.join("")
    if (fullCode.length < 6) {
      toast.error("Please enter the complete 6-digit verification code")
      return
    }

    setIsLoading(true)

    authApi
      .verifyEmail(fullCode)
      .then(() => refreshUser())
      .then(() => {
        toast.success("Email verified successfully! Welcome to Task Farm.")
        navigate("/dashboard")
      })
      .catch((error: unknown) => {
        toast.error(verifyErrorMessage(error))
      })
      .finally(() => {
        setIsLoading(false)
      })
  }

  function handleLogout() {
    if (isLoggingOut) return

    setIsLoggingOut(true)
    logout()
      .then(() => navigate("/login"))
      .finally(() => setIsLoggingOut(false))
  }

  function handleResend() {
    if (isLoading || isResending) return

    setIsResending(true)
    authApi
      .resendVerification()
      .then((result) => {
        if (result.already_verified) {
          toast.success("Your email is already verified.")
          navigate("/dashboard")
          return
        }
        toast.success("A new verification code has been sent to your inbox.")
      })
      .catch((error: unknown) => {
        toast.error(verifyErrorMessage(error))
      })
      .finally(() => {
        setIsResending(false)
      })
  }

  return (
    <AuthLayout
      title="Verify your email"
      description="We sent a 6-digit verification code to your inbox"
      footer={
        <>
          Didn't get a code?{" "}
          <button
            type="button"
            disabled={isLoading || isResending}
            onClick={handleResend}
            className="font-bold text-primary hover:text-emerald-500 transition-colors cursor-pointer disabled:opacity-50 disabled:pointer-events-none"
          >
            Resend code
          </button>
          <br />
          <button
            type="button"
            disabled={isLoading || isLoggingOut}
            onClick={handleLogout}
            className="mt-1.5 font-bold text-muted-foreground hover:text-foreground transition-colors cursor-pointer disabled:opacity-50 disabled:pointer-events-none"
          >
            Log out
          </button>
        </>
      }
    >
      <form className="flex flex-col gap-6" onSubmit={handleSubmit}>
        <div className="flex justify-between gap-2.5">
          {code.map((digit, index) => (
            <Input
              key={index}
              ref={(el) => {
                inputRefs.current[index] = el
              }}
              value={digit}
              disabled={isLoading}
              onChange={(e) => handleChange(index, e.target.value)}
              onKeyDown={(e) => handleKeyDown(index, e)}
              inputMode="numeric"
              maxLength={1}
              className="h-12 w-11 text-center text-lg font-bold rounded-xl bg-background/40 dark:bg-black/20 border-border/80 focus-visible:border-primary focus-visible:ring-primary/10 transition-all disabled:opacity-50"
            />
          ))}
        </div>

        <Button
          type="submit"
          disabled={isLoading}
          className="h-11 rounded-xl font-bold bg-primary text-primary-foreground hover:bg-primary/95 shadow-md shadow-primary/10 transition-all hover:scale-[1.01] flex items-center justify-center gap-2"
        >
          {isLoading ? (
            <>
              <Loader2 className="size-4 animate-spin" />
              Verifying email...
            </>
          ) : (
            "Verify email"
          )}
        </Button>
      </form>
    </AuthLayout>
  )
}
