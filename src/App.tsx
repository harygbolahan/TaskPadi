import { BrowserRouter, Route, Routes } from "react-router-dom"

import { AppShellLayout } from "@/components/layout/AppShellLayout"
import { RequireAuth } from "@/components/auth/RequireAuth"
import { RequireGuest } from "@/components/auth/RequireGuest"
import { LandingPage } from "@/pages/LandingPage"
import { NotFoundPage } from "@/pages/NotFoundPage"
import { LoginPage } from "@/pages/auth/LoginPage"
import { RegisterPage } from "@/pages/auth/RegisterPage"
import { VerifyEmailPage } from "@/pages/auth/VerifyEmailPage"
import { OnboardingPage } from "@/pages/OnboardingPage"
import { ForgotPasswordPage } from "@/pages/auth/ForgotPasswordPage"
import { ResetPasswordPage } from "@/pages/auth/ResetPasswordPage"
import { ChangePasswordPage } from "@/pages/auth/ChangePasswordPage"
import { TermsPage } from "@/pages/TermsPage"
import { PrivacyPage } from "@/pages/PrivacyPage"
import { DashboardPage } from "@/pages/DashboardPage"
import { TaskMarketplacePage } from "@/pages/TaskMarketplacePage"
import { TaskDetailPage } from "@/pages/TaskDetailPage"
import { MyTasksPage } from "@/pages/MyTasksPage"
import { WalletPage } from "@/pages/WalletPage"
import { WithdrawalsPage } from "@/pages/WithdrawalsPage"
import { ReferralsPage } from "@/pages/ReferralsPage"
import { AchievementsPage } from "@/pages/AchievementsPage"
import { LeaderboardPage } from "@/pages/LeaderboardPage"
import { TutorialsPage } from "@/pages/TutorialsPage"
import { SupportPage } from "@/pages/SupportPage"
import { NotificationsPage } from "@/pages/NotificationsPage"
import { ProfilePage } from "@/pages/ProfilePage"

export function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<LandingPage />} />

        <Route element={<RequireGuest />}>
          <Route path="/login" element={<LoginPage />} />
          <Route path="/register" element={<RegisterPage />} />
          <Route path="/forgot-password" element={<ForgotPasswordPage />} />
          <Route path="/reset-password" element={<ResetPasswordPage />} />
        </Route>
        <Route path="/terms" element={<TermsPage />} />
        <Route path="/privacy" element={<PrivacyPage />} />

        <Route element={<RequireAuth />}>
          <Route path="/verify-email" element={<VerifyEmailPage />} />
          <Route path="/onboarding" element={<OnboardingPage />} />
          <Route path="/change-password" element={<ChangePasswordPage />} />

          <Route element={<AppShellLayout />}>
            <Route path="/dashboard" element={<DashboardPage />} />
            <Route path="/tasks" element={<TaskMarketplacePage />} />
            <Route path="/tasks/:taskId" element={<TaskDetailPage />} />
            <Route path="/my-tasks" element={<MyTasksPage />} />
            <Route path="/wallet" element={<WalletPage />} />
            <Route path="/withdrawals" element={<WithdrawalsPage />} />
            <Route path="/referrals" element={<ReferralsPage />} />
            <Route path="/leaderboard" element={<LeaderboardPage />} />
            <Route path="/achievements" element={<AchievementsPage />} />
            <Route path="/tutorials" element={<TutorialsPage />} />
            <Route path="/support" element={<SupportPage />} />
            <Route path="/notifications" element={<NotificationsPage />} />
            <Route path="/profile" element={<ProfilePage />} />
          </Route>
        </Route>

        <Route path="*" element={<NotFoundPage />} />
      </Routes>
    </BrowserRouter>
  )
}

export default App
