import * as React from "react"
import { Lock, Eye, EyeOff, Loader2 } from "lucide-react"

import { Card } from "@/components/ui/Card"
import { Button } from "@/components/ui/Button"
import { Input } from "@/components/ui/Input"
import { Label } from "@/components/ui/Label"
import { toast } from "@/lib/ToastManager"
import { ApiError } from "@/lib/apiClient"
import { securityApi } from "@/lib/api/security"

function errorMessage(err: unknown): string {
  if (err instanceof ApiError) return err.message
  return "Something went wrong. Please try again."
}

export function ChangePasswordPage() {
  const [currentPassword, setCurrentPassword] = React.useState("")
  const [newPassword, setNewPassword] = React.useState("")
  const [confirmNewPassword, setConfirmNewPassword] = React.useState("")
  const [showCurrent, setShowCurrent] = React.useState(false)
  const [showNew, setShowNew] = React.useState(false)
  const [showConfirm, setShowConfirm] = React.useState(false)
  const [isLoading, setIsLoading] = React.useState(false)

  const passwordRegex = /^(?=.*[a-z])(?=.*[A-Z])(?=.*\d).{8,}$/

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()

    if (!currentPassword) {
      toast.error("Please enter your current password")
      return
    }
    if (!newPassword) {
      toast.error("Please enter a new password")
      return
    }
    if (!passwordRegex.test(newPassword)) {
      toast.error("New password must be at least 8 characters and contain at least one uppercase letter, one lowercase letter, and one number")
      return
    }
    if (newPassword === currentPassword) {
      toast.error("New password cannot be the same as current password")
      return
    }
    if (newPassword !== confirmNewPassword) {
      toast.error("New passwords do not match")
      return
    }

    setIsLoading(true)

    try {
      await securityApi.changePassword(currentPassword, newPassword)
      toast.success("Password updated successfully!")
      setCurrentPassword("")
      setNewPassword("")
      setConfirmNewPassword("")
    } catch (err) {
      toast.error(errorMessage(err))
    } finally {
      setIsLoading(false)
    }
  }

  return (
    <div className="mx-auto max-w-md p-6">
      <h1 className="text-2xl font-extrabold font-heading text-foreground tracking-tight">
        Change Password
      </h1>
      <p className="mt-1.5 text-xs sm:text-sm text-muted-foreground">
        Update the password used to log in to your account.
      </p>

      <Card className="mt-6 rounded-3xl border border-border/80 dark:border-white/10 bg-white/45 dark:bg-black/25 p-6 sm:p-7 shadow-xl backdrop-blur-md">
        <form className="flex flex-col gap-5" onSubmit={(e) => void handleSubmit(e)}>
          {/* Current Password */}
          <div className="flex flex-col gap-2">
            <Label htmlFor="current-password" className="text-xs font-bold uppercase tracking-wider text-muted-foreground">
              Current password
            </Label>
            <div className="relative">
              <div className="absolute left-3.5 top-1/2 -translate-y-1/2 text-muted-foreground/80 pointer-events-none">
                <Lock className="size-4" />
              </div>
              <Input
                id="current-password"
                type={showCurrent ? "text" : "password"}
                required
                disabled={isLoading}
                value={currentPassword}
                onChange={(e) => setCurrentPassword(e.target.value)}
                className="pl-10 pr-10 h-10.5 rounded-xl bg-background/40 dark:bg-black/15 border-border/80 focus-visible:border-primary focus-visible:ring-primary/10 transition-all placeholder:text-muted-foreground/60"
              />
              <button
                type="button"
                disabled={isLoading}
                onClick={() => setShowCurrent(!showCurrent)}
                className="absolute right-3 top-1/2 -translate-y-1/2 text-muted-foreground/70 hover:text-foreground transition-colors cursor-pointer"
              >
                {showCurrent ? <EyeOff className="size-4" /> : <Eye className="size-4" />}
              </button>
            </div>
          </div>

          {/* New Password */}
          <div className="flex flex-col gap-2">
            <Label htmlFor="new-password" className="text-xs font-bold uppercase tracking-wider text-muted-foreground">
              New password
            </Label>
            <div className="relative">
              <div className="absolute left-3.5 top-1/2 -translate-y-1/2 text-muted-foreground/80 pointer-events-none">
                <Lock className="size-4" />
              </div>
              <Input
                id="new-password"
                type={showNew ? "text" : "password"}
                required
                disabled={isLoading}
                value={newPassword}
                onChange={(e) => setNewPassword(e.target.value)}
                className="pl-10 pr-10 h-10.5 rounded-xl bg-background/40 dark:bg-black/15 border-border/80 focus-visible:border-primary focus-visible:ring-primary/10 transition-all placeholder:text-muted-foreground/60"
              />
              <button
                type="button"
                disabled={isLoading}
                onClick={() => setShowNew(!showNew)}
                className="absolute right-3 top-1/2 -translate-y-1/2 text-muted-foreground/70 hover:text-foreground transition-colors cursor-pointer"
              >
                {showNew ? <EyeOff className="size-4" /> : <Eye className="size-4" />}
              </button>
            </div>
          </div>

          {/* Confirm New Password */}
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
                type={showConfirm ? "text" : "password"}
                required
                disabled={isLoading}
                value={confirmNewPassword}
                onChange={(e) => setConfirmNewPassword(e.target.value)}
                className="pl-10 pr-10 h-10.5 rounded-xl bg-background/40 dark:bg-black/15 border-border/80 focus-visible:border-primary focus-visible:ring-primary/10 transition-all placeholder:text-muted-foreground/60"
              />
              <button
                type="button"
                disabled={isLoading}
                onClick={() => setShowConfirm(!showConfirm)}
                className="absolute right-3 top-1/2 -translate-y-1/2 text-muted-foreground/70 hover:text-foreground transition-colors cursor-pointer"
              >
                {showConfirm ? <EyeOff className="size-4" /> : <Eye className="size-4" />}
              </button>
            </div>
          </div>

          <Button
            type="submit"
            disabled={isLoading}
            className="mt-2 h-10.5 rounded-xl font-bold bg-primary text-primary-foreground hover:bg-primary/95 shadow-md shadow-primary/10 transition-all hover:scale-[1.01] flex items-center justify-center gap-2"
          >
            {isLoading ? (
              <>
                <Loader2 className="size-4 animate-spin" />
                Updating...
              </>
            ) : (
              "Update password"
            )}
          </Button>
        </form>
      </Card>
    </div>
  )
}
