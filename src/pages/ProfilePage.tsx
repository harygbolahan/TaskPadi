import * as React from "react"
import { Link } from "react-router-dom"
import {
  CheckCircle2,
  CircleDashed,
  Landmark,
  User,
  Lock,
  Share2,
  ShieldCheck,
  Bell,
  Copy,
  Check,
  Plus,
  ShieldAlert,
  Mail,
  Globe,
  Phone,
  Key,
  Shield,
  Smartphone,
  Laptop,
  Trash2,
  X,
  Loader2,
  ClipboardCopy,
  Upload,
} from "lucide-react"
import { motion, AnimatePresence, type Variants } from "framer-motion"

import { Avatar, AvatarFallback } from "@/components/ui/Avatar"
import { Badge } from "@/components/ui/Badge"
import { Button } from "@/components/ui/Button"
import { Card } from "@/components/ui/Card"
import { Input } from "@/components/ui/Input"
import { Label } from "@/components/ui/Label"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/Tabs"
import { NotificationPreferencesGrid } from "@/components/NotificationPreferencesGrid"
import { useAuth } from "@/context/AuthContext"
import { bankAccountsApi, type BankAccount } from "@/lib/api/bankAccounts"
import { socialAccountsApi, type SocialAccount, type SocialPlatform } from "@/lib/api/socialAccounts"
import { devicesApi, type Device } from "@/lib/api/devices"
import { profileApi } from "@/lib/api/profile"
import { securityApi, type TwoFactorSetup } from "@/lib/api/security"
import { kycApi, type KycSummary } from "@/lib/api/kyc"
import { ApiError } from "@/lib/apiClient"
import { toast } from "@/lib/ToastManager"
import { cn } from "@/lib/utils"

const PLATFORMS: { value: SocialPlatform; label: string }[] = [
  { value: "INSTAGRAM", label: "Instagram" },
  { value: "TIKTOK", label: "TikTok" },
  { value: "TELEGRAM", label: "Telegram" },
  { value: "YOUTUBE", label: "YouTube" },
  { value: "X", label: "X (Twitter)" },
  { value: "FACEBOOK", label: "Facebook" },
]

const containerVariants: Variants = {
  hidden: { opacity: 0 },
  show: {
    opacity: 1,
    transition: {
      staggerChildren: 0.05,
      delayChildren: 0.04,
    },
  },
}

const itemVariants: Variants = {
  hidden: { opacity: 0, y: 15, scale: 0.98 },
  show: {
    opacity: 1,
    y: 0,
    scale: 1,
    transition: {
      type: "spring",
      stiffness: 260,
      damping: 22,
    },
  },
}

function errorMessage(err: unknown): string {
  if (err instanceof ApiError) return err.message
  return "Something went wrong. Please try again."
}

