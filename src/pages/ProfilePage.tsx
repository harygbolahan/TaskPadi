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
  Sparkles,
  Mail,
  Clock,
  Globe,
  Phone,
  Key,
  Shield,
  Smartphone,
  Laptop,
  Trash2,
  Award,
  X,
} from "lucide-react"
import { motion, AnimatePresence, type Variants } from "framer-motion"

import { Avatar, AvatarFallback } from "@/components/ui/Avatar"
import { Badge } from "@/components/ui/Badge"
import { Button } from "@/components/ui/Button"
import { Card } from "@/components/ui/Card"
import { Input } from "@/components/ui/Input"
import { Label } from "@/components/ui/Label"
import { Switch } from "@/components/ui/Switch"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/Tabs"
import { BANK_ACCOUNTS } from "@/data/Withdrawals"
import {
  NOTIFICATION_PREFERENCES,
  PROFILE_INFO,
  SOCIAL_ACCOUNTS,
  VERIFICATION_STATUS,
} from "@/data/Profile"
import { cn } from "@/lib/utils"

const InstagramIcon = (props: React.SVGProps<SVGSVGElement>) => (
  <svg
    viewBox="0 0 24 24"
    fill="none"
    stroke="currentColor"
    strokeWidth="2"
    strokeLinecap="round"
    strokeLinejoin="round"
    className="size-4.5"
    {...props}
  >
    <rect width="20" height="20" x="2" y="2" rx="5" ry="5" />
    <path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z" />
    <line x1="17.5" x2="17.51" y1="6.5" y2="6.5" />
  </svg>
)

const TwitterIcon = (props: React.SVGProps<SVGSVGElement>) => (
  <svg
    viewBox="0 0 24 24"
    fill="none"
    stroke="currentColor"
    strokeWidth="2"
    strokeLinecap="round"
    strokeLinejoin="round"
    className="size-4.5"
    {...props}
  >
    <path d="M22 4s-.7 2.1-2 3.4c1.6 10-9.4 17.3-18 11.6 2.2.1 4.4-.6 6-2C3 15.5.5 9.6 3 5c2.2 2.6 5.6 4.1 9 4-.9-4.2 4-6.6 7-3.8 1.1 0 3-1.2 3-1.2z" />
  </svg>
)

const YoutubeIcon = (props: React.SVGProps<SVGSVGElement>) => (
  <svg
    viewBox="0 0 24 24"
    fill="none"
    stroke="currentColor"
    strokeWidth="2"
    strokeLinecap="round"
    strokeLinejoin="round"
    className="size-4.5"
    {...props}
  >
    <path d="M2.5 17a24.12 24.12 0 0 1 0-10 2 2 0 0 1 1.4-1.4 49.56 49.56 0 0 1 16.2 0A2 2 0 0 1 21.5 7a24.12 24.12 0 0 1 0 10 2 2 0 0 1-1.4 1.4 49.55 49.55 0 0 1-16.2 0A2 2 0 0 1 2.5 17z" />
    <polygon
      points="9.75 15.02 15.5 11.75 9.75 8.48 9.75 15.02"
      fill="currentColor"
    />
  </svg>
)

const TelegramIcon = (props: React.SVGProps<SVGSVGElement>) => (
  <svg
    viewBox="0 0 24 24"
    fill="none"
    stroke="currentColor"
    strokeWidth="2"
    strokeLinecap="round"
    strokeLinejoin="round"
    className="size-4.5"
    {...props}
  >
    <path d="m22 2-7 20-4-9-9-4Z" />
    <path d="M22 2 11 13" />
  </svg>
)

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

