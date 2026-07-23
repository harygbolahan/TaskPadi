import * as React from "react"
import { useNavigate, useSearchParams } from "react-router-dom"
import { CheckCircle2, ClipboardCopy, Loader2 } from "lucide-react"

import { AuthLayout } from "@/components/layout/AuthLayout"
import { Button } from "@/components/ui/Button"
import { Input } from "@/components/ui/Input"
import { Label } from "@/components/ui/Label"
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/Select"
import { toast } from "@/lib/ToastManager"
import { socialAccountsApi, type SocialPlatform } from "@/lib/api/socialAccounts"
import { ApiError } from "@/lib/apiClient"
import { useAuth } from "@/context/AuthContext"

const PLATFORMS: { value: SocialPlatform; label: string }[] = [
  { value: "INSTAGRAM", label: "Instagram" },
  { value: "TIKTOK", label: "TikTok" },
  { value: "TELEGRAM", label: "Telegram" },
  { value: "YOUTUBE", label: "YouTube" },
  { value: "X", label: "X (Twitter)" },
  { value: "FACEBOOK", label: "Facebook" },
]

type Step = "link" | "code" | "success"

function errorMessage(error: unknown): string {
  if (error instanceof ApiError) {
    return error.message
  }
  return "Something went wrong. Please try again."
}

export function OnboardingPage() {
  const navigate = useNavigate()
  const [searchParams] = useSearchParams()
  const { profile, refreshUser } = useAuth()

  const destination = searchParams.get("redirect") || "/dashboard"

  const [step, setStep] = React.useState<Step>("link")
  const [platform, setPlatform] = React.useState<SocialPlatform>("INSTAGRAM")
  const [handle, setHandle] = React.useState("")
  const [verificationCode, setVerificationCode] = React.useState("")
  const [isSubmitting, setIsSubmitting] = React.useState(false)

  React.useEffect(() => {
    if (profile?.onboarded) {
      navigate(destination, { replace: true })
    }
  }, [profile?.onboarded, destination, navigate])

  async function handleLinkSubmit(e: React.FormEvent) {
    e.preventDefault()
    if (!handle.trim()) {
      toast.error("Enter your handle for that platform")
      return
    }

    setIsSubmitting(true)
    try {
      const account = await socialAccountsApi.link(platform, handle.trim())
      const challenge = await socialAccountsApi.requestVerification(account.uuid)
      setVerificationCode(challenge.verification_code)
      setStep("code")
    } catch (error) {
      toast.error(errorMessage(error))
    } finally {
      setIsSubmitting(false)
    }
  }

  async function handleVerify() {
    setIsSubmitting(true)
    try {
      const me = await refreshUser()
      if (!me.profile?.onboarded) {
        toast.error("Not verified yet. Make sure the code is in your bio and try again.")
        return
      }
      setStep("success")
      toast.success("Account verified! You're ready to accept tasks.")
      window.setTimeout(() => navigate(destination, { replace: true }), 1200)
    } catch (error) {
      toast.error(errorMessage(error))
    } finally {
      setIsSubmitting(false)
    }
  }

  async function handleCopyCode() {
    try {
      await navigator.clipboard.writeText(verificationCode)
      toast.success("Code copied to clipboard")
    } catch {
      // Clipboard access can be denied by the browser; the code is still visible.
    }
  }

  if (step === "success") {
    return (
      <AuthLayout
        title="You're all set"
        description="Your account is verified — redirecting you to the dashboard"
      >
        <div className="flex flex-col items-center gap-4 py-6 text-center">
          <div className="flex size-14 items-center justify-center rounded-full bg-primary/10 text-primary">
            <CheckCircle2 className="size-7" />
          </div>
          <Loader2 className="size-4 animate-spin text-muted-foreground" />
        </div>
      </AuthLayout>
    )
  }

  if (step === "code") {
    return (
      <AuthLayout
        title="Verify your account"
        description={`Add this code to your ${PLATFORMS.find((p) => p.value === platform)?.label ?? ""} bio, then verify`}
      >
        <div className="flex flex-col gap-6">
          <div className="flex items-center justify-between gap-3 rounded-xl border border-border/60 bg-muted/30 px-4 py-3">
            <span className="font-mono text-lg font-bold tracking-widest text-foreground">
              {verificationCode}
            </span>
            <Button type="button" variant="ghost" size="icon-sm" onClick={handleCopyCode} aria-label="Copy code">
              <ClipboardCopy className="size-4" />
            </Button>
          </div>

          <p className="text-xs text-muted-foreground sm:text-sm">
            Place the code above anywhere in your bio for the handle you linked, then tap verify below.
          </p>

          <Button
            type="button"
            disabled={isSubmitting}
            onClick={handleVerify}
            className="h-11 rounded-xl font-bold bg-primary text-primary-foreground hover:bg-primary/95 shadow-md shadow-primary/10 transition-all hover:scale-[1.01] flex items-center justify-center gap-2"
          >
            {isSubmitting ? (
              <>
                <Loader2 className="size-4 animate-spin" />
                Verifying...
              </>
            ) : (
              "I've added the code — verify"
            )}
          </Button>

          <button
            type="button"
            disabled={isSubmitting}
            onClick={() => setStep("link")}
            className="text-center text-xs font-semibold text-muted-foreground transition-colors hover:text-foreground disabled:opacity-50"
          >
            Use a different account instead
          </button>
        </div>
      </AuthLayout>
    )
  }

  return (
    <AuthLayout
      title="Complete onboarding"
      description="Link and verify one social account to start accepting tasks"
    >
      <form className="flex flex-col gap-5" onSubmit={handleLinkSubmit}>
        <div className="flex flex-col gap-2">
          <Label htmlFor="onboarding-platform">Platform</Label>
          <Select value={platform} onValueChange={(val) => setPlatform((val as SocialPlatform) || "INSTAGRAM")}>
            <SelectTrigger id="onboarding-platform" className="h-11 w-full rounded-xl">
              <SelectValue>{PLATFORMS.find((p) => p.value === platform)?.label ?? "Select platform"}</SelectValue>
            </SelectTrigger>
            <SelectContent>
              {PLATFORMS.map((p) => (
                <SelectItem key={p.value} value={p.value}>
                  {p.label}
                </SelectItem>
              ))}
            </SelectContent>
          </Select>
        </div>

        <div className="flex flex-col gap-2">
          <Label htmlFor="onboarding-handle">Handle</Label>
          <Input
            id="onboarding-handle"
            placeholder="yourusername"
            value={handle}
            disabled={isSubmitting}
            onChange={(e) => setHandle(e.target.value)}
            className="h-11 rounded-xl"
          />
        </div>

        <Button
          type="submit"
          disabled={isSubmitting}
          className="h-11 rounded-xl font-bold bg-primary text-primary-foreground hover:bg-primary/95 shadow-md shadow-primary/10 transition-all hover:scale-[1.01] flex items-center justify-center gap-2"
        >
          {isSubmitting ? (
            <>
              <Loader2 className="size-4 animate-spin" />
              Linking account...
            </>
          ) : (
            "Link account"
          )}
        </Button>
      </form>
    </AuthLayout>
  )
}
