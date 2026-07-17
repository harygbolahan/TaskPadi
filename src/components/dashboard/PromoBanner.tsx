import { Link } from "react-router-dom"
import { Gift } from "lucide-react"

import { Button } from "@/components/ui/Button"
import { Card } from "@/components/ui/Card"

export function PromoBanner() {
  return (
    <Card className="flex flex-col items-start gap-4 rounded-2xl bg-neutral-950 p-6 text-white sm:flex-row sm:items-center sm:justify-between">
      <div className="flex items-start gap-4">
        <div className="flex size-11 shrink-0 items-center justify-center rounded-full bg-primary/20 text-primary">
          <Gift className="size-5" />
        </div>
        <div>
          <h2 className="font-heading text-base font-medium">
            Invite friends &amp; earn commissions!
          </h2>
          <p className="mt-1 max-w-md text-sm text-neutral-400">
            Get a share of the earnings of every worker you refer to Task Farm. Share
            your link and start tracking your referral earnings.
          </p>
        </div>
      </div>
      <Button
        className="w-full shrink-0 sm:w-auto"
        nativeButton={false}
        render={<Link to="/referrals" />}
      >
        Start earning
      </Button>
    </Card>
  )
}