export function ProfilePage() {
  // Personal Info States
  const [profileData, setProfileData] = React.useState(PROFILE_INFO)
  const [fullName, setFullName] = React.useState(PROFILE_INFO.fullName)
  const [email, setEmail] = React.useState(PROFILE_INFO.email)
  const [phone, setPhone] = React.useState(PROFILE_INFO.phone)
  const [country, setCountry] = React.useState(PROFILE_INFO.country)

  // States for interactive panels
  const [socialAccounts, setSocialAccounts] = React.useState(SOCIAL_ACCOUNTS)
  const [verificationStatus, setVerificationStatus] =
    React.useState(VERIFICATION_STATUS)
  const [notificationPreferences, setNotificationPreferences] = React.useState(
    NOTIFICATION_PREFERENCES
  )

  // Security States
  const [twoFactorEnabled, setTwoFactorEnabled] = React.useState(false)
  const [copiedBankId, setCopiedBankId] = React.useState<string | null>(null)
  const [sessionsRevoked, setSessionsRevoked] = React.useState(false)

  // KYC Modal States
  const [isKYCModalOpen, setIsKYCModalOpen] = React.useState(false)
  const [kycIdType, setKycIdType] = React.useState("National Identity Card")
  const [kycIdNumber, setKycIdNumber] = React.useState("")
  const [kycSubmitting, setKycSubmitting] = React.useState(false)

  // Success Alert Toast State
  const [isSuccessAlertOpen, setIsSuccessAlertOpen] = React.useState(false)
  const [alertMessage, setAlertMessage] = React.useState(
    "Profile settings updated successfully!"
  )

  const handleSaveProfile = (e: React.FormEvent) => {
    e.preventDefault()
    setProfileData({ fullName, email, phone, country })
    setAlertMessage("Profile settings updated successfully!")
    setIsSuccessAlertOpen(true)
    setTimeout(() => setIsSuccessAlertOpen(false), 3000)
  }

  const handleToggleSocial = (id: string) => {
    setSocialAccounts((prev) =>
      prev.map((acc) => {
        if (acc.id === id) {
          const nowConnected = !acc.connected
          const handleText = nowConnected
            ? `@${fullName.toLowerCase().replace(/\s+/g, "")}`
            : ""

          setAlertMessage(
            nowConnected
              ? `Connected to ${acc.platform}!`
              : `Disconnected from ${acc.platform}.`
          )
          setIsSuccessAlertOpen(true)
          setTimeout(() => setIsSuccessAlertOpen(false), 2000)

          return {
            ...acc,
            connected: nowConnected,
            handle: handleText,
          }
        }
        return acc
      })
    )
  }

  const handleCopyBankAccount = (id: string, num: string) => {
    navigator.clipboard.writeText(num)
    setCopiedBankId(id)
    setTimeout(() => setCopiedBankId(null), 2000)
  }

  const handleRevokeSessions = () => {
    setSessionsRevoked(true)
    setAlertMessage("All other active sessions revoked.")
    setIsSuccessAlertOpen(true)
    setTimeout(() => setIsSuccessAlertOpen(false), 3000)
  }

  const handleKYCSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    if (!kycIdNumber.trim()) return

    setKycSubmitting(true)
    setTimeout(() => {
      setVerificationStatus((prev) => ({ ...prev, identity: true }))
      setKycSubmitting(false)
      setIsKYCModalOpen(false)
      setAlertMessage("Identity verified successfully!")
      setIsSuccessAlertOpen(true)
      setTimeout(() => setIsSuccessAlertOpen(false), 3000)
    }, 1500)
  }

  const getSocialIcon = (id: string) => {
    switch (id) {
      case "instagram":
        return InstagramIcon
      case "twitter":
        return TwitterIcon
      case "youtube":
        return YoutubeIcon
      default:
        return TelegramIcon
    }
  }

  const getPreferenceIcon = (id: string) => {
    switch (id) {
      case "new-tasks":
        return ShieldCheck
      case "withdrawals":
        return Landmark
      case "rewards":
        return Award
      case "promotions":
        return Sparkles
      default:
        return Bell
    }
  }

  return (
    <motion.div
      variants={containerVariants}
      initial="hidden"
      animate="show"
      className="mx-auto flex w-full max-w-4xl flex-col gap-4 p-4 sm:p-6 sm:gap-6"
    >
      {/* Floating Success Alert Toast */}
      <AnimatePresence>
        {isSuccessAlertOpen && (
          <motion.div
            initial={{ opacity: 0, y: -20, x: "-50%" }}
            animate={{ opacity: 1, y: 10, x: "-50%" }}
            exit={{ opacity: 0, y: -20, x: "-50%" }}
            className="fixed top-4 left-1/2 z-50 flex items-center gap-2 rounded-2xl border border-emerald-400/20 bg-emerald-500 px-4 py-2.5 text-xs font-bold text-white shadow-lg sm:text-sm"
          >
            <Check className="size-4 stroke-3" />
            <span>{alertMessage}</span>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Profile Header Banner */}
      <motion.div variants={itemVariants}>
        <div className="relative overflow-hidden rounded-2xl border border-primary/20 bg-linear-to-br from-neutral-950 via-neutral-900 to-emerald-950/40 p-4 text-white shadow-xl sm:rounded-3xl sm:p-6 sm:p-8">
          {/* Background Ambient Glows */}
          <div className="pointer-events-none absolute -top-10 -right-10 size-40 bg-primary/10 blur-3xl" />
          <div className="pointer-events-none absolute -bottom-10 -left-10 size-32 bg-emerald-500/10 blur-2xl" />

          <div className="relative z-10 flex flex-col justify-between gap-4 md:flex-row md:items-center sm:gap-6">
            <div className="flex flex-col items-center gap-3 text-center sm:flex-row sm:text-left sm:gap-4.5">
              <div className="group relative">
                <Avatar
                  size="lg"
                  className="size-16 border-2 border-primary/30 shadow-md transition-all duration-300 group-hover:border-primary sm:size-20"
                >
                  <AvatarFallback className="bg-primary/20 text-xl font-extrabold text-emerald-400">
                    JD
                  </AvatarFallback>
                </Avatar>
                <div
                  className="absolute right-0 bottom-0 flex size-5 items-center justify-center rounded-full border border-neutral-950 bg-emerald-500 text-white sm:size-5.5"
                  title="Verified Member"
                >
                  <CheckCircle2 className="size-3 fill-emerald-500 sm:size-3.5" />
                </div>
              </div>

              <div className="space-y-1">
                <div className="flex flex-wrap items-center justify-center gap-2 sm:justify-start">
                  <h1 className="font-heading text-lg font-extrabold tracking-tight text-white sm:text-xl sm:text-2xl">
                    {profileData.fullName}
                  </h1>
                  <Badge
                    variant="outline"
                    className="rounded-full border-emerald-500/30 bg-emerald-500/10 px-2.5 text-[9px] font-bold tracking-wider text-emerald-400 uppercase"
                  >
                    Pro Worker
                  </Badge>
                </div>
                <p className="text-[11px] font-medium text-slate-300 sm:text-xs sm:text-sm">
                  {profileData.email}
                </p>
                <div className="flex flex-wrap items-center justify-center gap-2.5 pt-0.5 text-[10px] font-semibold tracking-wider text-slate-400 uppercase sm:justify-start">
                  <span className="flex items-center gap-1">
                    <Globe className="size-3" /> {profileData.country}
                  </span>
                  <span>•</span>
                  <span>Joined Jan 2026</span>
                </div>
              </div>
            </div>

            {/* Guild Metrics Summary inside Header */}
            <div className="grid shrink-0 grid-cols-2 gap-2 rounded-xl border border-white/10 bg-white/5 p-2.5 backdrop-blur-md sm:rounded-2xl sm:min-w-55 sm:p-3">
              <div className="border-r border-white/10 p-1 text-center sm:p-1.5">
                <span className="block text-[8px] font-bold tracking-widest text-slate-400 uppercase sm:text-[9px]">
                  Guild Level
                </span>
                <span className="mt-0.5 font-heading text-xs font-extrabold text-white sm:text-sm">
                  Level 12
                </span>
              </div>
              <div className="p-1 text-center sm:p-1.5">
                <span className="block text-[9px] font-bold tracking-widest text-emerald-400 uppercase">
                  Tier Status
                </span>
                <span className="mt-0.5 font-heading text-xs font-extrabold text-emerald-400 sm:text-sm">
                  Elite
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
            <TabsTrigger
              value="personal"
              className="h-9.5 w-full cursor-pointer gap-1.5 rounded-lg px-2.5 text-xs font-bold sm:h-10 sm:rounded-xl md:w-auto md:px-4"
            >
              <User className="size-3.5" /> Personal info
            </TabsTrigger>
            <TabsTrigger
              value="security"
              className="h-9.5 w-full cursor-pointer gap-1.5 rounded-lg px-2.5 text-xs font-bold sm:h-10 sm:rounded-xl md:w-auto md:px-4"
            >
              <Lock className="size-3.5" /> Security
            </TabsTrigger>
            <TabsTrigger
              value="bank"
              className="h-9.5 w-full cursor-pointer gap-1.5 rounded-lg px-2.5 text-xs font-bold sm:h-10 sm:rounded-xl md:w-auto md:px-4"
            >
              <Landmark className="size-3.5" /> Bank accounts
            </TabsTrigger>
            <TabsTrigger
              value="social"
              className="h-9.5 w-full cursor-pointer gap-1.5 rounded-lg px-2.5 text-xs font-bold sm:h-10 sm:rounded-xl md:w-auto md:px-4"
            >
              <Share2 className="size-3.5" /> Social accounts
            </TabsTrigger>
            <TabsTrigger
              value="verification"
              className="h-9.5 w-full cursor-pointer gap-1.5 rounded-lg px-2.5 text-xs font-bold sm:h-10 sm:rounded-xl md:w-auto md:px-4"
            >
              <ShieldCheck className="size-3.5" /> Verification
            </TabsTrigger>
            <TabsTrigger
              value="preferences"
              className="h-9.5 w-full cursor-pointer gap-1.5 rounded-lg px-2.5 text-xs font-bold sm:h-10 sm:rounded-xl md:w-auto md:px-4"
            >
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

              <form
                className="grid grid-cols-1 gap-3 sm:gap-4 sm:grid-cols-2"
                onSubmit={handleSaveProfile}
              >
                <div className="flex flex-col gap-1.5 text-xs">
                  <Label
                    htmlFor="full-name"
                    className="flex items-center gap-1 font-bold text-foreground"
                  >
                    <User className="size-3 text-primary" /> Full Name
                  </Label>
                  <Input
                    id="full-name"
                    value={fullName}
                    onChange={(e) => setFullName(e.target.value)}
                    className="h-10 rounded-xl border-0 bg-muted/40 text-[11px] font-semibold focus-visible:ring-2 focus-visible:ring-primary/20 sm:h-11 sm:rounded-2xl sm:text-xs sm:text-sm"
                  />
                </div>

                <div className="flex flex-col gap-1.5 text-xs">
                  <Label
                    htmlFor="email"
                    className="flex items-center gap-1 font-bold text-foreground"
                  >
                    <Mail className="size-3 text-primary" /> Email Address
                  </Label>
                  <Input
                    id="email"
                    type="email"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    className="h-10 rounded-xl border-0 bg-muted/40 text-[11px] font-semibold focus-visible:ring-2 focus-visible:ring-primary/20 sm:h-11 sm:rounded-2xl sm:text-xs sm:text-sm"
                  />
                </div>

                <div className="flex flex-col gap-1.5 text-xs">
                  <Label
                    htmlFor="phone"
                    className="flex items-center gap-1 font-bold text-foreground"
                  >
                    <Phone className="size-3 text-primary" /> Phone Number
                  </Label>
                  <Input
                    id="phone"
                    value={phone}
                    onChange={(e) => setPhone(e.target.value)}
                    className="h-10 rounded-xl border-0 bg-muted/40 text-[11px] font-semibold focus-visible:ring-2 focus-visible:ring-primary/20 sm:h-11 sm:rounded-2xl sm:text-xs sm:text-sm"
                  />
                </div>

                <div className="flex flex-col gap-1.5 text-xs">
                  <Label
                    htmlFor="country"
                    className="flex items-center gap-1 font-bold text-foreground"
                  >
                    <Globe className="size-3 text-primary" /> Country
                  </Label>
                  <Input
                    id="country"
                    value={country}
                    onChange={(e) => setCountry(e.target.value)}
                    className="h-10 rounded-xl border-0 bg-muted/40 text-[11px] font-semibold focus-visible:ring-2 focus-visible:ring-primary/20 sm:h-11 sm:rounded-2xl sm:text-xs sm:text-sm"
                  />
                </div>

                <div className="pt-2 sm:col-span-2">
                  <Button
                    type="submit"
                    className="h-10 w-full sm:w-auto cursor-pointer gap-2 rounded-xl px-4 font-bold shadow-md shadow-primary/10 sm:h-11 sm:rounded-2xl sm:px-5"
                  >
                    <CheckCircle2 className="size-3.5 sm:size-4" /> Save Changes
                  </Button>
                </div>
              </form>
            </Card>
          </TabsContent>

          {/* TAB 2: Security */}
          <TabsContent value="security" className="mt-0 outline-hidden">
            <div className="grid w-full grid-cols-1 gap-4 md:grid-cols-2 sm:gap-5">
              {/* Credentials Card */}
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
                  <div className="mt-4 flex items-center gap-2 rounded-xl border border-border/40 bg-muted/30 p-2 text-xs font-medium text-muted-foreground sm:p-2.5">
                    <Clock className="size-3.5 text-primary" />
                    <span>Password updated 21 days ago</span>
                  </div>
                </div>

                <div className="mt-6">
                  <Button
                    variant="outline"
                    className="h-9 w-full cursor-pointer rounded-xl border-border text-[10px] font-bold sm:h-10 sm:rounded-2xl sm:text-xs"
                    render={<Link to="/change-password" />}
                  >
                    Change Password
                  </Button>
                </div>
              </Card>

              {/* MFA Card */}
              <Card className="flex flex-col justify-between rounded-2xl border border-border/40 bg-card p-4 shadow-[0_4px_20px_-4px_rgba(0,0,0,0.05)] sm:rounded-3xl sm:p-5.5">
                <div>
                  <div className="mb-3 flex items-center justify-between border-b border-border/40 pb-2 sm:mb-4 sm:pb-3">
                    <div>
                      <h2 className="flex items-center gap-1.5 font-heading text-base font-extrabold text-foreground">
                        <Shield className="size-4.5 text-primary" /> 2FA
                        Protection
                      </h2>
                      <p className="text-[10px] font-semibold text-muted-foreground uppercase">
                        Multi-factor accounts
                      </p>
                    </div>
                    <Badge
                      variant={twoFactorEnabled ? "default" : "outline"}
                      className={cn(
                        "h-5.5 rounded-full px-2 text-[9px] font-bold uppercase",
                        twoFactorEnabled
                          ? "border border-emerald-500/20 bg-emerald-500/10 text-emerald-600 dark:text-emerald-400"
                          : "border-amber-500/20 bg-amber-500/5 text-amber-500"
                      )}
                    >
                      {twoFactorEnabled ? "Active" : "Inactive"}
                    </Badge>
                  </div>
                  <p className="text-xs leading-relaxed text-muted-foreground">
                    Add an extra verification step. When completing high-tier
                    payouts or logins, you will verify your account with a
                    secondary code.
                  </p>
                </div>

                <div className="mt-6">
                  <Button
                    onClick={() => {
                      setTwoFactorEnabled(!twoFactorEnabled)
                      setAlertMessage(
                        twoFactorEnabled
                          ? "Two-Factor authentication disabled."
                          : "Two-Factor authentication activated!"
                      )
                      setIsSuccessAlertOpen(true)
                      setTimeout(() => setIsSuccessAlertOpen(false), 3000)
                    }}
                    variant={twoFactorEnabled ? "destructive" : "default"}
                    className={cn(
                      "h-9 w-full cursor-pointer rounded-xl border-0 text-[10px] font-bold sm:h-10 sm:rounded-2xl sm:text-xs",
                      twoFactorEnabled
                        ? "bg-rose-500/10 text-rose-600 hover:bg-rose-500/20 dark:text-rose-400"
                        : ""
                    )}
                  >
                    {twoFactorEnabled
                      ? "Disable 2-Factor Auth"
                      : "Enable 2-Factor Auth"}
                  </Button>
                </div>
              </Card>

              {/* Active Sessions Card (Full Width) */}
              <Card className="col-span-1 rounded-2xl border border-border/40 bg-card p-4 shadow-[0_4px_20px_-4px_rgba(0,0,0,0.05)] md:col-span-2 sm:rounded-3xl sm:p-5.5">
                <div className="mb-4 flex items-center justify-between border-b border-border/40 pb-3">
                  <div>
                    <h2 className="flex items-center gap-1.5 font-heading text-base font-extrabold text-foreground">
                      <Laptop className="size-4.5 text-primary" /> Active
                      Sessions
                    </h2>
                    <p className="text-[10px] font-semibold text-muted-foreground uppercase">
                      Logged-in Devices
                    </p>
                  </div>
                  {!sessionsRevoked && (
                    <button
                      onClick={handleRevokeSessions}
                      className="flex cursor-pointer items-center gap-1 text-xs font-bold text-rose-500 hover:text-rose-600"
                    >
                      <Trash2 className="size-3.5" /> Revoke other sessions
                    </button>
                  )}
                </div>

                <div className="flex flex-col gap-2.5 sm:gap-3">
                  {/* Session 1 */}
                  <div className="flex items-center justify-between rounded-xl border border-border/40 bg-muted/40 p-2.5 sm:rounded-2xl sm:p-3">
                    <div className="flex items-center gap-3">
                      <div className="rounded-lg border border-primary/20 bg-primary/10 p-1.5 text-primary sm:rounded-xl sm:p-2">
                        <Laptop className="size-3.5 sm:size-4" />
                      </div>
                      <div>
                        <span className="block text-xs font-bold text-foreground">
                          Windows OS • Chrome Browser
                        </span>
                        <span className="block text-[10px] text-muted-foreground">
                          Location: Nigeria • IP: 197.210.8.223
                        </span>
                      </div>
                    </div>
                    <Badge className="h-5.5 rounded-full border border-emerald-500/20 bg-emerald-500/10 px-2 text-[9px] font-bold text-emerald-600 dark:text-emerald-400">
                      Current Session
                    </Badge>
                  </div>

                  {/* Session 2 */}
                  {!sessionsRevoked && (
                    <div className="flex items-center justify-between rounded-xl border border-border/30 bg-muted/20 p-2.5 opacity-75 sm:rounded-2xl sm:p-3">
                      <div className="flex items-center gap-3">
                        <div className="rounded-lg border border-border bg-muted p-1.5 text-muted-foreground sm:rounded-xl sm:p-2">
                          <Smartphone className="size-3.5 sm:size-4" />
                        </div>
                        <div>
                          <span className="block text-xs font-bold text-foreground">
                            iPhone 15 Pro • Safari Browser
                          </span>
                          <span className="block text-[10px] text-muted-foreground">
                            Location: Lagos, Nigeria • IP: 102.89.2.105
                          </span>
                        </div>
                      </div>
                      <span className="text-[10px] font-semibold text-muted-foreground">
                        2 hours ago
                      </span>
                    </div>
                  )}
                </div>
              </Card>
            </div>
          </TabsContent>

          {/* TAB 3: Bank Accounts */}
          <TabsContent value="bank" className="mt-0 outline-hidden">
            <Card className="rounded-2xl border border-border/40 bg-card p-4 shadow-[0_4px_20px_-4px_rgba(0,0,0,0.05)] sm:rounded-3xl sm:p-5.5">
              <div className="mb-3 flex items-center justify-between border-b border-border/40 pb-2 sm:mb-4 sm:pb-3">
                <div>
                  <h2 className="font-heading text-base font-extrabold text-foreground">
                    Linked Accounts
                  </h2>
                  <p className="text-[10px] font-semibold text-muted-foreground uppercase">
                    Primary payout banks
                  </p>
                </div>
                <Link to="/withdrawals">
                  <Button
                    size="sm"
                    variant="outline"
                    className="h-8 cursor-pointer gap-1 rounded-xl border-border px-3 text-[10px] font-bold sm:h-9 sm:rounded-2xl sm:px-4 sm:text-xs"
                  >
                    <Plus className="size-3 sm:size-3.5" /> Link New Bank
                  </Button>
                </Link>
              </div>

              <div className="grid grid-cols-1 gap-3 md:grid-cols-2 sm:gap-4">
                {BANK_ACCOUNTS.map((account) => (
                  <div
                    key={account.id}
                    className="group relative flex flex-col justify-between rounded-xl border border-border/60 bg-muted/20 p-3 transition-all duration-300 hover:border-primary/40 hover:shadow-xs sm:rounded-2xl sm:p-4"
                  >
                    <div className="flex items-start justify-between gap-3">
                      <div className="flex items-center gap-2 sm:gap-2.5">
                        <div className="rounded-lg border border-primary/20 bg-primary/10 p-2 text-primary sm:rounded-xl sm:p-2.5">
                          <Landmark className="size-3.5 sm:size-4" />
                        </div>
                        <div>
                          <span className="block font-heading text-xs font-extrabold text-foreground sm:text-sm">
                            {account.bankName}
                          </span>
                          <span className="block text-[10px] text-muted-foreground">
                            {account.accountName}
                          </span>
                        </div>
                      </div>

                      {account.isDefault && (
                        <Badge className="h-5.5 rounded-full border border-emerald-500/20 bg-emerald-500/10 px-2 text-[9px] font-bold text-emerald-600 dark:text-emerald-400">
                          Primary
                        </Badge>
                      )}
                    </div>

                    <div className="mt-4 flex items-center justify-between border-t border-border/40 pt-2.5 sm:mt-5 sm:pt-3">
                      <div>
                        <span className="block text-[9px] font-bold text-muted-foreground uppercase">
                          Account Number
                        </span>
                        <span className="font-mono text-xs font-bold text-foreground">
                          {account.accountNumber}
                        </span>
                      </div>

                      <button
                        onClick={() =>
                          handleCopyBankAccount(
                            account.id,
                            account.accountNumber
                          )
                        }
                        className="cursor-pointer rounded-lg border border-border bg-muted/80 p-1 text-muted-foreground transition-all hover:bg-primary hover:text-primary-foreground sm:rounded-xl sm:p-1.5"
                        title="Copy account number"
                      >
                        {copiedBankId === account.id ? (
                          <Check className="size-3.5 text-emerald-500 group-hover:text-emerald-400" />
                        ) : (
                          <Copy className="size-3 sm:size-3.5" />
                        )}
                      </button>
                    </div>
                  </div>
                ))}
              </div>
            </Card>
          </TabsContent>

          {/* TAB 4: Social Accounts */}
          <TabsContent value="social" className="mt-0 outline-hidden">
            <Card className="rounded-2xl border border-border/40 bg-card p-4 shadow-[0_4px_20px_-4px_rgba(0,0,0,0.05)] sm:rounded-3xl sm:p-5.5">
              <div className="mb-3 border-b border-border/40 pb-2 sm:mb-4 sm:pb-3">
                <h2 className="font-heading text-base font-extrabold text-foreground">
                  Linked Social Media
                </h2>
                <p className="text-[10px] font-semibold text-muted-foreground uppercase">
                  Task Verification Sources
                </p>
              </div>

              <div className="grid grid-cols-1 gap-3 sm:gap-4 sm:grid-cols-2">
                {socialAccounts.map((account) => {
                  const PlatformIcon = getSocialIcon(account.id)
                  return (
                    <div
                      key={account.id}
                      className={cn(
                        "flex items-center justify-between rounded-xl border p-3 transition-all duration-300 sm:rounded-2xl sm:p-4",
                        account.connected
                          ? "border-primary/20 bg-primary/5 hover:border-primary/30"
                          : "border-border/50 bg-muted/30 hover:border-border"
                      )}
                    >
                      <div className="flex items-center gap-2.5 sm:gap-3">
                        <div
                          className={cn(
                            "flex items-center justify-center rounded-lg border p-2 shadow-2xs sm:rounded-xl sm:p-2.5",
                            account.connected
                              ? "border-primary/20 bg-primary/10 text-primary"
                              : "border-border bg-muted text-muted-foreground/60"
                          )}
                        >
                          <PlatformIcon className="size-4 sm:size-4.5" />
                        </div>
                        <div>
                          <span className="block text-xs font-bold text-foreground">
                            {account.platform}
                          </span>
                          <span
                            className={cn(
                              "block text-[10px] font-semibold",
                              account.connected
                                ? "text-primary"
                                : "text-muted-foreground/60"
                            )}
                          >
                            {account.connected
                              ? account.handle
                              : "Not connected"}
                          </span>
                        </div>
                      </div>

                      <Button
                        size="sm"
                        variant={account.connected ? "outline" : "default"}
                        onClick={() => handleToggleSocial(account.id)}
                        className={cn(
                          "h-8 cursor-pointer rounded-lg border-border px-3 text-[10px] font-bold transition-all duration-200 sm:h-8 sm:rounded-xl sm:px-3.5 sm:text-xs",
                          account.connected
                            ? "hover:border-rose-500 hover:bg-rose-500 hover:text-white"
                            : ""
                        )}
                      >
                        {account.connected ? "Disconnect" : "Connect"}
                      </Button>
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
                <h2 className="font-heading text-base font-extrabold text-foreground">
                  Verification Guild Checklist
                </h2>
                <p className="text-[10px] font-semibold text-muted-foreground uppercase">
                  Account trust tiers
                </p>
              </div>

              <div className="flex flex-col gap-3">
                {/* Email Verification Card */}
                <div className="flex flex-col gap-2.5 sm:flex-row sm:items-center sm:justify-between rounded-2xl border border-emerald-500/20 bg-emerald-500/5 p-3.5 sm:p-4 transition-all duration-300">
                  <div className="flex items-center gap-3">
                    <div className="shrink-0 rounded-xl border border-emerald-500/20 bg-emerald-500/10 p-2 text-emerald-500">
                      <Mail className="size-4.5" />
                    </div>
                    <div>
                      <span className="block text-xs font-bold text-foreground">
                        Email Verification
                      </span>
                      <span className="text-[10px] font-medium text-muted-foreground">
                        Verify account signup address
                      </span>
                    </div>
                  </div>
                  <Badge className="h-6 gap-1.5 self-start sm:self-auto rounded-full border border-emerald-500/20 bg-emerald-500/10 px-2.5 text-[10px] font-bold text-emerald-600 dark:text-emerald-400">
                    <CheckCircle2 className="size-3.5" /> Verified
                  </Badge>
                </div>

                {/* Phone Verification Card */}
                <div className="flex flex-col gap-2.5 sm:flex-row sm:items-center sm:justify-between rounded-2xl border border-emerald-500/20 bg-emerald-500/5 p-3.5 sm:p-4 transition-all duration-300">
                  <div className="flex items-center gap-3">
                    <div className="shrink-0 rounded-xl border border-emerald-500/20 bg-emerald-500/10 p-2 text-emerald-500">
                      <Phone className="size-4.5" />
                    </div>
                    <div>
                      <span className="block text-xs font-bold text-foreground">
                        Phone SMS Verification
                      </span>
                      <span className="text-[10px] font-medium text-muted-foreground">
                        Verify worker contact line
                      </span>
                    </div>
                  </div>
                  <Badge className="h-6 gap-1.5 self-start sm:self-auto rounded-full border border-emerald-500/20 bg-emerald-500/10 px-2.5 text-[10px] font-bold text-emerald-600 dark:text-emerald-400">
                    <CheckCircle2 className="size-3.5" /> Verified
                  </Badge>
                </div>

                {/* Identity verification KYC Card */}
                <div
                  className={cn(
                    "flex flex-col gap-2.5 sm:flex-row sm:items-center sm:justify-between rounded-2xl border p-3.5 sm:p-4 transition-all duration-300",
                    verificationStatus.identity
                      ? "border-emerald-500/20 bg-emerald-500/5"
                      : "border-amber-500/20 bg-amber-500/5"
                  )}
                >
                  <div className="flex items-center gap-3">
                    <div
                      className={cn(
                        "shrink-0 rounded-xl border p-2",
                        verificationStatus.identity
                          ? "border-emerald-500/20 bg-emerald-500/10 text-emerald-500"
                          : "border-amber-500/20 bg-amber-500/10 text-amber-500"
                      )}
                    >
                      <Shield className="size-4.5" />
                    </div>
                    <div>
                      <span className="block text-xs font-bold text-foreground">
                        Identity Verification (KYC)
                      </span>
                      <span className="text-[10px] font-medium text-muted-foreground">
                        Verify ID to unlock unlimited tasks & payouts
                      </span>
                    </div>
                  </div>

                  {verificationStatus.identity ? (
                    <Badge className="h-6 gap-1.5 self-start sm:self-auto rounded-full border border-emerald-500/20 bg-emerald-500/10 px-2.5 text-[10px] font-bold text-emerald-600 dark:text-emerald-400">
                      <CheckCircle2 className="size-3.5" /> Verified
                    </Badge>
                  ) : (
                    <Button
                      onClick={() => setIsKYCModalOpen(true)}
                      size="sm"
                      className="h-8 w-full sm:w-auto cursor-pointer rounded-xl border-0 bg-amber-500 px-4 text-xs font-bold text-white shadow-xs hover:bg-amber-600"
                    >
                      Start verification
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
                <h2 className="font-heading text-base font-extrabold text-foreground">
                  Notification Settings
                </h2>
                <p className="text-[10px] font-semibold text-muted-foreground uppercase">
                  Email & system channels
                </p>
              </div>

              <div className="flex flex-col gap-4.5">
                {notificationPreferences.map((pref) => {
                  const Icon = getPreferenceIcon(pref.id)
                  return (
                    <div
                      key={pref.id}
                      className="flex items-start justify-between gap-4 text-xs font-semibold text-foreground/90"
                    >
                      <div className="flex gap-3">
                        <div className="self-start rounded-xl border border-border/50 bg-muted/60 p-2.5 text-muted-foreground">
                          <Icon className="size-4 text-primary" />
                        </div>
                        <div className="space-y-0.5">
                          <Label
                            htmlFor={pref.id}
                            className="block cursor-pointer font-bold text-foreground"
                          >
                            {pref.label}
                          </Label>
                          <span className="block max-w-lg text-[10px] leading-relaxed font-medium text-muted-foreground">
                            {pref.description}
                          </span>
                        </div>
                      </div>
                      <Switch
                        id={pref.id}
                        defaultChecked={pref.enabled}
                        onCheckedChange={(checked) => {
                          setNotificationPreferences((prev) =>
                            prev.map((p) =>
                              p.id === pref.id ? { ...p, enabled: checked } : p
                            )
                          )
                          setAlertMessage(
                            `Preferences for "${pref.label}" updated.`
                          )
                          setIsSuccessAlertOpen(true)
                          setTimeout(() => setIsSuccessAlertOpen(false), 2000)
                        }}
                      />
                    </div>
                  )
                })}
              </div>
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
              {/* Close Modal */}
              <button
                onClick={() => setIsKYCModalOpen(false)}
                className="absolute top-4 right-4 cursor-pointer rounded-full border-0 p-2 text-muted-foreground transition-colors hover:bg-muted"
              >
                <X className="size-4" />
              </button>

              <div className="space-y-1">
                <div className="inline-flex items-center gap-1.5 rounded-full border border-amber-500/20 bg-amber-500/10 px-2.5 py-0.5 text-xs font-bold text-amber-500">
                  <ShieldAlert className="animate-pulse-subtle size-3.5" /> KYC
                  Verification Tiers
                </div>
                <h3 className="font-heading text-lg font-extrabold text-foreground">
                  Verify Identity
                </h3>
                <p className="text-xs leading-relaxed text-muted-foreground">
                  Submit government identification to fully audit your workspace
                  account and unlock large cash payouts.
                </p>
              </div>

              <form
                onSubmit={handleKYCSubmit}
                className="space-y-4 text-xs font-semibold"
              >
                {/* ID Type Select */}
                <div className="flex flex-col gap-1.5">
                  <Label className="font-bold text-foreground">
                    Select Government ID Type
                  </Label>
                  <select
                    value={kycIdType}
                    onChange={(e) => setKycIdType(e.target.value)}
                    className="h-11 w-full cursor-pointer rounded-2xl border border-border/40 bg-muted/40 px-3 text-xs font-semibold outline-hidden hover:bg-muted/60 focus:border-primary/50 focus:bg-background sm:text-sm dark:hover:bg-muted/30"
                  >
                    <option value="National Identity Card">
                      National Identity Card (NIN)
                    </option>
                    <option value="International Passport">
                      International Passport
                    </option>
                    <option value="Drivers License">Driver's License</option>
                    <option value="Voters Card">Voter's Card</option>
                  </select>
                </div>

                {/* ID Number input */}
                <div className="flex flex-col gap-1.5">
                  <Label className="font-bold text-foreground">
                    Identification Reference Number
                  </Label>
                  <Input
                    type="text"
                    value={kycIdNumber}
                    onChange={(e) => setKycIdNumber(e.target.value)}
                    placeholder="Enter document number (e.g. 12345678901)"
                    required
                    className="h-11 rounded-2xl border-border/60 bg-muted/30 font-mono text-xs font-semibold sm:text-sm"
                  />
                  <span className="block text-[10px] font-medium text-muted-foreground">
                    Your credentials will only be processed for security
                    verification audits.
                  </span>
                </div>

                {/* Actions */}
                <div className="flex items-center justify-end gap-3 border-t border-border/40 pt-3.5">
                  <Button
                    type="button"
                    variant="outline"
                    onClick={() => setIsKYCModalOpen(false)}
                    className="h-10 cursor-pointer rounded-2xl border-border text-xs font-bold"
                  >
                    Cancel
                  </Button>
                  <Button
                    type="submit"
                    disabled={kycSubmitting}
                    className="h-10 cursor-pointer gap-1.5 rounded-2xl border-0 bg-emerald-500 px-5 text-xs font-bold text-white shadow-md shadow-emerald-500/10 hover:bg-emerald-600"
                  >
                    {kycSubmitting ? (
                      <>
                        <CircleDashed className="size-4 animate-spin" />{" "}
                        Verifying...
                      </>
                    ) : (
                      <>
                        <Check className="size-4 stroke-3" /> Submit
                        Verification
                      </>
                    )}
                  </Button>
                </div>
              </form>
            </motion.div>
          </div>
        )}
      </AnimatePresence>
    </motion.div>
  )
}
