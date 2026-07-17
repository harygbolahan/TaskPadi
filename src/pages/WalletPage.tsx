import { Link } from "react-router-dom"
import { Wallet, Gift, Clock, TrendingUp } from "lucide-react"

import { Badge } from "@/components/ui/Badge"
import { Button } from "@/components/ui/Button"
import { Card } from "@/components/ui/Card"
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/Table"
import { StatCard } from "@/components/dashboard/StatCard"
import { TRANSACTIONS, WALLET_SUMMARY } from "@/data/Wallet"

export function WalletPage() {
  return (
    <div className="flex flex-col gap-6 p-6">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div>
          <h1 className="text-2xl font-semibold">Wallet</h1>
          <p className="mt-1 text-sm text-muted-foreground">
            Track your balance, earnings, and bonuses.
          </p>
        </div>
        <Button nativeButton={false} render={<Link to="/withdrawals" />}>
          Withdraw funds
        </Button>
      </div>

      <div className="grid grid-cols-2 gap-4 lg:grid-cols-4">
        <StatCard label="Wallet balance" value={`$${WALLET_SUMMARY.balance.toFixed(2)}`} icon={Wallet} highlighted />
        <StatCard label="Pending earnings" value={`$${WALLET_SUMMARY.pendingEarnings.toFixed(2)}`} icon={Clock} />
        <StatCard label="Total earnings" value={`$${WALLET_SUMMARY.totalEarnings.toFixed(2)}`} icon={TrendingUp} />
        <StatCard label="Total bonuses" value={`$${WALLET_SUMMARY.totalBonuses.toFixed(2)}`} icon={Gift} />
      </div>

      <Card className="rounded-2xl p-0">
        <div className="p-5 pb-0">
          <h2 className="font-heading text-lg font-medium">Transaction history</h2>
        </div>
        <Table>
          <TableHeader>
            <TableRow>
              <TableHead>Description</TableHead>
              <TableHead>Type</TableHead>
              <TableHead>Amount</TableHead>
              <TableHead>Date</TableHead>
            </TableRow>
          </TableHeader>
          <TableBody>
            {TRANSACTIONS.map((txn) => (
              <TableRow key={txn.id}>
                <TableCell className="font-medium">{txn.description}</TableCell>
                <TableCell>
                  <Badge variant="outline">{txn.type}</Badge>
                </TableCell>
                <TableCell className={txn.amount < 0 ? "text-destructive" : "text-success"}>
                  {txn.amount < 0 ? "-" : "+"}${Math.abs(txn.amount).toFixed(2)}
                  {txn.pending ? (
                    <span className="ml-1.5 text-xs text-muted-foreground">(pending)</span>
                  ) : null}
                </TableCell>
                <TableCell className="text-muted-foreground">{txn.date}</TableCell>
              </TableRow>
            ))}
          </TableBody>
        </Table>
      </Card>
    </div>
  )
}