export function ProfilePage() {
  const { user, profile, refreshUser } = useAuth()

  const [username, setUsername] = React.useState(profile?.username ?? "")
  const [state, setState] = React.useState(profile?.state ?? "")
  const [savingProfile, setSavingProfile] = React.useState(false)
  const [avatarUploading, setAvatarUploading] = React.useState(false)

  const [bankAccounts, setBankAccounts] = React.useState<BankAccount[]>([])
  const [copiedBankId, setCopiedBankId] = React.useState<string | null>(null)

  const [socialAccounts, setSocialAccounts] = React.useState<SocialAccount[]>([])
  const [socialBusyPlatform, setSocialBusyPlatform] = React.useState<SocialPlatform | null>(null)
  const [verificationModal, setVerificationModal] = React.useState<{ code: string; account: SocialAccount } | null>(null)

  const [devices, setDevices] = React.useState<Device[]>([])
  const [devicesLoading, setDevicesLoading] = React.useState(true)

  const [kyc, setKyc] = React.useState<KycSummary | null>(null)
  const [isKYCModalOpen, setIsKYCModalOpen] = React.useState(false)
  const [kycIdType, setKycIdType] = React.useState("National Identity Card")
  const [kycIdNumber, setKycIdNumber] = React.useState("")
  const [kycFile, setKycFile] = React.useState<File | null>(null)
  const [kycSubmitting, setKycSubmitting] = React.useState(false)

  const [twoFactorModal, setTwoFactorModal] = React.useState<"setup" | "confirm" | "recovery" | "disable" | null>(null)
  const [twoFactorSetup, setTwoFactorSetup] = React.useState<TwoFactorSetup | null>(null)
  const [twoFactorCode, setTwoFactorCode] = React.useState("")
  const [recoveryCodes, setRecoveryCodes] = React.useState<string[]>([])
  const [disablePassword, setDisablePassword] = React.useState("")
  const [twoFactorBusy, setTwoFactorBusy] = React.useState(false)

  React.useEffect(() => {
    bankAccountsApi.listBankAccounts().then(setBankAccounts).catch((err: unknown) => toast.error(errorMessage(err)))
    socialAccountsApi.list().then(setSocialAccounts).catch((err: unknown) => toast.error(errorMessage(err)))
    kycApi.getKycStatus().then(setKyc).catch((err: unknown) => toast.error(errorMessage(err)))
    devicesApi
      .list()
      .then(setDevices)
      .catch((err: unknown) => toast.error(errorMessage(err)))
      .finally(() => setDevicesLoading(false))
  }, [])

  async function handleSaveProfile(e: React.FormEvent) {
    e.preventDefault()
    setSavingProfile(true)
    try {
      await profileApi.updateProfile({ username: username.trim(), state: state.trim() })
      await refreshUser()
      toast.success("Profile settings updated successfully!")
    } catch (err) {
      toast.error(errorMessage(err))
    } finally {
      setSavingProfile(false)
    }
  }

  async function handleAvatarChange(e: React.ChangeEvent<HTMLInputElement>) {
    const file = e.target.files?.[0]
    e.target.value = ""
    if (!file) return

    setAvatarUploading(true)
    try {
      const ticket = await profileApi.getAvatarUploadUrl()
      const response = await fetch(ticket.upload_url, {
        method: ticket.method,
        headers: ticket.headers,
        body: file,
      })
      if (!response.ok) throw new Error("Avatar upload failed.")
      await profileApi.updateProfile({ avatar_key: ticket.key })
      await refreshUser()
      toast.success("Avatar updated!")
    } catch (err) {
      toast.error(errorMessage(err))
    } finally {
      setAvatarUploading(false)
    }
  }

  function accountFor(platform: SocialPlatform): SocialAccount | undefined {
    return socialAccounts.find((a) => a.platform === platform)
  }

  async function handleConnectSocial(platform: SocialPlatform) {
    const handle = window.prompt(`Enter your ${PLATFORMS.find((p) => p.value === platform)?.label} handle`)
    if (!handle?.trim()) return

    setSocialBusyPlatform(platform)
    try {
      const account = await socialAccountsApi.link(platform, handle.trim())
      const challenge = await socialAccountsApi.requestVerification(account.uuid)
      setVerificationModal({ code: challenge.verification_code, account: challenge.account })
      const updated = await socialAccountsApi.list()
      setSocialAccounts(updated)
    } catch (err) {
      toast.error(errorMessage(err))
    } finally {
      setSocialBusyPlatform(null)
    }
  }

  async function handleContinueVerification(account: SocialAccount) {
    setSocialBusyPlatform(account.platform)
    try {
      const challenge = await socialAccountsApi.requestVerification(account.uuid)
      setVerificationModal({ code: challenge.verification_code, account: challenge.account })
    } catch (err) {
      toast.error(errorMessage(err))
    } finally {
      setSocialBusyPlatform(null)
    }
  }

  async function handleCheckVerification() {
    if (!verificationModal) return
    setSocialBusyPlatform(verificationModal.account.platform)
    try {
      const updated = await socialAccountsApi.list()
      setSocialAccounts(updated)
      const refreshed = updated.find((a) => a.uuid === verificationModal.account.uuid)
      if (refreshed?.status === "VERIFIED") {
        toast.success(`${PLATFORMS.find((p) => p.value === refreshed.platform)?.label} verified!`)
        setVerificationModal(null)
      } else {
        toast.error("Not verified yet. Make sure the code is in your bio and try again.")
      }
    } catch (err) {
      toast.error(errorMessage(err))
    } finally {
      setSocialBusyPlatform(null)
    }
  }

  async function handleDisconnectSocial(account: SocialAccount) {
    setSocialBusyPlatform(account.platform)
    try {
      await socialAccountsApi.unlink(account.uuid)
      setSocialAccounts((prev) => prev.filter((a) => a.uuid !== account.uuid))
      toast.success(`Disconnected from ${PLATFORMS.find((p) => p.value === account.platform)?.label}.`)
    } catch (err) {
      toast.error(errorMessage(err))
    } finally {
      setSocialBusyPlatform(null)
    }
  }

  function handleCopyBankAccount(id: string, num: string) {
    void navigator.clipboard.writeText(num)
    setCopiedBankId(id)
    window.setTimeout(() => setCopiedBankId(null), 2000)
  }

  async function handleRevokeDevice(uuid: string) {
    try {
      await devicesApi.revoke(uuid)
      setDevices((prev) => prev.filter((d) => d.uuid !== uuid))
    } catch (err) {
      toast.error(errorMessage(err))
    }
  }

  async function handleRevokeOtherSessions() {
    const others = devices.filter((d) => !d.is_current)
    try {
      await Promise.all(others.map((d) => devicesApi.revoke(d.uuid)))
      setDevices((prev) => prev.filter((d) => d.is_current))
      toast.success("All other active sessions revoked.")
    } catch (err) {
      toast.error(errorMessage(err))
    }
  }

  async function handleKYCSubmit(e: React.FormEvent) {
    e.preventDefault()
    if (!kycIdNumber.trim() || !kycFile) {
      toast.error("Provide an ID number and upload a document.")
      return
    }

    setKycSubmitting(true)
    try {
      const ticket = await kycApi.getUploadUrl()
      await kycApi.uploadDocument(ticket, kycFile)
      const summary = await kycApi.submitKyc(kycIdType, kycIdNumber.trim(), ticket.key)
      setKyc(summary)
      setIsKYCModalOpen(false)
      toast.success("Identity verification submitted for review.")
    } catch (err) {
      toast.error(errorMessage(err))
    } finally {
      setKycSubmitting(false)
    }
  }

  async function handleStart2faSetup() {
    setTwoFactorBusy(true)
    try {
      const setup = await securityApi.setup2fa()
      setTwoFactorSetup(setup)
      setTwoFactorModal("setup")
    } catch (err) {
      toast.error(errorMessage(err))
    } finally {
      setTwoFactorBusy(false)
    }
  }

  async function handleConfirm2fa() {
    if (!twoFactorCode.trim()) return
    setTwoFactorBusy(true)
    try {
      const result = await securityApi.confirm2fa(twoFactorCode.trim())
      setRecoveryCodes(result.recovery_codes)
      setTwoFactorModal("recovery")
      setTwoFactorCode("")
      await refreshUser()
    } catch (err) {
      toast.error(errorMessage(err))
    } finally {
      setTwoFactorBusy(false)
    }
  }

  async function handleDisable2fa() {
    if (!disablePassword.trim()) return
    setTwoFactorBusy(true)
    try {
      await securityApi.disable2fa(disablePassword.trim())
      setDisablePassword("")
      setTwoFactorModal(null)
      await refreshUser()
      toast.success("Two-factor authentication disabled.")
    } catch (err) {
      toast.error(errorMessage(err))
    } finally {
      setTwoFactorBusy(false)
    }
  }

  if (!user || !profile) {
    return (
      <div className="flex w-full items-center justify-center p-16">
        <Loader2 className="size-8 animate-spin text-primary" />
      </div>
    )
  }

  const initials = `${user.first_name?.[0] ?? ""}${user.last_name?.[0] ?? ""}`.toUpperCase()

  return (
    <motion.div
      variants={containerVariants}
      initial="hidden"
      animate="show"
      className="mx-auto flex w-full max-w-4xl flex-col gap-4 p-4 sm:p-6 sm:gap-6"
    >
      {/* Profile Header Banner */}
      <motion.div variants={itemVariants}>
        <div className="relative overflow-hidden rounded-2xl border border-primary/20 bg-linear-to-br from-neutral-950 via-neutral-900 to-emerald-950/40 p-4 text-white shadow-xl sm:rounded-3xl sm:p-6 sm:p-8">
          <div className="pointer-events-none absolute -top-10 -right-10 size-40 bg-primary/10 blur-3xl" />
          <div className="pointer-events-none absolute -bottom-10 -left-10 size-32 bg-emerald-500/10 blur-2xl" />

          <div className="relative z-10 flex flex-col justify-between gap-4 md:flex-row md:items-center sm:gap-6">
            <div className="flex flex-col items-center gap-3 text-center sm:flex-row sm:text-left sm:gap-4.5">
              <div className="group relative">
                <Avatar
                  size="lg"
                  className="size-16 border-2 border-primary/30 shadow-md transition-all duration-300 group-hover:border-primary sm:size-20"
                >
                  {profile.avatar_url ? (
                    <img src={profile.avatar_url} alt="" className="size-full rounded-full object-cover" />
                  ) : (
                    <AvatarFallback className="bg-primary/20 text-xl font-extrabold text-emerald-400">
                      {initials || "U"}
                    </AvatarFallback>
                  )}
                </Avatar>
                <label
                  className="absolute right-0 bottom-0 flex size-6 cursor-pointer items-center justify-center rounded-full border border-neutral-950 bg-emerald-500 text-white transition-colors hover:bg-emerald-600 sm:size-6.5"
                  title="Change avatar"
                >
                  {avatarUploading ? <Loader2 className="size-3.5 animate-spin" /> : <Upload className="size-3.5" />}
                  <input type="file" accept="image/jpeg,image/png,image/webp" className="hidden" onChange={(e) => void handleAvatarChange(e)} disabled={avatarUploading} />
                </label>
              </div>

              <div className="space-y-1">
                <div className="flex flex-wrap items-center justify-center gap-2 sm:justify-start">
                  <h1 className="font-heading text-lg font-extrabold tracking-tight text-white sm:text-xl sm:text-2xl">
                    {user.first_name} {user.last_name}
                  </h1>
                  <Badge
                    variant="outline"
                    className="rounded-full border-emerald-500/30 bg-emerald-500/10 px-2.5 text-[9px] font-bold tracking-wider text-emerald-400 uppercase"
                  >
                    @{profile.username}
                  </Badge>
                </div>
                <p className="text-[11px] font-medium text-slate-300 sm:text-xs sm:text-sm">
                  {user.email}
                </p>
                <div className="flex flex-wrap items-center justify-center gap-2.5 pt-0.5 text-[10px] font-semibold tracking-wider text-slate-400 uppercase sm:justify-start">
                  <span className="flex items-center gap-1">
                    <Globe className="size-3" /> {profile.country_code ?? "—"}
                  </span>
                </div>
              </div>
            </div>

            <div className="grid shrink-0 grid-cols-2 gap-2 rounded-xl border border-white/10 bg-white/5 p-2.5 backdrop-blur-md sm:rounded-2xl sm:min-w-55 sm:p-3">
              <div className="border-r border-white/10 p-1 text-center sm:p-1.5">
                <span className="block text-[8px] font-bold tracking-widest text-slate-400 uppercase sm:text-[9px]">
                  Level
                </span>
                <span className="mt-0.5 font-heading text-xs font-extrabold text-white sm:text-sm">
                  {profile.level}
                </span>
              </div>
              <div className="p-1 text-center sm:p-1.5">
                <span className="block text-[9px] font-bold tracking-widest text-emerald-400 uppercase">
                  Standing
                </span>
                <span className="mt-0.5 font-heading text-xs font-extrabold text-emerald-400 sm:text-sm">
                  {profile.standing}
                </span>
              </div>
            </div>
          </div>
        </div>
      </motion.div>

      {/* Profile Sections tabs */}
      <motion.div variants={itemVariants}>
        <Tabs defaultValue="personal" className="flex w-full flex-col gap-4 sm:gap-5">
          <TabsList className="grid h-auto group-data-horizontal/tabs:h-auto w-full grid-cols-2 gap-1.5 rounded-xl border border-border/40 bg-muted/80 p-1.5 sm:grid-cols-3 md:flex md:flex-wrap md:items-center md:justify-center sm:rounded-2xl">
            <TabsTrigger value="personal" className="h-9.5 w-full cursor-pointer gap-1.5 rounded-lg px-2.5 text-xs font-bold sm:h-10 sm:rounded-xl md:w-auto md:px-4">
              <User className="size-3.5" /> Personal info
            </TabsTrigger>
            <TabsTrigger value="security" className="h-9.5 w-full cursor-pointer gap-1.5 rounded-lg px-2.5 text-xs font-bold sm:h-10 sm:rounded-xl md:w-auto md:px-4">
              <Lock className="size-3.5" /> Security
            </TabsTrigger>
            <TabsTrigger value="bank" className="h-9.5 w-full cursor-pointer gap-1.5 rounded-lg px-2.5 text-xs font-bold sm:h-10 sm:rounded-xl md:w-auto md:px-4">
              <Landmark className="size-3.5" /> Bank accounts
            </TabsTrigger>
            <TabsTrigger value="social" className="h-9.5 w-full cursor-pointer gap-1.5 rounded-lg px-2.5 text-xs font-bold sm:h-10 sm:rounded-xl md:w-auto md:px-4">
              <Share2 className="size-3.5" /> Social accounts
            </TabsTrigger>
            <TabsTrigger value="verification" className="h-9.5 w-full cursor-pointer gap-1.5 rounded-lg px-2.5 text-xs font-bold sm:h-10 sm:rounded-xl md:w-auto md:px-4">
              <ShieldCheck className="size-3.5" /> Verification
            </TabsTrigger>
            <TabsTrigger value="preferences" className="h-9.5 w-full cursor-pointer gap-1.5 rounded-lg px-2.5 text-xs font-bold sm:h-10 sm:rounded-xl md:w-auto md:px-4">
              <Bell className="size-3.5" /> Preferences
            </TabsTrigger>
          </TabsList>

          {/* TAB 1: Personal Info */}
          <TabsContent value="personal" className="mt-0 outline-hidden">
            <Card className="rounded-2xl border border-border/40 bg-card p-4 shadow-[0_4px_20px_-4px_rgba(0,0,0,0.05)] sm:rounded-3xl sm:p-5.5">
              <div className="mb-4 border-b border-border/40 pb-2.5 sm:mb-5 sm:pb-3">
                <h2 className="font-heading text-base font-extrabold text-foreground">
                  Personal Information
                </h2>
                <p className="text-[10px] font-semibold text-muted-foreground uppercase">
                  User identity profile
                </p>
              </div>

              <div className="grid grid-cols-1 gap-3 sm:gap-4 sm:grid-cols-2">
                <div className="flex flex-col gap-1.5 text-xs">
                  <Label className="flex items-center gap-1 font-bold text-foreground">
                    <User className="size-3 text-primary" /> Full Name
                  </Label>
                  <Input value={`${user.first_name} ${user.last_name}`} disabled className="h-10 rounded-xl border-0 bg-muted/40 text-[11px] font-semibold sm:h-11 sm:rounded-2xl sm:text-xs sm:text-sm" />
                </div>

                <div className="flex flex-col gap-1.5 text-xs">
                  <Label className="flex items-center gap-1 font-bold text-foreground">
                    <Mail className="size-3 text-primary" /> Email Address
                  </Label>
                  <Input value={user.email} disabled className="h-10 rounded-xl border-0 bg-muted/40 text-[11px] font-semibold sm:h-11 sm:rounded-2xl sm:text-xs sm:text-sm" />
                </div>

                <div className="flex flex-col gap-1.5 text-xs">
                  <Label className="flex items-center gap-1 font-bold text-foreground">
                    <Phone className="size-3 text-primary" /> Phone Number
                  </Label>
                  <Input value={user.phone ?? "Not set"} disabled className="h-10 rounded-xl border-0 bg-muted/40 text-[11px] font-semibold sm:h-11 sm:rounded-2xl sm:text-xs sm:text-sm" />
                </div>

                <div className="flex flex-col gap-1.5 text-xs">
                  <Label className="flex items-center gap-1 font-bold text-foreground">
                    <Globe className="size-3 text-primary" /> Country
                  </Label>
                  <Input value={profile.country_code ?? "Not set"} disabled className="h-10 rounded-xl border-0 bg-muted/40 text-[11px] font-semibold sm:h-11 sm:rounded-2xl sm:text-xs sm:text-sm" />
                </div>
              </div>

              <p className="mt-3 text-[10px] text-muted-foreground">
                Name, email, and phone are set at signup and can't be changed here — contact support if these need updating.
              </p>

              <form className="mt-5 grid grid-cols-1 gap-3 border-t border-border/40 pt-4 sm:gap-4 sm:grid-cols-2" onSubmit={(e) => void handleSaveProfile(e)}>
                <div className="flex flex-col gap-1.5 text-xs">
                  <Label htmlFor="username" className="font-bold text-foreground">Username</Label>
                  <Input
                    id="username"
                    value={username}
                    onChange={(e) => setUsername(e.target.value)}
                    className="h-10 rounded-xl border-0 bg-muted/40 text-[11px] font-semibold focus-visible:ring-2 focus-visible:ring-primary/20 sm:h-11 sm:rounded-2xl sm:text-xs sm:text-sm"
                  />
                </div>
                <div className="flex flex-col gap-1.5 text-xs">
                  <Label htmlFor="state" className="font-bold text-foreground">State</Label>
                  <Input
                    id="state"
                    value={state}
                    onChange={(e) => setState(e.target.value)}
                    className="h-10 rounded-xl border-0 bg-muted/40 text-[11px] font-semibold focus-visible:ring-2 focus-visible:ring-primary/20 sm:h-11 sm:rounded-2xl sm:text-xs sm:text-sm"
                  />
                </div>
                <div className="pt-2 sm:col-span-2">
                  <Button type="submit" disabled={savingProfile} className="h-10 w-full sm:w-auto cursor-pointer gap-2 rounded-xl px-4 font-bold shadow-md shadow-primary/10 sm:h-11 sm:rounded-2xl sm:px-5">
                    {savingProfile ? <Loader2 className="size-3.5 animate-spin sm:size-4" /> : <CheckCircle2 className="size-3.5 sm:size-4" />} Save Changes
                  </Button>
                </div>
              </form>
            </Card>
          </TabsContent>

          {/* TAB 2: Security */}
          <TabsContent value="security" className="mt-0 outline-hidden">
            <div className="grid w-full grid-cols-1 gap-4 md:grid-cols-2 sm:gap-5">
              <Card className="flex flex-col justify-between rounded-2xl border border-border/40 bg-card p-4 shadow-[0_4px_20px_-4px_rgba(0,0,0,0.05)] sm:rounded-3xl sm:p-5.5">
                <div>
                  <div className="mb-3 border-b border-border/40 pb-2 sm:mb-4 sm:pb-3">
                    <h2 className="flex items-center gap-1.5 font-heading text-base font-extrabold text-foreground">
                      <Key className="size-4.5 text-primary" /> Credentials
                    </h2>
                    <p className="text-[10px] font-semibold text-muted-foreground uppercase">
                      Password Management
                    </p>
                  </div>
                  <p className="text-xs leading-relaxed text-muted-foreground">
                    Change your password frequently to protect your earnings. We
                    suggest setting up a strong unique password.
                  </p>
                </div>

                <div className="mt-6">
                  <Button variant="outline" className="h-9 w-full cursor-pointer rounded-xl border-border text-[10px] font-bold sm:h-10 sm:rounded-2xl sm:text-xs" render={<Link to="/change-password" />}>
                    Change Password
                  </Button>
                </div>
              </Card>

              <Card className="flex flex-col justify-between rounded-2xl border border-border/40 bg-card p-4 shadow-[0_4px_20px_-4px_rgba(0,0,0,0.05)] sm:rounded-3xl sm:p-5.5">
                <div>
                  <div className="mb-3 flex items-center justify-between border-b border-border/40 pb-2 sm:mb-4 sm:pb-3">
                    <div>
                      <h2 className="flex items-center gap-1.5 font-heading text-base font-extrabold text-foreground">
                        <Shield className="size-4.5 text-primary" /> 2FA Protection
                      </h2>
                      <p className="text-[10px] font-semibold text-muted-foreground uppercase">
                        Multi-factor accounts
                      </p>
                    </div>
                    <Badge
                      variant={user.two_factor_enabled ? "default" : "outline"}
                      className={cn(
                        "h-5.5 rounded-full px-2 text-[9px] font-bold uppercase",
                        user.two_factor_enabled
                          ? "border border-emerald-500/20 bg-emerald-500/10 text-emerald-600 dark:text-emerald-400"
                          : "border-amber-500/20 bg-amber-500/5 text-amber-500"
                      )}
                    >
                      {user.two_factor_enabled ? "Active" : "Inactive"}
                    </Badge>
                  </div>
                  <p className="text-xs leading-relaxed text-muted-foreground">
                    Add an extra verification step. When logging in, you will
                    verify your account with a code from your authenticator app.
                  </p>
                </div>

                <div className="mt-6">
                  <Button
                    onClick={() => (user.two_factor_enabled ? setTwoFactorModal("disable") : void handleStart2faSetup())}
                    disabled={twoFactorBusy}
                    variant={user.two_factor_enabled ? "destructive" : "default"}
                    className={cn(
                      "h-9 w-full cursor-pointer rounded-xl border-0 text-[10px] font-bold sm:h-10 sm:rounded-2xl sm:text-xs",
                      user.two_factor_enabled ? "bg-rose-500/10 text-rose-600 hover:bg-rose-500/20 dark:text-rose-400" : ""
                    )}
                  >
                    {twoFactorBusy ? <Loader2 className="size-4 animate-spin" /> : user.two_factor_enabled ? "Disable 2-Factor Auth" : "Enable 2-Factor Auth"}
                  </Button>
                </div>
              </Card>

              <Card className="col-span-1 rounded-2xl border border-border/40 bg-card p-4 shadow-[0_4px_20px_-4px_rgba(0,0,0,0.05)] md:col-span-2 sm:rounded-3xl sm:p-5.5">
                <div className="mb-4 flex items-center justify-between border-b border-border/40 pb-3">
                  <div>
                    <h2 className="flex items-center gap-1.5 font-heading text-base font-extrabold text-foreground">
                      <Laptop className="size-4.5 text-primary" /> Active Sessions
                    </h2>
                    <p className="text-[10px] font-semibold text-muted-foreground uppercase">
                      Logged-in Devices
                    </p>
                  </div>
                  {devices.some((d) => !d.is_current) && (
                    <button onClick={() => void handleRevokeOtherSessions()} className="flex cursor-pointer items-center gap-1 text-xs font-bold text-rose-500 hover:text-rose-600">
                      <Trash2 className="size-3.5" /> Revoke other sessions
                    </button>
                  )}
                </div>

                {devicesLoading ? (
                  <div className="flex justify-center py-4">
                    <Loader2 className="size-5 animate-spin text-primary" />
                  </div>
                ) : (
                  <div className="flex flex-col gap-2.5 sm:gap-3">
                    {devices.map((device) => (
                      <div key={device.uuid} className="flex items-center justify-between rounded-xl border border-border/40 bg-muted/40 p-2.5 sm:rounded-2xl sm:p-3">
                        <div className="flex items-center gap-3">
                          <div className="rounded-lg border border-primary/20 bg-primary/10 p-1.5 text-primary sm:rounded-xl sm:p-2">
                            {device.platform === "IOS" || device.platform === "ANDROID" ? <Smartphone className="size-3.5 sm:size-4" /> : <Laptop className="size-3.5 sm:size-4" />}
                          </div>
                          <div>
                            <span className="block text-xs font-bold text-foreground">
                              {device.name ?? "Unknown device"} • {device.platform ?? "Unknown"}
                            </span>
                            <span className="block text-[10px] text-muted-foreground">
                              {device.last_used_at ? `Last used ${new Date(device.last_used_at).toLocaleString()}` : "Never used"}
                            </span>
                          </div>
                        </div>
                        {device.is_current ? (
                          <Badge className="h-5.5 rounded-full border border-emerald-500/20 bg-emerald-500/10 px-2 text-[9px] font-bold text-emerald-600 dark:text-emerald-400">
                            Current Session
                          </Badge>
                        ) : (
                          <button onClick={() => void handleRevokeDevice(device.uuid)} className="text-[10px] font-bold text-rose-500 hover:underline">
                            Revoke
                          </button>
                        )}
                      </div>
                    ))}
                  </div>
                )}
              </Card>
            </div>
          </TabsContent>

          {/* TAB 3: Bank Accounts */}
          <TabsContent value="bank" className="mt-0 outline-hidden">
            <Card className="rounded-2xl border border-border/40 bg-card p-4 shadow-[0_4px_20px_-4px_rgba(0,0,0,0.05)] sm:rounded-3xl sm:p-5.5">
              <div className="mb-3 flex items-center justify-between border-b border-border/40 pb-2 sm:mb-4 sm:pb-3">
                <div>
                  <h2 className="font-heading text-base font-extrabold text-foreground">Linked Accounts</h2>
                  <p className="text-[10px] font-semibold text-muted-foreground uppercase">Primary payout banks</p>
                </div>
                <Link to="/withdrawals">
                  <Button size="sm" variant="outline" className="h-8 cursor-pointer gap-1 rounded-xl border-border px-3 text-[10px] font-bold sm:h-9 sm:rounded-2xl sm:px-4 sm:text-xs">
                    <Plus className="size-3 sm:size-3.5" /> Link New Bank
                  </Button>
                </Link>
              </div>

              {bankAccounts.length === 0 ? (
                <p className="py-8 text-center text-xs text-muted-foreground">No bank accounts linked yet.</p>
              ) : (
                <div className="grid grid-cols-1 gap-3 md:grid-cols-2 sm:gap-4">
                  {bankAccounts.map((account) => (
                    <div key={account.uuid} className="group relative flex flex-col justify-between rounded-xl border border-border/60 bg-muted/20 p-3 transition-all duration-300 hover:border-primary/40 hover:shadow-xs sm:rounded-2xl sm:p-4">
                      <div className="flex items-start justify-between gap-3">
                        <div className="flex items-center gap-2 sm:gap-2.5">
                          <div className="rounded-lg border border-primary/20 bg-primary/10 p-2 text-primary sm:rounded-xl sm:p-2.5">
                            <Landmark className="size-3.5 sm:size-4" />
                          </div>
                          <div>
                            <span className="block font-heading text-xs font-extrabold text-foreground sm:text-sm">{account.bank.name ?? "Bank"}</span>
                            <span className="block text-[10px] text-muted-foreground">{account.account_name ?? "—"}</span>
                          </div>
                        </div>
                        {account.is_primary && (
                          <Badge className="h-5.5 rounded-full border border-emerald-500/20 bg-emerald-500/10 px-2 text-[9px] font-bold text-emerald-600 dark:text-emerald-400">
                            Primary
                          </Badge>
                        )}
                      </div>

                      <div className="mt-4 flex items-center justify-between border-t border-border/40 pt-2.5 sm:mt-5 sm:pt-3">
                        <div>
                          <span className="block text-[9px] font-bold text-muted-foreground uppercase">Account Number</span>
                          <span className="font-mono text-xs font-bold text-foreground">{account.account_number}</span>
                        </div>
                        <button
                          onClick={() => handleCopyBankAccount(account.uuid, account.account_number)}
                          className="cursor-pointer rounded-lg border border-border bg-muted/80 p-1 text-muted-foreground transition-all hover:bg-primary hover:text-primary-foreground sm:rounded-xl sm:p-1.5"
                          title="Copy account number"
                        >
                          {copiedBankId === account.uuid ? <Check className="size-3.5 text-emerald-500" /> : <Copy className="size-3 sm:size-3.5" />}
                        </button>
                      </div>
                    </div>
                  ))}
                </div>
              )}
            </Card>
          </TabsContent>

          {/* TAB 4: Social Accounts */}
          <TabsContent value="social" className="mt-0 outline-hidden">
            <Card className="rounded-2xl border border-border/40 bg-card p-4 shadow-[0_4px_20px_-4px_rgba(0,0,0,0.05)] sm:rounded-3xl sm:p-5.5">
              <div className="mb-3 border-b border-border/40 pb-2 sm:mb-4 sm:pb-3">
                <h2 className="font-heading text-base font-extrabold text-foreground">Linked Social Media</h2>
                <p className="text-[10px] font-semibold text-muted-foreground uppercase">Task Verification Sources</p>
              </div>

              <div className="grid grid-cols-1 gap-3 sm:gap-4 sm:grid-cols-2">
                {PLATFORMS.map((platform) => {
                  const account = accountFor(platform.value)
                  const isVerified = account?.status === "VERIFIED"
                  const isBusy = socialBusyPlatform === platform.value

                  return (
                    <div
                      key={platform.value}
                      className={cn(
                        "flex items-center justify-between rounded-xl border p-3 transition-all duration-300 sm:rounded-2xl sm:p-4",
                        isVerified ? "border-primary/20 bg-primary/5 hover:border-primary/30" : "border-border/50 bg-muted/30 hover:border-border"
                      )}
                    >
                      <div className="flex items-center gap-2.5 sm:gap-3">
                        <div className={cn("flex items-center justify-center rounded-lg border p-2 shadow-2xs sm:rounded-xl sm:p-2.5", isVerified ? "border-primary/20 bg-primary/10 text-primary" : "border-border bg-muted text-muted-foreground/60")}>
                          <Share2 className="size-4 sm:size-4.5" />
                        </div>
                        <div>
                          <span className="block text-xs font-bold text-foreground">{platform.label}</span>
                          <span className={cn("block text-[10px] font-semibold", isVerified ? "text-primary" : "text-muted-foreground/60")}>
                            {account ? (isVerified ? `@${account.handle}` : `@${account.handle} (pending verification)`) : "Not connected"}
                          </span>
                        </div>
                      </div>

                      {!account && (
                        <Button size="sm" onClick={() => void handleConnectSocial(platform.value)} disabled={isBusy} className="h-8 cursor-pointer rounded-lg px-3 text-[10px] font-bold sm:h-8 sm:rounded-xl sm:px-3.5 sm:text-xs">
                          {isBusy ? <Loader2 className="size-3.5 animate-spin" /> : "Connect"}
                        </Button>
                      )}
                      {account && !isVerified && (
                        <Button size="sm" variant="outline" onClick={() => void handleContinueVerification(account)} disabled={isBusy} className="h-8 cursor-pointer rounded-lg border-border px-3 text-[10px] font-bold sm:h-8 sm:rounded-xl sm:px-3.5 sm:text-xs">
                          {isBusy ? <Loader2 className="size-3.5 animate-spin" /> : "Finish verification"}
                        </Button>
                      )}
                      {account && isVerified && (
                        <Button
                          size="sm"
                          variant="outline"
                          onClick={() => void handleDisconnectSocial(account)}
                          disabled={isBusy}
                          className="h-8 cursor-pointer rounded-lg border-border px-3 text-[10px] font-bold transition-all duration-200 hover:border-rose-500 hover:bg-rose-500 hover:text-white sm:h-8 sm:rounded-xl sm:px-3.5 sm:text-xs"
                        >
                          {isBusy ? <Loader2 className="size-3.5 animate-spin" /> : "Disconnect"}
                        </Button>
                      )}
                    </div>
                  )
                })}
              </div>
            </Card>
          </TabsContent>

          {/* TAB 5: Verification Status */}
          <TabsContent value="verification" className="mt-0 outline-hidden">
            <Card className="rounded-3xl border border-border/40 bg-card p-5.5 shadow-[0_4px_20px_-4px_rgba(0,0,0,0.05)]">
              <div className="mb-4 border-b border-border/40 pb-3">
                <h2 className="font-heading text-base font-extrabold text-foreground">Verification Guild Checklist</h2>
                <p className="text-[10px] font-semibold text-muted-foreground uppercase">Account trust tiers</p>
              </div>

              <div className="flex flex-col gap-3">
                <div className={cn(
                  "flex flex-col gap-2.5 sm:flex-row sm:items-center sm:justify-between rounded-2xl border p-3.5 sm:p-4 transition-all duration-300",
                  user.email_verified ? "border-emerald-500/20 bg-emerald-500/5" : "border-amber-500/20 bg-amber-500/5"
                )}>
                  <div className="flex items-center gap-3">
                    <div className={cn("shrink-0 rounded-xl border p-2", user.email_verified ? "border-emerald-500/20 bg-emerald-500/10 text-emerald-500" : "border-amber-500/20 bg-amber-500/10 text-amber-500")}>
                      <Mail className="size-4.5" />
                    </div>
                    <div>
                      <span className="block text-xs font-bold text-foreground">Email Verification</span>
                      <span className="text-[10px] font-medium text-muted-foreground">Verify account signup address</span>
                    </div>
                  </div>
                  <Badge className={cn(
                    "h-6 gap-1.5 self-start sm:self-auto rounded-full border px-2.5 text-[10px] font-bold",
                    user.email_verified ? "border-emerald-500/20 bg-emerald-500/10 text-emerald-600 dark:text-emerald-400" : "border-amber-500/20 bg-amber-500/10 text-amber-600"
                  )}>
                    {user.email_verified ? <CheckCircle2 className="size-3.5" /> : null} {user.email_verified ? "Verified" : "Pending"}
                  </Badge>
                </div>

                <div className={cn(
                  "flex flex-col gap-2.5 sm:flex-row sm:items-center sm:justify-between rounded-2xl border p-3.5 sm:p-4 transition-all duration-300",
                  kyc?.status === "APPROVED" ? "border-emerald-500/20 bg-emerald-500/5" : kyc?.status === "REJECTED" ? "border-rose-500/20 bg-rose-500/5" : "border-amber-500/20 bg-amber-500/5"
                )}>
                  <div className="flex items-center gap-3">
                    <div className={cn(
                      "shrink-0 rounded-xl border p-2",
                      kyc?.status === "APPROVED" ? "border-emerald-500/20 bg-emerald-500/10 text-emerald-500" : kyc?.status === "REJECTED" ? "border-rose-500/20 bg-rose-500/10 text-rose-500" : "border-amber-500/20 bg-amber-500/10 text-amber-500"
                    )}>
                      <Shield className="size-4.5" />
                    </div>
                    <div>
                      <span className="block text-xs font-bold text-foreground">Identity Verification (KYC)</span>
                      <span className="text-[10px] font-medium text-muted-foreground">
                        {kyc?.status === "REJECTED" && kyc.rejection_reason ? `Rejected: ${kyc.rejection_reason}` : "Verify ID to unlock unlimited tasks & payouts"}
                      </span>
                    </div>
                  </div>

                  {kyc?.status === "APPROVED" ? (
                    <Badge className="h-6 gap-1.5 self-start sm:self-auto rounded-full border border-emerald-500/20 bg-emerald-500/10 px-2.5 text-[10px] font-bold text-emerald-600 dark:text-emerald-400">
                      <CheckCircle2 className="size-3.5" /> Verified
                    </Badge>
                  ) : kyc?.status === "PENDING" ? (
                    <Badge className="h-6 gap-1.5 self-start sm:self-auto rounded-full border border-amber-500/20 bg-amber-500/10 px-2.5 text-[10px] font-bold text-amber-600">
                      Under review
                    </Badge>
                  ) : (
                    <Button onClick={() => setIsKYCModalOpen(true)} size="sm" className="h-8 w-full sm:w-auto cursor-pointer rounded-xl border-0 bg-amber-500 px-4 text-xs font-bold text-white shadow-xs hover:bg-amber-600">
                      {kyc?.status === "REJECTED" ? "Resubmit verification" : "Start verification"}
                    </Button>
                  )}
                </div>
              </div>
            </Card>
          </TabsContent>

          {/* TAB 6: Notification Preferences */}
          <TabsContent value="preferences" className="mt-0 outline-hidden">
            <Card className="rounded-3xl border border-border/40 bg-card p-5.5 shadow-[0_4px_20px_-4px_rgba(0,0,0,0.05)]">
              <div className="mb-4 border-b border-border/40 pb-3">
                <h2 className="font-heading text-base font-extrabold text-foreground">Notification Settings</h2>
                <p className="text-[10px] font-semibold text-muted-foreground uppercase">Channel preferences by category</p>
              </div>

              <NotificationPreferencesGrid />
            </Card>
          </TabsContent>
        </Tabs>
      </motion.div>

      {/* Identity Verification KYC Modal */}
      <AnimatePresence>
        {isKYCModalOpen && (
          <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/60 p-4 backdrop-blur-sm">
            <motion.div
              initial={{ opacity: 0, scale: 0.95, y: 10 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.95, y: 10 }}
              className="relative w-full max-w-md max-h-[90vh] overflow-y-auto scrollbar-none space-y-5 rounded-3xl border border-border/60 bg-card p-5 sm:p-6 shadow-2xl"
            >
              <button onClick={() => setIsKYCModalOpen(false)} className="absolute top-4 right-4 cursor-pointer rounded-full border-0 p-2 text-muted-foreground transition-colors hover:bg-muted">
                <X className="size-4" />
              </button>

              <div className="space-y-1">
                <div className="inline-flex items-center gap-1.5 rounded-full border border-amber-500/20 bg-amber-500/10 px-2.5 py-0.5 text-xs font-bold text-amber-500">
                  <ShieldAlert className="size-3.5" /> KYC Verification
                </div>
                <h3 className="font-heading text-lg font-extrabold text-foreground">Verify Identity</h3>
                <p className="text-xs leading-relaxed text-muted-foreground">
                  Submit government identification to fully audit your workspace account and unlock large cash payouts.
                </p>
              </div>

              <form onSubmit={(e) => void handleKYCSubmit(e)} className="space-y-4 text-xs font-semibold">
                <div className="flex flex-col gap-1.5">
                  <Label className="font-bold text-foreground">Select Government ID Type</Label>
                  <select
                    value={kycIdType}
                    onChange={(e) => setKycIdType(e.target.value)}
                    className="h-11 w-full cursor-pointer rounded-2xl border border-border/40 bg-muted/40 px-3 text-xs font-semibold outline-hidden hover:bg-muted/60 focus:border-primary/50 focus:bg-background sm:text-sm dark:hover:bg-muted/30"
                  >
                    <option value="National Identity Card">National Identity Card (NIN)</option>
                    <option value="International Passport">International Passport</option>
                    <option value="Drivers License">Driver's License</option>
                    <option value="Voters Card">Voter's Card</option>
                  </select>
                </div>

                <div className="flex flex-col gap-1.5">
                  <Label className="font-bold text-foreground">Identification Reference Number</Label>
                  <Input
                    type="text"
                    value={kycIdNumber}
                    onChange={(e) => setKycIdNumber(e.target.value)}
                    placeholder="Enter document number (e.g. 12345678901)"
                    required
                    className="h-11 rounded-2xl border-border/60 bg-muted/30 font-mono text-xs font-semibold sm:text-sm"
                  />
                </div>

                <div className="flex flex-col gap-1.5">
                  <Label className="font-bold text-foreground">Upload Document</Label>
                  <input
                    type="file"
                    accept="image/jpeg,image/png,image/webp,application/pdf"
                    onChange={(e) => setKycFile(e.target.files?.[0] ?? null)}
                    required
                    className="text-[11px] text-foreground file:mr-3 file:rounded-xl file:border-0 file:bg-primary/10 file:px-3 file:py-1.5 file:text-xs file:font-bold file:text-primary"
                  />
                  <span className="block text-[10px] font-medium text-muted-foreground">
                    Your credentials will only be processed for security verification audits.
                  </span>
                </div>

                <div className="flex items-center justify-end gap-3 border-t border-border/40 pt-3.5">
                  <Button type="button" variant="outline" onClick={() => setIsKYCModalOpen(false)} className="h-10 cursor-pointer rounded-2xl border-border text-xs font-bold">
                    Cancel
                  </Button>
                  <Button type="submit" disabled={kycSubmitting} className="h-10 cursor-pointer gap-1.5 rounded-2xl border-0 bg-emerald-500 px-5 text-xs font-bold text-white shadow-md shadow-emerald-500/10 hover:bg-emerald-600">
                    {kycSubmitting ? (
                      <>
                        <CircleDashed className="size-4 animate-spin" /> Verifying...
                      </>
                    ) : (
                      <>
                        <Check className="size-4" /> Submit Verification
                      </>
                    )}
                  </Button>
                </div>
              </form>
            </motion.div>
          </div>
        )}
      </AnimatePresence>

      {/* Social verification code modal */}
      <AnimatePresence>
        {verificationModal && (
          <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/60 p-4 backdrop-blur-sm">
            <motion.div
              initial={{ opacity: 0, scale: 0.95, y: 10 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.95, y: 10 }}
              className="relative w-full max-w-sm space-y-5 rounded-3xl border border-border/60 bg-card p-5 sm:p-6 shadow-2xl"
            >
              <button onClick={() => setVerificationModal(null)} className="absolute top-4 right-4 cursor-pointer rounded-full border-0 p-2 text-muted-foreground transition-colors hover:bg-muted">
                <X className="size-4" />
              </button>

              <div className="space-y-1">
                <h3 className="font-heading text-lg font-extrabold text-foreground">Verify your account</h3>
                <p className="text-xs leading-relaxed text-muted-foreground">
                  Add this code to your {PLATFORMS.find((p) => p.value === verificationModal.account.platform)?.label} bio, then verify.
                </p>
              </div>

              <div className="flex items-center justify-between gap-3 rounded-xl border border-border/60 bg-muted/30 px-4 py-3">
                <span className="font-mono text-lg font-bold tracking-widest text-foreground">{verificationModal.code}</span>
                <button
                  type="button"
                  onClick={() => void navigator.clipboard.writeText(verificationModal.code).then(() => toast.success("Code copied"))}
                  className="cursor-pointer rounded-lg p-1.5 text-muted-foreground hover:bg-muted"
                >
                  <ClipboardCopy className="size-4" />
                </button>
              </div>

              <Button
                type="button"
                disabled={socialBusyPlatform === verificationModal.account.platform}
                onClick={() => void handleCheckVerification()}
                className="h-10 w-full cursor-pointer rounded-2xl font-bold"
              >
                {socialBusyPlatform === verificationModal.account.platform ? <Loader2 className="size-4 animate-spin" /> : "I've added the code — verify"}
              </Button>
            </motion.div>
          </div>
        )}
      </AnimatePresence>

      {/* 2FA setup / confirm / recovery / disable modals */}
      <AnimatePresence>
        {twoFactorModal && (
          <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/60 p-4 backdrop-blur-sm">
            <motion.div
              initial={{ opacity: 0, scale: 0.95, y: 10 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.95, y: 10 }}
              className="relative w-full max-w-sm space-y-5 rounded-3xl border border-border/60 bg-card p-5 sm:p-6 shadow-2xl"
            >
              <button
                onClick={() => {
                  setTwoFactorModal(null)
                  setTwoFactorSetup(null)
                  setTwoFactorCode("")
                  setDisablePassword("")
                }}
                className="absolute top-4 right-4 cursor-pointer rounded-full border-0 p-2 text-muted-foreground transition-colors hover:bg-muted"
              >
                <X className="size-4" />
              </button>

              {twoFactorModal === "setup" && twoFactorSetup && (
                <>
                  <div className="space-y-1">
                    <h3 className="font-heading text-lg font-extrabold text-foreground">Set up 2FA</h3>
                    <p className="text-xs leading-relaxed text-muted-foreground">
                      Add this key to your authenticator app (Google Authenticator, Authy, etc.), then enter the 6-digit code it generates.
                    </p>
                  </div>
                  <div className="flex items-center justify-between gap-3 rounded-xl border border-border/60 bg-muted/30 px-4 py-3">
                    <span className="break-all font-mono text-xs font-bold tracking-wide text-foreground">{twoFactorSetup.secret}</span>
                    <button
                      type="button"
                      onClick={() => void navigator.clipboard.writeText(twoFactorSetup.secret).then(() => toast.success("Secret copied"))}
                      className="shrink-0 cursor-pointer rounded-lg p-1.5 text-muted-foreground hover:bg-muted"
                    >
                      <ClipboardCopy className="size-4" />
                    </button>
                  </div>
                  <div className="flex flex-col gap-1.5">
                    <Label className="font-bold text-foreground">6-digit code</Label>
                    <Input value={twoFactorCode} onChange={(e) => setTwoFactorCode(e.target.value)} maxLength={10} placeholder="000000" className="h-11 rounded-2xl text-center font-mono text-lg tracking-widest" />
                  </div>
                  <Button disabled={twoFactorBusy} onClick={() => void handleConfirm2fa()} className="h-10 w-full cursor-pointer rounded-2xl font-bold">
                    {twoFactorBusy ? <Loader2 className="size-4 animate-spin" /> : "Confirm & enable"}
                  </Button>
                </>
              )}

              {twoFactorModal === "recovery" && (
                <>
                  <div className="space-y-1">
                    <h3 className="font-heading text-lg font-extrabold text-foreground">2FA enabled</h3>
                    <p className="text-xs leading-relaxed text-muted-foreground">
                      Save these recovery codes somewhere safe. Each can be used once if you lose access to your authenticator app.
                    </p>
                  </div>
                  <div className="grid grid-cols-2 gap-2 rounded-xl border border-border/60 bg-muted/30 p-3 font-mono text-xs">
                    {recoveryCodes.map((code) => (
                      <span key={code}>{code}</span>
                    ))}
                  </div>
                  <Button
                    onClick={() => {
                      setTwoFactorModal(null)
                      setTwoFactorSetup(null)
                    }}
                    className="h-10 w-full cursor-pointer rounded-2xl font-bold"
                  >
                    Done
                  </Button>
                </>
              )}

              {twoFactorModal === "disable" && (
                <>
                  <div className="space-y-1">
                    <h3 className="font-heading text-lg font-extrabold text-foreground">Disable 2FA</h3>
                    <p className="text-xs leading-relaxed text-muted-foreground">
                      Confirm your current password to disable two-factor authentication.
                    </p>
                  </div>
                  <div className="flex flex-col gap-1.5">
                    <Label className="font-bold text-foreground">Current password</Label>
                    <Input type="password" value={disablePassword} onChange={(e) => setDisablePassword(e.target.value)} className="h-11 rounded-2xl" />
                  </div>
                  <Button disabled={twoFactorBusy} variant="destructive" onClick={() => void handleDisable2fa()} className="h-10 w-full cursor-pointer rounded-2xl font-bold">
                    {twoFactorBusy ? <Loader2 className="size-4 animate-spin" /> : "Disable 2FA"}
                  </Button>
                </>
              )}
            </motion.div>
          </div>
        )}
      </AnimatePresence>
    </motion.div>
  )
}
