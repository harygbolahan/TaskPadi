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
  X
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
    <polygon points="9.75 15.02 15.5 11.75 9.75 8.48 9.75 15.02" fill="currentColor" />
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
  const [verificationStatus, setVerificationStatus] = React.useState(VERIFICATION_STATUS)
  const [notificationPreferences, setNotificationPreferences] = React.useState(NOTIFICATION_PREFERENCES)
  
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
  const [alertMessage, setAlertMessage] = React.useState("Profile settings updated successfully!")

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
          const handleText = nowConnected ? `@${fullName.toLowerCase().replace(/\s+/g, "")}` : ""
          
          setAlertMessage(nowConnected ? `Connected to ${acc.platform}!` : `Disconnected from ${acc.platform}.`)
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
      className="flex flex-col gap-6 p-4 sm:p-6 max-w-4xl mx-auto w-full"
    >
      {/* Floating Success Alert Toast */}
      <AnimatePresence>
        {isSuccessAlertOpen && (
          <motion.div
            initial={{ opacity: 0, y: -20, x: "-50%" }}
            animate={{ opacity: 1, y: 10, x: "-50%" }}
            exit={{ opacity: 0, y: -20, x: "-50%" }}
            className="fixed top-4 left-1/2 z-50 flex items-center gap-2 bg-emerald-500 text-white font-bold px-4 py-2.5 rounded-2xl shadow-lg border border-emerald-400/20 text-xs sm:text-sm"
          >
            <Check className="size-4 stroke-[3]" />
            <span>{alertMessage}</span>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Profile Header Banner */}
      <motion.div variants={itemVariants}>
        <div className="relative overflow-hidden rounded-3xl bg-gradient-to-br from-neutral-950 via-neutral-900 to-emerald-950/40 border border-primary/20 p-6 sm:p-8 text-white shadow-xl">
          {/* Background Ambient Glows */}
          <div className="absolute -right-10 -top-10 size-40 bg-primary/10 blur-3xl pointer-events-none" />
          <div className="absolute -left-10 -bottom-10 size-32 bg-emerald-500/10 blur-2xl pointer-events-none" />

          <div className="relative z-10 flex flex-col md:flex-row md:items-center justify-between gap-6">
            <div className="flex flex-col sm:flex-row items-center gap-4.5 text-center sm:text-left">
              <div className="relative group">
                <Avatar size="lg" className="size-20 border-2 border-primary/30 group-hover:border-primary transition-all duration-300 shadow-md">
                  <AvatarFallback className="bg-primary/20 text-emerald-400 font-extrabold text-xl">JD</AvatarFallback>
                </Avatar>
                <div className="absolute bottom-0 right-0 size-5.5 rounded-full bg-emerald-500 border border-neutral-950 flex items-center justify-center text-white" title="Verified Member">
                  <CheckCircle2 className="size-3.5 fill-emerald-500" />
                </div>
              </div>
              
              <div className="space-y-1">
                <div className="flex flex-wrap items-center justify-center sm:justify-start gap-2">
                  <h1 className="text-xl sm:text-2xl font-extrabold font-heading text-white tracking-tight">
                    {profileData.fullName}
                  </h1>
                  <Badge variant="outline" className="border-emerald-500/30 text-emerald-400 bg-emerald-500/10 rounded-full px-2.5 font-bold text-[9px] uppercase tracking-wider">
                    Pro Worker
                  </Badge>
                </div>
                <p className="text-xs sm:text-sm text-slate-300 font-medium">{profileData.email}</p>
                <div className="flex flex-wrap items-center justify-center sm:justify-start gap-2.5 text-[10px] text-slate-400 font-semibold uppercase tracking-wider pt-0.5">
                  <span className="flex items-center gap-1"><Globe className="size-3" /> {profileData.country}</span>
                  <span>•</span>
                  <span>Joined Jan 2026</span>
                </div>
              </div>
            </div>

            {/* Guild Metrics Summary inside Header */}
            <div className="grid grid-cols-2 gap-2 bg-white/5 backdrop-blur-md p-3 rounded-2xl border border-white/10 shrink-0 sm:min-w-[220px]">
              <div className="text-center p-1.5 border-r border-white/10">
                <span className="text-[9px] font-bold text-slate-400 uppercase tracking-widest block">Guild Level</span>
                <span className="text-sm font-extrabold text-white mt-0.5 font-heading">Level 12</span>
              </div>
              <div className="text-center p-1.5">
                <span className="text-[9px] font-bold text-emerald-400 uppercase tracking-widest block">Tier Status</span>
                <span className="text-sm font-extrabold text-emerald-400 mt-0.5 font-heading">Elite</span>
              </div>
            </div>
          </div>
        </div>
      </motion.div>

      {/* Profile Sections tabs */}
      <motion.div variants={itemVariants}>
        <Tabs defaultValue="personal" className="w-full flex flex-col gap-5">
          <TabsList className="bg-muted p-1 border border-border/40 rounded-2xl flex-wrap h-auto gap-1">
            <TabsTrigger value="personal" className="rounded-xl px-4 py-2 text-xs font-bold gap-1.5 cursor-pointer">
              <User className="size-3.5" /> Personal info
            </TabsTrigger>
            <TabsTrigger value="security" className="rounded-xl px-4 py-2 text-xs font-bold gap-1.5 cursor-pointer">
              <Lock className="size-3.5" /> Security
            </TabsTrigger>
            <TabsTrigger value="bank" className="rounded-xl px-4 py-2 text-xs font-bold gap-1.5 cursor-pointer">
              <Landmark className="size-3.5" /> Bank accounts
            </TabsTrigger>
            <TabsTrigger value="social" className="rounded-xl px-4 py-2 text-xs font-bold gap-1.5 cursor-pointer">
              <Share2 className="size-3.5" /> Social accounts
            </TabsTrigger>
            <TabsTrigger value="verification" className="rounded-xl px-4 py-2 text-xs font-bold gap-1.5 cursor-pointer">
              <ShieldCheck className="size-3.5" /> Verification
            </TabsTrigger>
            <TabsTrigger value="preferences" className="rounded-xl px-4 py-2 text-xs font-bold gap-1.5 cursor-pointer">
              <Bell className="size-3.5" /> Preferences
            </TabsTrigger>
          </TabsList>

          {/* TAB 1: Personal Info */}
          <TabsContent value="personal" className="mt-0 outline-hidden">
            <Card className="rounded-3xl border border-border/40 p-5.5 shadow-[0_4px_20px_-4px_rgba(0,0,0,0.05)] bg-card">
              <div className="border-b border-border/40 pb-3 mb-5">
                <h2 className="font-heading text-base font-extrabold text-foreground">Personal Information</h2>
                <p className="text-[10px] text-muted-foreground uppercase font-semibold">User identity profile</p>
              </div>

              <form className="grid grid-cols-1 gap-4 sm:grid-cols-2" onSubmit={handleSaveProfile}>
                <div className="flex flex-col gap-1.5 text-xs">
                  <Label htmlFor="full-name" className="font-bold text-foreground flex items-center gap-1"><User className="size-3 text-primary" /> Full Name</Label>
                  <Input
                    id="full-name"
                    value={fullName}
                    onChange={(e) => setFullName(e.target.value)}
                    className="h-11 rounded-2xl bg-muted/40 border-0 focus-visible:ring-2 focus-visible:ring-primary/20 text-xs sm:text-sm font-semibold"
                  />
                </div>
                
                <div className="flex flex-col gap-1.5 text-xs">
                  <Label htmlFor="email" className="font-bold text-foreground flex items-center gap-1"><Mail className="size-3 text-primary" /> Email Address</Label>
                  <Input
                    id="email"
                    type="email"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    className="h-11 rounded-2xl bg-muted/40 border-0 focus-visible:ring-2 focus-visible:ring-primary/20 text-xs sm:text-sm font-semibold"
                  />
                </div>
                
                <div className="flex flex-col gap-1.5 text-xs">
                  <Label htmlFor="phone" className="font-bold text-foreground flex items-center gap-1"><Phone className="size-3 text-primary" /> Phone Number</Label>
                  <Input
                    id="phone"
                    value={phone}
                    onChange={(e) => setPhone(e.target.value)}
                    className="h-11 rounded-2xl bg-muted/40 border-0 focus-visible:ring-2 focus-visible:ring-primary/20 text-xs sm:text-sm font-semibold"
                  />
                </div>
                
                <div className="flex flex-col gap-1.5 text-xs">
                  <Label htmlFor="country" className="font-bold text-foreground flex items-center gap-1"><Globe className="size-3 text-primary" /> Country</Label>
                  <Input
                    id="country"
                    value={country}
                    onChange={(e) => setCountry(e.target.value)}
                    className="h-11 rounded-2xl bg-muted/40 border-0 focus-visible:ring-2 focus-visible:ring-primary/20 text-xs sm:text-sm font-semibold"
                  />
                </div>

                <div className="pt-2 sm:col-span-2">
                  <Button type="submit" className="font-bold rounded-2xl px-5 h-11 shadow-md shadow-primary/10 gap-2 cursor-pointer">
                    <CheckCircle2 className="size-4" /> Save Changes
                  </Button>
                </div>
              </form>
            </Card>
          </TabsContent>

          {/* TAB 2: Security */}
          <TabsContent value="security" className="mt-0 outline-hidden">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-5 w-full">
              {/* Credentials Card */}
              <Card className="rounded-3xl border border-border/40 p-5.5 shadow-[0_4px_20px_-4px_rgba(0,0,0,0.05)] bg-card flex flex-col justify-between">
                <div>
                  <div className="border-b border-border/40 pb-3 mb-4">
                    <h2 className="font-heading text-base font-extrabold text-foreground flex items-center gap-1.5">
                      <Key className="size-4.5 text-primary" /> Credentials
                    </h2>
                    <p className="text-[10px] text-muted-foreground uppercase font-semibold">Password Management</p>
                  </div>
                  <p className="text-xs text-muted-foreground leading-relaxed">
                    Change your password frequently to protect your earnings. We suggest setting up a strong unique password.
                  </p>
                  <div className="mt-4 flex items-center gap-2 text-xs text-muted-foreground font-medium bg-muted/30 p-2.5 rounded-xl border border-border/40">
                    <Clock className="size-3.5 text-primary" />
                    <span>Password updated 21 days ago</span>
                  </div>
                </div>

                <div className="mt-6">
                  <Button variant="outline" className="rounded-2xl text-xs font-bold border-border cursor-pointer h-10 w-full" render={<Link to="/change-password" />}>
                    Change Password
                  </Button>
                </div>
              </Card>

              {/* MFA Card */}
              <Card className="rounded-3xl border border-border/40 p-5.5 shadow-[0_4px_20px_-4px_rgba(0,0,0,0.05)] bg-card flex flex-col justify-between">
                <div>
                  <div className="border-b border-border/40 pb-3 mb-4 flex items-center justify-between">
                    <div>
                      <h2 className="font-heading text-base font-extrabold text-foreground flex items-center gap-1.5">
                        <Shield className="size-4.5 text-primary" /> 2FA Protection
                      </h2>
                      <p className="text-[10px] text-muted-foreground uppercase font-semibold">Multi-factor accounts</p>
                    </div>
                    <Badge variant={twoFactorEnabled ? "default" : "outline"} className={cn("rounded-full font-bold text-[9px] uppercase px-2 h-5.5", twoFactorEnabled ? "bg-emerald-500/10 text-emerald-600 dark:text-emerald-400 border border-emerald-500/20" : "border-amber-500/20 text-amber-500 bg-amber-500/5")}>
                      {twoFactorEnabled ? "Active" : "Inactive"}
                    </Badge>
                  </div>
                  <p className="text-xs text-muted-foreground leading-relaxed">
                    Add an extra verification step. When completing high-tier payouts or logins, you will verify your account with a secondary code.
                  </p>
                </div>

                <div className="mt-6">
                  <Button
                    onClick={() => {
                      setTwoFactorEnabled(!twoFactorEnabled)
                      setAlertMessage(twoFactorEnabled ? "Two-Factor authentication disabled." : "Two-Factor authentication activated!")
                      setIsSuccessAlertOpen(true)
                      setTimeout(() => setIsSuccessAlertOpen(false), 3000)
                    }}
                    variant={twoFactorEnabled ? "destructive" : "default"}
                    className={cn("rounded-2xl text-xs font-bold border-0 cursor-pointer h-10 w-full", twoFactorEnabled ? "bg-rose-500/10 hover:bg-rose-500/20 text-rose-600 dark:text-rose-400" : "")}
                  >
                    {twoFactorEnabled ? "Disable 2-Factor Auth" : "Enable 2-Factor Auth"}
                  </Button>
                </div>
              </Card>

              {/* Active Sessions Card (Full Width) */}
              <Card className="rounded-3xl border border-border/40 p-5.5 shadow-[0_4px_20px_-4px_rgba(0,0,0,0.05)] bg-card col-span-1 md:col-span-2">
                <div className="border-b border-border/40 pb-3 mb-4 flex items-center justify-between">
                  <div>
                    <h2 className="font-heading text-base font-extrabold text-foreground flex items-center gap-1.5">
                      <Laptop className="size-4.5 text-primary" /> Active Sessions
                    </h2>
                    <p className="text-[10px] text-muted-foreground uppercase font-semibold">Logged-in Devices</p>
                  </div>
                  {!sessionsRevoked && (
                    <button
                      onClick={handleRevokeSessions}
                      className="text-xs font-bold text-rose-500 hover:text-rose-600 cursor-pointer flex items-center gap-1"
                    >
                      <Trash2 className="size-3.5" /> Revoke other sessions
                    </button>
                  )}
                </div>

                <div className="flex flex-col gap-3">
                  {/* Session 1 */}
                  <div className="flex items-center justify-between p-3 rounded-2xl bg-muted/40 border border-border/40">
                    <div className="flex items-center gap-3">
                      <div className="p-2 rounded-xl bg-primary/10 text-primary border border-primary/20">
                        <Laptop className="size-4" />
                      </div>
                      <div>
                        <span className="text-xs font-bold text-foreground block">Windows OS • Chrome Browser</span>
                        <span className="text-[10px] text-muted-foreground block">Location: Nigeria • IP: 197.210.8.223</span>
                      </div>
                    </div>
                    <Badge className="bg-emerald-500/10 border border-emerald-500/20 text-emerald-600 dark:text-emerald-400 rounded-full font-bold text-[9px] px-2 h-5.5">
                      Current Session
                    </Badge>
                  </div>

                  {/* Session 2 */}
                  {!sessionsRevoked && (
                    <div className="flex items-center justify-between p-3 rounded-2xl bg-muted/20 border border-border/30 opacity-75">
                      <div className="flex items-center gap-3">
                        <div className="p-2 rounded-xl bg-muted text-muted-foreground border border-border">
                          <Smartphone className="size-4" />
                        </div>
                        <div>
                          <span className="text-xs font-bold text-foreground block">iPhone 15 Pro • Safari Browser</span>
                          <span className="text-[10px] text-muted-foreground block">Location: Lagos, Nigeria • IP: 102.89.2.105</span>
                        </div>
                      </div>
                      <span className="text-[10px] text-muted-foreground font-semibold">2 hours ago</span>
                    </div>
                  )}
                </div>
              </Card>
            </div>
          </TabsContent>

          {/* TAB 3: Bank Accounts */}
          <TabsContent value="bank" className="mt-0 outline-hidden">
            <Card className="rounded-3xl border border-border/40 p-5.5 shadow-[0_4px_20px_-4px_rgba(0,0,0,0.05)] bg-card">
              <div className="border-b border-border/40 pb-3 mb-4 flex items-center justify-between">
                <div>
                  <h2 className="font-heading text-base font-extrabold text-foreground">Linked Accounts</h2>
                  <p className="text-[10px] text-muted-foreground uppercase font-semibold">Primary payout banks</p>
                </div>
                <Button size="sm" variant="outline" className="rounded-2xl text-xs font-bold gap-1 border-border cursor-pointer h-9 px-4" render={<Link to="/withdrawals" />}>
                  <Plus className="size-3.5" /> Link New Bank
                </Button>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                {BANK_ACCOUNTS.map((account) => (
                  <div
                    key={account.id}
                    className="flex flex-col justify-between p-4 rounded-2xl border border-border/60 bg-muted/20 hover:border-primary/40 hover:shadow-xs transition-all duration-300 relative group"
                  >
                    <div className="flex items-start justify-between gap-3">
                      <div className="flex items-center gap-2.5">
                        <div className="p-2.5 rounded-xl bg-primary/10 text-primary border border-primary/20">
                          <Landmark className="size-4" />
                        </div>
                        <div>
                          <span className="font-heading font-extrabold text-sm text-foreground block">{account.bankName}</span>
                          <span className="text-[10px] text-muted-foreground block">{account.accountName}</span>
                        </div>
                      </div>
                      
                      {account.isDefault && (
                        <Badge className="bg-emerald-500/10 border border-emerald-500/20 text-emerald-600 dark:text-emerald-400 rounded-full font-bold text-[9px] px-2 h-5.5">
                          Primary
                        </Badge>
                      )}
                    </div>

                    <div className="mt-5 pt-3 border-t border-border/40 flex items-center justify-between">
                      <div>
                        <span className="text-[9px] text-muted-foreground font-bold uppercase block">Account Number</span>
                        <span className="text-xs font-mono font-bold text-foreground">{account.accountNumber}</span>
                      </div>

                      <button
                        onClick={() => handleCopyBankAccount(account.id, account.accountNumber)}
                        className="p-1.5 rounded-xl bg-muted/80 hover:bg-primary hover:text-primary-foreground border border-border text-muted-foreground transition-all cursor-pointer"
                        title="Copy account number"
                      >
                        {copiedBankId === account.id ? (
                          <Check className="size-3.5 text-emerald-500 group-hover:text-emerald-400" />
                        ) : (
                          <Copy className="size-3.5" />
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
            <Card className="rounded-3xl border border-border/40 p-5.5 shadow-[0_4px_20px_-4px_rgba(0,0,0,0.05)] bg-card">
              <div className="border-b border-border/40 pb-3 mb-4">
                <h2 className="font-heading text-base font-extrabold text-foreground">Linked Social Media</h2>
                <p className="text-[10px] text-muted-foreground uppercase font-semibold">Task Verification Sources</p>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                {socialAccounts.map((account) => {
                  const PlatformIcon = getSocialIcon(account.id)
                  return (
                    <div
                      key={account.id}
                      className={cn(
                        "flex items-center justify-between p-4 rounded-2xl border transition-all duration-300",
                        account.connected
                          ? "bg-primary/5 border-primary/20 hover:border-primary/30"
                          : "bg-muted/30 border-border/50 hover:border-border"
                      )}
                    >
                      <div className="flex items-center gap-3">
                        <div className={cn(
                          "p-2.5 rounded-xl border flex items-center justify-center shadow-2xs",
                          account.connected
                            ? "bg-primary/10 text-primary border-primary/20"
                            : "bg-muted text-muted-foreground/60 border-border"
                        )}>
                          <PlatformIcon className="size-4.5" />
                        </div>
                        <div>
                          <span className="text-xs font-bold text-foreground block">{account.platform}</span>
                          <span className={cn(
                            "text-[10px] block font-semibold",
                            account.connected ? "text-primary" : "text-muted-foreground/60"
                          )}>
                            {account.connected ? account.handle : "Not connected"}
                          </span>
                        </div>
                      </div>

                      <Button
                        size="sm"
                        variant={account.connected ? "outline" : "default"}
                        onClick={() => handleToggleSocial(account.id)}
                        className={cn(
                          "rounded-xl font-bold text-xs h-8 px-3.5 border-border cursor-pointer transition-all duration-200",
                          account.connected ? "hover:bg-rose-500 hover:text-white hover:border-rose-500" : ""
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
            <Card className="rounded-3xl border border-border/40 p-5.5 shadow-[0_4px_20px_-4px_rgba(0,0,0,0.05)] bg-card">
              <div className="border-b border-border/40 pb-3 mb-4">
                <h2 className="font-heading text-base font-extrabold text-foreground">Verification Guild Checklist</h2>
                <p className="text-[10px] text-muted-foreground uppercase font-semibold">Account trust tiers</p>
              </div>

              <div className="flex flex-col gap-3">
                {/* Email Verification Card */}
                <div className="flex items-center justify-between p-4 rounded-2xl border border-emerald-500/20 bg-emerald-500/5 transition-all duration-300">
                  <div className="flex items-center gap-3">
                    <div className="p-2 rounded-xl bg-emerald-500/10 text-emerald-500 border border-emerald-500/20">
                      <Mail className="size-4.5" />
                    </div>
                    <div>
                      <span className="text-xs font-bold text-foreground block">Email Verification</span>
                      <span className="text-[10px] text-muted-foreground font-medium">Verify account signup address</span>
                    </div>
                  </div>
                  <Badge className="bg-emerald-500/10 border border-emerald-500/20 text-emerald-600 dark:text-emerald-400 rounded-full font-bold text-[10px] gap-1.5 h-6 px-2.5">
                    <CheckCircle2 className="size-3.5" /> Verified
                  </Badge>
                </div>

                {/* Phone Verification Card */}
                <div className="flex items-center justify-between p-4 rounded-2xl border border-emerald-500/20 bg-emerald-500/5 transition-all duration-300">
                  <div className="flex items-center gap-3">
                    <div className="p-2 rounded-xl bg-emerald-500/10 text-emerald-500 border border-emerald-500/20">
                      <Phone className="size-4.5" />
                    </div>
                    <div>
                      <span className="text-xs font-bold text-foreground block">Phone SMS Verification</span>
                      <span className="text-[10px] text-muted-foreground font-medium">Verify worker contact line</span>
                    </div>
                  </div>
                  <Badge className="bg-emerald-500/10 border border-emerald-500/20 text-emerald-600 dark:text-emerald-400 rounded-full font-bold text-[10px] gap-1.5 h-6 px-2.5">
                    <CheckCircle2 className="size-3.5" /> Verified
                  </Badge>
                </div>

                {/* Identity verification KYC Card */}
                <div className={cn(
                  "flex items-center justify-between p-4 rounded-2xl border transition-all duration-300",
                  verificationStatus.identity
                    ? "border-emerald-500/20 bg-emerald-500/5"
                    : "border-amber-500/20 bg-amber-500/5"
                )}>
                  <div className="flex items-center gap-3">
                    <div className={cn(
                      "p-2 rounded-xl border",
                      verificationStatus.identity
                        ? "bg-emerald-500/10 text-emerald-500 border-emerald-500/20"
                        : "bg-amber-500/10 text-amber-500 border-amber-500/20"
                    )}>
                      <Shield className="size-4.5" />
                    </div>
                    <div>
                      <span className="text-xs font-bold text-foreground block">Identity Verification (KYC)</span>
                      <span className="text-[10px] text-muted-foreground font-medium">Verify ID to unlock unlimited tasks & payouts</span>
                    </div>
                  </div>

                  {verificationStatus.identity ? (
                    <Badge className="bg-emerald-500/10 border border-emerald-500/20 text-emerald-600 dark:text-emerald-400 rounded-full font-bold text-[10px] gap-1.5 h-6 px-2.5">
                      <CheckCircle2 className="size-3.5" /> Verified
                    </Badge>
                  ) : (
                    <Button
                      onClick={() => setIsKYCModalOpen(true)}
                      size="sm"
                      className="rounded-xl font-bold text-xs h-8 px-4 border-0 cursor-pointer shadow-xs bg-amber-500 hover:bg-amber-600 text-white"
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
            <Card className="rounded-3xl border border-border/40 p-5.5 shadow-[0_4px_20px_-4px_rgba(0,0,0,0.05)] bg-card">
              <div className="border-b border-border/40 pb-3 mb-4">
                <h2 className="font-heading text-base font-extrabold text-foreground">Notification Settings</h2>
                <p className="text-[10px] text-muted-foreground uppercase font-semibold">Email & system channels</p>
              </div>

              <div className="flex flex-col gap-4.5">
                {notificationPreferences.map((pref) => {
                  const Icon = getPreferenceIcon(pref.id)
                  return (
                    <div key={pref.id} className="flex items-start justify-between gap-4 text-xs font-semibold text-foreground/90">
                      <div className="flex gap-3">
                        <div className="p-2.5 rounded-xl bg-muted/60 border border-border/50 text-muted-foreground self-start">
                          <Icon className="size-4 text-primary" />
                        </div>
                        <div className="space-y-0.5">
                          <Label htmlFor={pref.id} className="font-bold text-foreground cursor-pointer block">{pref.label}</Label>
                          <span className="text-[10px] text-muted-foreground block font-medium leading-relaxed max-w-lg">{pref.description}</span>
                        </div>
                      </div>
                      <Switch
                        id={pref.id}
                        defaultChecked={pref.enabled}
                        onCheckedChange={(checked) => {
                          setNotificationPreferences((prev) =>
                            prev.map((p) => (p.id === pref.id ? { ...p, enabled: checked } : p))
                          )
                          setAlertMessage(`Preferences for "${pref.label}" updated.`)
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
          <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/60 backdrop-blur-sm">
            <motion.div
              initial={{ opacity: 0, scale: 0.95, y: 10 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.95, y: 10 }}
              className="bg-card border border-border/60 rounded-3xl p-6 max-w-md w-full shadow-2xl space-y-5 relative"
            >
              {/* Close Modal */}
              <button
                onClick={() => setIsKYCModalOpen(false)}
                className="absolute right-4 top-4 p-2 rounded-full hover:bg-muted text-muted-foreground transition-colors cursor-pointer border-0"
              >
                <X className="size-4" />
              </button>

              <div className="space-y-1">
                <div className="inline-flex items-center gap-1.5 px-2.5 py-0.5 rounded-full bg-amber-500/10 text-amber-500 text-xs font-bold border border-amber-500/20">
                  <ShieldAlert className="size-3.5 animate-pulse-subtle" /> KYC Verification Tiers
                </div>
                <h3 className="font-heading text-lg font-extrabold text-foreground">
                  Verify Identity
                </h3>
                <p className="text-xs text-muted-foreground leading-relaxed">
                  Submit government identification to fully audit your workspace account and unlock large cash payouts.
                </p>
              </div>

              <form onSubmit={handleKYCSubmit} className="space-y-4 text-xs font-semibold">
                {/* ID Type Select */}
                <div className="flex flex-col gap-1.5">
                  <Label className="font-bold text-foreground">Select Government ID Type</Label>
                  <select
                    value={kycIdType}
                    onChange={(e) => setKycIdType(e.target.value)}
                    className="w-full h-11 px-3 bg-muted/40 hover:bg-muted/60 dark:hover:bg-muted/30 focus:bg-background border border-border/40 focus:border-primary/50 rounded-2xl text-xs sm:text-sm font-semibold outline-hidden cursor-pointer"
                  >
                    <option value="National Identity Card">National Identity Card (NIN)</option>
                    <option value="International Passport">International Passport</option>
                    <option value="Drivers License">Driver's License</option>
                    <option value="Voters Card">Voter's Card</option>
                  </select>
                </div>

                {/* ID Number input */}
                <div className="flex flex-col gap-1.5">
                  <Label className="font-bold text-foreground">Identification Reference Number</Label>
                  <Input
                    type="text"
                    value={kycIdNumber}
                    onChange={(e) => setKycIdNumber(e.target.value)}
                    placeholder="Enter document number (e.g. 12345678901)"
                    required
                    className="h-11 rounded-2xl bg-muted/30 border-border/60 text-xs sm:text-sm font-semibold font-mono"
                  />
                  <span className="text-[10px] text-muted-foreground block font-medium">Your credentials will only be processed for security verification audits.</span>
                </div>

                {/* Actions */}
                <div className="pt-3.5 border-t border-border/40 flex items-center justify-end gap-3">
                  <Button
                    type="button"
                    variant="outline"
                    onClick={() => setIsKYCModalOpen(false)}
                    className="rounded-2xl text-xs font-bold h-10 cursor-pointer border-border"
                  >
                    Cancel
                  </Button>
                  <Button
                    type="submit"
                    disabled={kycSubmitting}
                    className="rounded-2xl text-xs font-bold gap-1.5 shadow-md shadow-emerald-500/10 bg-emerald-500 hover:bg-emerald-600 text-white border-0 h-10 px-5 cursor-pointer"
                  >
                    {kycSubmitting ? (
                      <>
                        <CircleDashed className="size-4 animate-spin" /> Verifying...
                      </>
                    ) : (
                      <>
                        <Check className="size-4 stroke-[3]" /> Submit Verification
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

