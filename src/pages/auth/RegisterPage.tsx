import * as React from "react"
import { Link, useNavigate } from "react-router-dom"
import { User, AtSign, Mail, Lock, Eye, EyeOff, Loader2, Phone, Gift } from "lucide-react"

import { AuthLayout } from "@/components/layout/AuthLayout"
import { Button } from "@/components/ui/Button"
import { Input } from "@/components/ui/Input"
import { Label } from "@/components/ui/Label"
import { toast } from "@/lib/ToastManager"
import { useAuth } from "@/context/AuthContext"
import { ApiError } from "@/lib/apiClient"

function registerErrorMessage(error: unknown): string {
  if (error instanceof ApiError) {
    switch (error.code) {
      case "EMAIL_TAKEN":
        return "An account with that email already exists"
      case "VALIDATION_FAILED": {
        const firstField = error.errors ? Object.values(error.errors)[0]?.[0] : undefined
        return firstField ?? error.message
      }
      default:
        return error.message
    }
  }
  return "Something went wrong. Please try again."
}

export function RegisterPage() {
  const navigate = useNavigate()
  const { register } = useAuth()
  const [firstName, setFirstName] = React.useState("")
  const [lastName, setLastName] = React.useState("")
  const [email, setEmail] = React.useState("")
  const [username, setUsername] = React.useState("")
  const [phone, setPhone] = React.useState("")
  const [password, setPassword] = React.useState("")
  const [confirmPassword, setConfirmPassword] = React.useState("")
  const [referralCode, setReferralCode] = React.useState("")
  const [showPassword, setShowPassword] = React.useState(false)
  const [isLoading, setIsLoading] = React.useState(false)

  // Password strength regex: min 8 chars, 1 uppercase, 1 lowercase, 1 number
  const passwordRegex = /^(?=.*[a-z])(?=.*[A-Z])(?=.*\d).{8,}$/
  // Lowercase letters, numbers, underscores only — mirrors the backend rule
  const usernameRegex = /^[a-z0-9_]{3,30}$/

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault()

    if (!firstName.trim()) {
      toast.error("Please enter your first name")
      return
    }
    if (!lastName.trim()) {
      toast.error("Please enter your last name")
      return
    }
    if (!email) {
      toast.error("Please enter your email address")
      return
    }
    if (!username.trim()) {
      toast.error("Please choose a username")
      return
    }
    if (!usernameRegex.test(username)) {
      toast.error("Username must be 3-30 characters and can only contain lowercase letters, numbers, and underscores")
      return
    }
    if (!phone.trim()) {
      toast.error("Please enter your phone number")
      return
    }
    if (!password) {
      toast.error("Please enter a password")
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

    register({
      first_name: firstName.trim(),
      last_name: lastName.trim(),
      email,
      username,
      password,
      password_confirmation: confirmPassword,
      phone: phone.trim(),
      referral_code: referralCode.trim() || undefined,
    })
      .then(() => {
        toast.success("Account created successfully! Let's verify your email.")
        navigate("/verify-email")
      })
      .catch((error: unknown) => {
        toast.error(registerErrorMessage(error))
      })
      .finally(() => {
        setIsLoading(false)
      })
  }

  return (
    <AuthLayout
      title="Create your account"
      description="Start earning in minutes — no experience needed"
      footer={
        <>
          Already have an account?{" "}
          <Link
            to="/login"
            className={`font-bold text-primary hover:text-emerald-500 transition-colors ${
              isLoading ? "pointer-events-none opacity-50" : ""
            }`}
          >
            Log in
          </Link>
        </>
      }
    >
      <form className="flex flex-col gap-4" onSubmit={handleSubmit}>
        {/* Name */}
        <div className="grid grid-cols-2 gap-3">
          <div className="flex flex-col gap-1.5">
            <Label htmlFor="firstName" className="text-[10px] font-bold uppercase tracking-wider text-muted-foreground">
              First name
            </Label>
            <div className="relative">
              <div className="absolute left-3.5 top-1/2 -translate-y-1/2 text-muted-foreground/80 pointer-events-none">
                <User className="size-4" />
              </div>
              <Input
                id="firstName"
                placeholder="Jamie"
                required
                disabled={isLoading}
                value={firstName}
                onChange={(e) => setFirstName(e.target.value)}
                className="pl-10 pr-4 h-10 rounded-xl bg-background/40 dark:bg-black/20 border-border/80 focus-visible:border-primary focus-visible:ring-primary/10 transition-all placeholder:text-muted-foreground/60 text-sm"
              />
            </div>
          </div>

          <div className="flex flex-col gap-1.5">
            <Label htmlFor="lastName" className="text-[10px] font-bold uppercase tracking-wider text-muted-foreground">
              Last name
            </Label>
            <Input
              id="lastName"
              placeholder="Doe"
              required
              disabled={isLoading}
              value={lastName}
              onChange={(e) => setLastName(e.target.value)}
              className="px-4 h-10 rounded-xl bg-background/40 dark:bg-black/20 border-border/80 focus-visible:border-primary focus-visible:ring-primary/10 transition-all placeholder:text-muted-foreground/60 text-sm"
            />
          </div>
        </div>

        {/* Email */}
        <div className="flex flex-col gap-1.5">
          <Label htmlFor="email" className="text-[10px] font-bold uppercase tracking-wider text-muted-foreground">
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
              className="pl-10 pr-4 h-10 rounded-xl bg-background/40 dark:bg-black/20 border-border/80 focus-visible:border-primary focus-visible:ring-primary/10 transition-all placeholder:text-muted-foreground/60 text-sm"
            />
          </div>
        </div>

        {/* Username */}
        <div className="flex flex-col gap-1.5">
          <Label htmlFor="username" className="text-[10px] font-bold uppercase tracking-wider text-muted-foreground">
            Username
          </Label>
          <div className="relative">
            <div className="absolute left-3.5 top-1/2 -translate-y-1/2 text-muted-foreground/80 pointer-events-none">
              <AtSign className="size-4" />
            </div>
            <Input
              id="username"
              placeholder="jamie_doe"
              required
              disabled={isLoading}
              value={username}
              onChange={(e) => setUsername(e.target.value.toLowerCase().replace(/[^a-z0-9_]/g, ""))}
              className="pl-10 pr-4 h-10 rounded-xl bg-background/40 dark:bg-black/20 border-border/80 focus-visible:border-primary focus-visible:ring-primary/10 transition-all placeholder:text-muted-foreground/60 text-sm"
            />
          </div>
        </div>

        {/* Phone Number */}
        <div className="flex flex-col gap-1.5">
          <Label htmlFor="phone" className="text-[10px] font-bold uppercase tracking-wider text-muted-foreground">
            Phone number
          </Label>
          <div className="relative">
            <div className="absolute left-3.5 top-1/2 -translate-y-1/2 text-muted-foreground/80 pointer-events-none">
              <Phone className="size-4" />
            </div>
            <Input
              id="phone"
              type="tel"
              placeholder="+234..."
              required
              disabled={isLoading}
              value={phone}
              onChange={(e) => setPhone(e.target.value)}
              className="pl-10 pr-4 h-10 rounded-xl bg-background/40 dark:bg-black/20 border-border/80 focus-visible:border-primary focus-visible:ring-primary/10 transition-all placeholder:text-muted-foreground/60 text-sm"
            />
          </div>
        </div>

        {/* Password */}
        <div className="flex flex-col gap-1.5">
          <Label htmlFor="password" className="text-[10px] font-bold uppercase tracking-wider text-muted-foreground">
            Password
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
              className="pl-10 pr-10 h-10 rounded-xl bg-background/40 dark:bg-black/20 border-border/80 focus-visible:border-primary focus-visible:ring-primary/10 transition-all placeholder:text-muted-foreground/60 text-sm"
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
        <div className="flex flex-col gap-1.5">
          <Label htmlFor="confirmPassword" className="text-[10px] font-bold uppercase tracking-wider text-muted-foreground">
            Confirm password
          </Label>
          <div className="relative">
            <div className="absolute left-3.5 top-1/2 -translate-y-1/2 text-muted-foreground/80 pointer-events-none">
              <Lock className="size-4" />
            </div>
            <Input
              id="confirmPassword"
              type={showPassword ? "text" : "password"}
              placeholder="••••••••"
              required
              disabled={isLoading}
              value={confirmPassword}
              onChange={(e) => setConfirmPassword(e.target.value)}
              className="pl-10 pr-4 h-10 rounded-xl bg-background/40 dark:bg-black/20 border-border/80 focus-visible:border-primary focus-visible:ring-primary/10 transition-all placeholder:text-muted-foreground/60 text-sm"
            />
          </div>
        </div>

        {/* Referral Code (Optional) */}
        <div className="flex flex-col gap-1.5">
          <Label htmlFor="referral" className="text-[10px] font-bold uppercase tracking-wider text-muted-foreground">
            Referral code <span className="text-[9px] font-medium text-muted-foreground/60">(Optional)</span>
          </Label>
          <div className="relative">
            <div className="absolute left-3.5 top-1/2 -translate-y-1/2 text-muted-foreground/80 pointer-events-none">
              <Gift className="size-4" />
            </div>
            <Input
              id="referral"
              placeholder="GIFT500"
              disabled={isLoading}
              value={referralCode}
              onChange={(e) => setReferralCode(e.target.value.toUpperCase())}
              className="pl-10 pr-4 h-10 rounded-xl bg-background/40 dark:bg-black/20 border-border/80 focus-visible:border-primary focus-visible:ring-primary/10 transition-all placeholder:text-muted-foreground/60 text-sm"
            />
          </div>
        </div>

        <Button
          type="submit"
          disabled={isLoading}
          className="mt-2 h-10 rounded-xl font-bold bg-primary text-primary-foreground hover:bg-primary/95 shadow-md shadow-primary/10 transition-all hover:scale-[1.01] flex items-center justify-center gap-2 text-sm cursor-pointer"
        >
          {isLoading ? (
            <>
              <Loader2 className="size-4 animate-spin" />
              Creating account...
            </>
          ) : (
            "Create account"
          )}
        </Button>

        <p className="text-center text-[10px] leading-relaxed text-muted-foreground/80">
          By signing up you agree to our{" "}
          <Link to="/terms" className="underline hover:text-foreground transition-colors">
            Terms of Service
          </Link>{" "}
          and{" "}
          <Link to="/privacy" className="underline hover:text-foreground transition-colors">
            Privacy Policy
          </Link>.
        </p>
      </form>
    </AuthLayout>
  )
}
