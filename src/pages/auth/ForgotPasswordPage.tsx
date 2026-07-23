import * as React from "react"
import { Link, useNavigate } from "react-router-dom"
import { Mail, Loader2 } from "lucide-react"

import { AuthLayout } from "@/components/layout/AuthLayout"
import { Button } from "@/components/ui/Button"
import { Input } from "@/components/ui/Input"
import { Label } from "@/components/ui/Label"
import { toast } from "@/lib/ToastManager"
import { authApi } from "@/lib/api/auth"

export function ForgotPasswordPage() {
  const navigate = useNavigate()
  const [email, setEmail] = React.useState("")
  const [isLoading, setIsLoading] = React.useState(false)

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    if (!email) {
      toast.error("Please enter your email address")
      return
    }

    setIsLoading(true)

    authApi
      .forgotPassword(email)
      .then(() => {
        toast.success("If the account exists, a reset code has been sent to your inbox.")
        navigate(`/reset-password?email=${encodeURIComponent(email)}`)
      })
      .catch(() => {
        toast.error("Something went wrong. Please try again.")
      })
      .finally(() => {
        setIsLoading(false)
      })
  }

  return (
    <AuthLayout
      title="Forgot password?"
      description="Enter your email and we'll send you a password reset link"
      footer={
        <>
          Remembered it?{" "}
          <Link
            to="/login"
            className={`font-bold text-primary hover:text-emerald-500 transition-colors ${
              isLoading ? "pointer-events-none opacity-50" : ""
            }`}
          >
            Back to log in
          </Link>
        </>
      }
    >
      <form className="flex flex-col gap-5" onSubmit={handleSubmit}>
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

        <Button
          type="submit"
          disabled={isLoading}
          className="h-11 rounded-xl font-bold bg-primary text-primary-foreground hover:bg-primary/95 shadow-md shadow-primary/10 transition-all hover:scale-[1.01] flex items-center justify-center gap-2"
        >
          {isLoading ? (
            <>
              <Loader2 className="size-4 animate-spin" />
              Sending reset link...
            </>
          ) : (
            "Send reset link"
          )}
        </Button>
      </form>
    </AuthLayout>
  )
}
