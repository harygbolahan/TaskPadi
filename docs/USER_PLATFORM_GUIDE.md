# Taskpadi — User Platform Guide

Taskpadi is a paid-microtask platform: workers browse tasks (follow an account, join a channel, watch a video, etc.), complete them, submit proof, and get paid to their wallet — which they can then withdraw to a Nigerian bank account. This guide walks through every screen a worker sees, what it's for, and how to use it.

All data below is live — every screen described (aside from the marketing pages before login) reads and writes real data through the TaskSoftwareBackend API. Where a screen has a known limitation, it's called out explicitly.

---

## 1. Before signing in

### Landing page (`/`)
The public homepage. Explains what Taskpadi is, shows how it works, featured task categories, testimonials, and platform stats, and funnels visitors to **Sign up** or **Log in**. The stats/testimonials/"how it works" steps here are static marketing copy, not live figures — that's expected for a homepage.

### Terms of Service (`/terms`) & Privacy Policy (`/privacy`)
Static legal pages, linked from the footer and the registration form.

---

## 2. Creating and securing an account

### Sign up (`/register`)
Create a new worker account: first/last name, email, optional phone, a password (must include upper/lower case and a number, 8+ characters), and an optional referral code. Submitting logs you in immediately and sends you to email verification.

### Verify email (`/verify-email`)
A 6-digit code is emailed on signup. Enter it here to unlock the rest of the app (you're redirected here automatically if you try to use the app before verifying). "Resend code" is available if it doesn't arrive.

### Log in (`/login`)
Sign in with email/username + password. On success you land on the Dashboard (or wherever you were headed before being asked to log in).

> **Known limitation:** if you turn on Two-Factor Authentication (Profile → Security), the login screen currently has no field to enter your 2FA code. Enabling 2FA today can lock you out of your account on your next login — hold off on enabling it until this is fixed.

### Forgot password (`/forgot-password`) → Reset password (`/reset-password`)
Enter your email to receive a reset code, then enter the code plus a new password on the next screen.

### Change password (`/change-password`)
Reachable from Profile → Security once logged in. Requires your current password plus a new one.

### Onboarding (`/onboarding`)
A one-time step required before you can accept your first task: link and verify one social media account (Instagram, TikTok, Telegram, YouTube, X, or Facebook).
**Flow:** pick a platform → enter your handle → get a verification code → add that code to your bio on that platform → click "I've added the code — verify." Once verified, task acceptance unlocks. You'll be sent here automatically the first time you try to accept a task, and a dismissible banner reminds you until it's done.

---

## 3. The main app

Everything below lives inside the signed-in app shell (sidebar/header navigation).

### Dashboard (`/dashboard`)
Your home screen. Shows:
- **Balance card** — Total / Available / Pending / Bonus balance (swipe between them), with a show/hide toggle and quick links to My Tasks and Withdraw.
- **Streak card** — your current daily activity streak.
- **Referral link card** — copy your referral link in one click.
- **Leaderboard card** — top 5 workers plus your own rank/percentile.
- **Earnings chart** — toggle Today / This week / This month / All time.
- **Recent activity** — your last 10 task assignments, linking through to My Tasks.

> **Known limitation:** if the referral-stats call fails to load (rare, e.g. a network hiccup), the referral link card can briefly show a placeholder demo link instead of an error. Your real link is always the one shown on the **Referrals** page.

### Task Marketplace (`/tasks`)
Browse every available task. Search, filter by platform/category, sort by newest or reward (highest/lowest), switch between grid and list view, and load more results as you scroll. Click any task to open its details.

### Task Detail (`/tasks/:taskId`)
Full details of one task, plus the **Claim This Task** button.
**Flow:** open task → click Claim → (if you haven't completed onboarding yet, you're routed there first) → task moves to your **My Tasks** list as "In Progress."

### My Tasks (`/my-tasks`)
Where you manage every task you've claimed.
- **Status tabs:** All / In Progress / Submitted / Approved / Rejected / Expired / Abandoned.
- **Summary cards:** Total Earned, In Progress, Pending Review, Approval Rate.
- Open any task to see its live countdown to expiry, the external link to complete the task on its platform, and the proof form (screenshot upload, text, or URL — whatever the task requires).

**Flow to get paid:**
1. Accept a task from the Marketplace → appears here as "In Progress."
2. Complete the action on the external platform (follow, join, watch, etc.).
3. Come back, attach your proof, and click **Submit Proof Now** → status becomes "Submitted."
4. A reviewer approves (reward is credited to your wallet, status → "Approved") or rejects with a reason (status → "Rejected," visible on the task).
5. You can also **Abandon** a task you no longer want to complete (two-step confirmation).

### Wallet (`/wallet`)
Your balance breakdown and full transaction history.
- **Stat cards:** Available balance, Pending Earnings, Total Earnings, Total Bonuses, Total Withdrawn.
- Search and filter transactions by type (Earning / Bonus / Withdrawal / Referral), switch grid/table view, copy a transaction's reference number.
- **Withdraw Funds** and **Payout History** buttons jump to the Withdrawals page.

### Withdrawals / Cash Out (`/withdrawals`)
Request payouts and manage the bank accounts you get paid into.

**Requesting a withdrawal:**
1. Enter an amount (or use the Min / 50% / Max quick-fill buttons) — a live quote shows the fee, net payout, and your remaining daily limit as you type.
2. Choose which linked bank account to pay out to.
3. Click **Request Payout Now** → confirm in the dialog → click **Send Verification Code** (an OTP is sent to your email/phone) → enter the code → **Confirm Withdrawal**.
4. The request appears in your history as "Processing"; your wallet balance updates immediately.
5. Pending requests can be **cancelled** from the history list.

**Adding a bank account:**
1. Click **Add Bank** → select your bank and enter your 10-digit account number.
2. **Send Verification Code** → enter the OTP → **Verify & Save Bank**.
3. The new account is immediately selectable for withdrawals. You can also **Set Default** or delete a bank account (you can't delete your only one).

### Referrals (`/referrals`)
Invite friends and track what you've earned from them.
- Copy your referral link or code, or share directly via WhatsApp, X (Twitter), Telegram, or Email.
- **Stat cards:** Total Referrals, Qualified Friends, Total Earned, and your current Commission Rate.
- Search and filter your referred users by status: Pending → Qualified → Rewarded.

**Flow:** share your link → a friend signs up with it → they show up here as "Pending" → once they complete enough tasks, they become "Qualified"/"Rewarded" and you earn a commission (a flat one-time bonus or a recurring percentage, depending on the platform's current referral program settings).

### Achievements & Guild Rank (`/achievements`)
Your gamification hub: level and XP progress, activity streak, unlockable badges, and monthly milestones.
- Search/filter badges (All / Unlocked / Locked); each shows its unlock requirement and progress.
- **Monthly Milestones** — recurring monthly targets that pay out a cash bonus when hit, with a progress bar for each.

### Notifications (`/notifications`)
Your inbox for task, payment, reward, and security alerts.
- Search, filter by tab (All / Unread / Tasks / Payments / Rewards / Security).
- Mark one or all as read, delete a single notification, or **Clear all**.
- To choose *which* notifications you receive (push/email/in-app, per category), go to **Profile → Preferences** — that's where the channel toggles live, not on this page.

### Profile (`/profile`)
Your account hub, split into six tabs:

| Tab | What you can do |
|---|---|
| **Personal info** | Edit your username and state; upload/change your avatar. Name, email, phone, and country are set at signup and shown read-only. |
| **Security** | Change your password; enable/disable Two-Factor Authentication (see the login limitation noted above); view and revoke active login sessions/devices. |
| **Bank accounts** | View your linked banks (read-only here — adding a new one happens on the Withdrawals page). |
| **Social accounts** | Connect, verify, or disconnect your linked social accounts (same link-and-verify flow as onboarding). |
| **Verification** | Check your email verification status; submit identity (KYC) verification — pick an ID type, enter the ID number, upload a photo of the document, and submit for review (Under review → Approved/Rejected). |
| **Preferences** | Turn Push/Email/In-app notifications on or off, per category (Tasks, Rewards, Withdrawals, Achievements, Promotions, Security). |

---

## Quick reference: task lifecycle

```
Marketplace → Claim → "In Progress" (My Tasks)
   → complete external action → attach proof → Submit
   → "Submitted" (awaiting review)
   → Approved (reward credited to Wallet) OR Rejected (reason shown)
   → (or Abandoned by you, or Expired if the deadline passes)
```

## Quick reference: getting paid out

```
Wallet balance grows from approved tasks, bonuses, and referral commissions
   → Withdrawals page → add/select a bank account (OTP-verified)
   → request an amount (fee + limits shown live) → confirm with OTP
   → "Processing" → paid to your bank
```
