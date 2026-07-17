import * as React from "react"
import { Landmark, Plus } from "lucide-react"

import { Badge } from "@/components/ui/Badge"
import { Button } from "@/components/ui/Button"
import { Card } from "@/components/ui/Card"
import {
  Dialog,
  DialogClose,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "@/components/ui/Dialog"
import { Input } from "@/components/ui/Input"
import { Label } from "@/components/ui/Label"
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/Select"
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/Table"
import {
  BANK_ACCOUNTS,
  MINIMUM_WITHDRAWAL,
  WITHDRAWAL_HISTORY,
  type WithdrawalStatus,
} from "@/data/Withdrawals"
import { WALLET_SUMMARY } from "@/data/Wallet"
import { formatCurrency } from "@/lib/currency"
import { toast } from "@/lib/ToastManager"

const STATUS_VARIANT: Record<WithdrawalStatus, "default" | "secondary" | "destructive"> = {
  Completed: "default",
  Processing: "secondary",
  Rejected: "destructive",
}

export function WithdrawalsPage() {
  const [selectedBank, setSelectedBank] = React.useState(BANK_ACCOUNTS[0]?.id ?? "")

  return (
    <div className="flex flex-col gap-6 p-6">
      <div>
        <h1 className="text-2xl font-semibold">Withdrawals</h1>
        <p className="mt-1 text-sm text-muted-foreground">
          Cash out your earnings to a linked bank account.
        </p>
      </div>

      <div className="grid grid-cols-1 gap-4 lg:grid-cols-3">
        <Card className="rounded-2xl p-5 lg:col-span-2">
          <h2 className="font-heading text-lg font-medium">Request withdrawal</h2>
          <form
            className="mt-4 flex flex-col gap-4"
            onSubmit={(e) => {
              e.preventDefault()
              toast.success("Withdrawal requested")
            }}
          >
            <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
              <div className="flex flex-col gap-1.5">
                <Label htmlFor="amount">Amount</Label>
                <Input
                  id="amount"
                  type="number"
                  min={MINIMUM_WITHDRAWAL}
                  step="0.01"
                  placeholder={`Min. ${formatCurrency(MINIMUM_WITHDRAWAL)}`}
                  required
                />
              </div>

              <div className="flex flex-col gap-1.5">
                <Label>Bank account</Label>
                <Select value={selectedBank} onValueChange={(v) => setSelectedBank(v as string)}>
                  <SelectTrigger className="w-full">
                    <SelectValue placeholder="Select bank" />
                  </SelectTrigger>
                  <SelectContent>
                    {BANK_ACCOUNTS.map((account) => (
                      <SelectItem key={account.id} value={account.id}>
                        {account.bankName} {account.accountNumber}
                      </SelectItem>
                    ))}
                  </SelectContent>
                </Select>
              </div>
            </div>

            <Button type="submit" className="self-start">
              Request withdrawal
            </Button>
          </form>
        </Card>

        <Card className="rounded-2xl bg-primary p-5 text-primary-foreground">
          <p className="text-sm opacity-80">Available to withdraw</p>
          <p className="mt-2 text-3xl font-semibold">{formatCurrency(WALLET_SUMMARY.balance)}</p>
          <p className="mt-1 text-xs opacity-80">
            Minimum withdrawal {formatCurrency(MINIMUM_WITHDRAWAL)}
          </p>
        </Card>
      </div>

      <Card className="rounded-2xl p-5">
        <div className="flex items-center justify-between">
          <h2 className="font-heading text-lg font-medium">Bank accounts</h2>
          <Dialog>
            <DialogTrigger
              render={
                <Button size="sm" variant="outline">
                  <Plus />
                  Add bank account
                </Button>
              }
            />
            <DialogContent>
              <DialogHeader>
                <DialogTitle>Add bank account</DialogTitle>
                <DialogDescription>
                  Link a new bank account to receive withdrawals.
                </DialogDescription>
              </DialogHeader>
              <div className="flex flex-col gap-4">
                <div className="flex flex-col gap-1.5">
                  <Label htmlFor="bank-name">Bank name</Label>
                  <Input id="bank-name" placeholder="e.g. GTBank" />
                </div>
                <div className="flex flex-col gap-1.5">
                  <Label htmlFor="account-number">Account number</Label>
                  <Input id="account-number" placeholder="0123456789" />
                </div>
                <div className="flex flex-col gap-1.5">
                  <Label htmlFor="account-name">Account name</Label>
                  <Input id="account-name" placeholder="Jamie Doe" />
                </div>
              </div>
              <DialogFooter>
                <DialogClose render={<Button variant="outline">Cancel</Button>} />
                <DialogClose
                  render={
                    <Button onClick={() => toast.success("Bank account added")}>
                      Save account
                    </Button>
                  }
                />
              </DialogFooter>
            </DialogContent>
          </Dialog>
        </div>

        <div className="mt-4 flex flex-col gap-3">
          {BANK_ACCOUNTS.map((account) => (
            <div
              key={account.id}
              className="flex items-center justify-between rounded-xl border border-border p-4"
            >
              <div className="flex items-center gap-3">
                <div className="flex size-9 items-center justify-center rounded-full bg-muted">
                  <Landmark className="size-4" />
                </div>
                <div>
                  <p className="text-sm font-medium">
                    {account.bankName} {account.accountNumber}
                  </p>
                  <p className="text-xs text-muted-foreground">{account.accountName}</p>
                </div>
              </div>
              {account.isDefault ? <Badge variant="secondary">Default</Badge> : null}
            </div>
          ))}
        </div>
      </Card>

      <Card className="rounded-2xl p-0">
        <div className="p-5 pb-0">
          <h2 className="font-heading text-lg font-medium">Withdrawal history</h2>
        </div>
        <div className="overflow-x-auto">
          <Table>
            <TableHeader>
              <TableRow>
                <TableHead>Amount</TableHead>
                <TableHead className="hidden sm:table-cell">Bank</TableHead>
                <TableHead>Status</TableHead>
                <TableHead className="hidden sm:table-cell">Date</TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {WITHDRAWAL_HISTORY.map((withdrawal) => (
                <TableRow key={withdrawal.id}>
                  <TableCell className="font-medium whitespace-nowrap">
                    {formatCurrency(withdrawal.amount)}
                  </TableCell>
                  <TableCell className="hidden text-muted-foreground sm:table-cell">
                    {withdrawal.bank}
                  </TableCell>
                  <TableCell>
                    <Badge variant={STATUS_VARIANT[withdrawal.status]}>{withdrawal.status}</Badge>
                  </TableCell>
                  <TableCell className="hidden text-muted-foreground sm:table-cell">
                    {withdrawal.date}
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
