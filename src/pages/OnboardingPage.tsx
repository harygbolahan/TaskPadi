import * as React from "react"
import { useNavigate, useSearchParams } from "react-router-dom"
import { CheckCircle2, Loader2 } from "lucide-react"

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

type Step = "link" | "success"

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
      await socialAccountsApi.link(platform, handle.trim())
      await refreshUser()
      setStep("success")
      toast.success("Account verified! You're ready to accept tasks.")
      window.setTimeout(() => navigate(destination, { replace: true }), 1200)
    } catch (error) {
      toast.error(errorMessage(error))
    } finally {
      setIsSubmitting(false)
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
