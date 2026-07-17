export const REFERRAL_CODE = "JAMIE2026"
export const REFERRAL_LINK = `https://taskfarm.example/join?ref=${REFERRAL_CODE}`

export const REFERRAL_SUMMARY = {
  totalReferrals: 18,
  activeReferrals: 11,
  totalEarnings: 64_125,
  commissionRate: 10,
}

export type ReferredUser = {
  id: string
  name: string
  joinedDate: string
  status: "Active" | "Inactive"
  earned: number
}

export const REFERRED_USERS: ReferredUser[] = [
  { id: "1", name: "Amara O.", joinedDate: "12 Jul 2026", status: "Active", earned: 12_600 },
  { id: "2", name: "Daniel R.", joinedDate: "05 Jul 2026", status: "Active", earned: 9_150 },
  { id: "3", name: "Priya K.", joinedDate: "28 Jun 2026", status: "Active", earned: 16_875 },
  { id: "4", name: "Michael T.", joinedDate: "20 Jun 2026", status: "Inactive", earned: 3_000 },
  { id: "5", name: "Sofia L.", joinedDate: "10 Jun 2026", status: "Active", earned: 8_250 },
]
