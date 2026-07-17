import * as React from "react"
import { Copy, Share2, Users, UserCheck, Coins, Percent } from "lucide-react"

import { Badge } from "@/components/ui/Badge"
import { Button } from "@/components/ui/Button"
import { Card } from "@/components/ui/Card"
import { Input } from "@/components/ui/Input"
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/Table"
import { StatCard } from "@/components/dashboard/StatCard"
import { REFERRAL_LINK, REFERRAL_SUMMARY, REFERRED_USERS } from "@/data/Referrals"
import { formatCurrency } from "@/lib/currency"
import { toast } from "@/lib/ToastManager"

export function ReferralsPage() {
  const [copied, setCopied] = React.useState(false)

  async function copyLink() {
    await navigator.clipboard.writeText(REFERRAL_LINK)
    setCopied(true)
    toast.success("Referral link copied")
    setTimeout(() => setCopied(false), 2000)
  }

  return (
    <div className="flex flex-col gap-6 p-6">
      <div>
        <h1 className="text-2xl font-semibold">Referral program</h1>
        <p className="mt-1 text-sm text-muted-foreground">
          Invite friends and earn a share of what they make.
        </p>
      </div>

      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
        <StatCard label="Total referrals" value={String(REFERRAL_SUMMARY.totalReferrals)} icon={Users} variant="primary" />
        <StatCard label="Active referrals" value={String(REFERRAL_SUMMARY.activeReferrals)} icon={UserCheck} />
        <StatCard label="Referral earnings" value={formatCurrency(REFERRAL_SUMMARY.totalEarnings)} icon={Coins} />
        <StatCard label="Commission rate" value={`${REFERRAL_SUMMARY.commissionRate}%`} icon={Percent} />
      </div>

      <Card className="rounded-2xl p-5">
        <h2 className="font-heading text-lg font-medium">Share your link</h2>
        <p className="mt-1 text-sm text-muted-foreground">
          Earn {REFERRAL_SUMMARY.commissionRate}% of your referrals' earnings, for as long as they keep working.
        </p>
        <div className="mt-4 flex flex-col gap-2 sm:flex-row">
          <Input readOnly value={REFERRAL_LINK} className="flex-1" />
          <Button variant="outline" onClick={copyLink}>
            <Copy />
            {copied ? "Copied" : "Copy link"}
          </Button>
          <Button>
            <Share2 />
            Share
          </Button>
        </div>
      </Card>

      <Card className="rounded-2xl p-0">
        <div className="p-5 pb-0">
          <h2 className="font-heading text-lg font-medium">Referral history</h2>
        </div>
        <div className="overflow-x-auto">
          <Table>
            <TableHeader>
              <TableRow>
                <TableHead>Name</TableHead>
                <TableHead className="hidden sm:table-cell">Joined</TableHead>
                <TableHead>Status</TableHead>
                <TableHead>Earned for you</TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {REFERRED_USERS.map((user) => (
                <TableRow key={user.id}>
                  <TableCell className="font-medium">{user.name}</TableCell>
                  <TableCell className="hidden text-muted-foreground sm:table-cell">
                    {user.joinedDate}
                  </TableCell>
                  <TableCell>
                    <Badge variant={user.status === "Active" ? "default" : "outline"}>
                      {user.status}
                    </Badge>
                  </TableCell>
                  <TableCell className="whitespace-nowrap">{formatCurrency(user.earned)}</TableCell>
                </TableRow>
              ))}
            </TableBody>
          </Table>
        </div>
      </Card>
    </div>
  )
}
