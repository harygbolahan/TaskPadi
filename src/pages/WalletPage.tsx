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
import { formatCurrency } from "@/lib/currency"
import { cn } from "@/lib/utils"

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

      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
        <StatCard label="Wallet balance" value={formatCurrency(WALLET_SUMMARY.balance)} icon={Wallet} variant="primary" />
        <StatCard label="Pending earnings" value={formatCurrency(WALLET_SUMMARY.pendingEarnings)} icon={Clock} />
        <StatCard label="Total earnings" value={formatCurrency(WALLET_SUMMARY.totalEarnings)} icon={TrendingUp} />
        <StatCard label="Total bonuses" value={formatCurrency(WALLET_SUMMARY.totalBonuses)} icon={Gift} />
      </div>

      <Card className="rounded-2xl p-0">
        <div className="p-5 pb-0">
          <h2 className="font-heading text-lg font-medium">Transaction history</h2>
        </div>
        <div className="overflow-x-auto">
          <Table>
            <TableHeader>
              <TableRow>
                <TableHead>Description</TableHead>
                <TableHead className="hidden sm:table-cell">Type</TableHead>
                <TableHead>Amount</TableHead>
                <TableHead className="hidden sm:table-cell">Date</TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {TRANSACTIONS.map((txn) => (
                <TableRow key={txn.id}>
                  <TableCell className="max-w-[160px] truncate font-medium sm:max-w-none">
                    {txn.description}
                  </TableCell>
                  <TableCell className="hidden sm:table-cell">
                    <Badge variant="outline">{txn.type}</Badge>
                  </TableCell>
                  <TableCell
                    className={cn(
                      "whitespace-nowrap",
                      txn.amount < 0 ? "text-destructive" : "text-success"
                    )}
                  >
                    {txn.amount < 0 ? "-" : "+"}
                    {formatCurrency(Math.abs(txn.amount))}
                    {txn.pending ? (
                      <span className="ml-1.5 text-xs text-muted-foreground">(pending)</span>
                    ) : null}
                  </TableCell>
                  <TableCell className="hidden text-muted-foreground sm:table-cell">
                    {txn.date}
                  </TableCell>
                </TableRow>
              ))}
            </TableBody>
          </Table>
        </div>
      </Card>
    </div>
  )
}
