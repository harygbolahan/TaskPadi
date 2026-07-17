import { Link } from "react-router-dom"
import { CheckCircle2, CircleDashed, Landmark } from "lucide-react"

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

export function ProfilePage() {
  return (
    <div className="mx-auto flex max-w-3xl flex-col gap-6 p-6">
      <div className="flex items-center gap-4">
        <Avatar size="lg">
          <AvatarFallback>JD</AvatarFallback>
        </Avatar>
        <div>
          <h1 className="text-2xl font-semibold">{PROFILE_INFO.fullName}</h1>
          <p className="text-sm text-muted-foreground">{PROFILE_INFO.email}</p>
        </div>
      </div>

      <Tabs defaultValue="personal">
        <TabsList className="flex-wrap">
          <TabsTrigger value="personal">Personal info</TabsTrigger>
          <TabsTrigger value="security">Security</TabsTrigger>
          <TabsTrigger value="bank">Bank accounts</TabsTrigger>
          <TabsTrigger value="social">Social accounts</TabsTrigger>
          <TabsTrigger value="verification">Verification</TabsTrigger>
          <TabsTrigger value="preferences">Preferences</TabsTrigger>
        </TabsList>

        <TabsContent value="personal" className="mt-4">
          <Card className="rounded-2xl p-5">
            <form
              className="grid grid-cols-1 gap-4 sm:grid-cols-2"
              onSubmit={(e) => e.preventDefault()}
            >
              <div className="flex flex-col gap-1.5">
                <Label htmlFor="full-name">Full name</Label>
                <Input id="full-name" defaultValue={PROFILE_INFO.fullName} />
              </div>
              <div className="flex flex-col gap-1.5">
                <Label htmlFor="email">Email</Label>
                <Input id="email" type="email" defaultValue={PROFILE_INFO.email} />
              </div>
              <div className="flex flex-col gap-1.5">
                <Label htmlFor="phone">Phone</Label>
                <Input id="phone" defaultValue={PROFILE_INFO.phone} />
              </div>
              <div className="flex flex-col gap-1.5">
                <Label htmlFor="country">Country</Label>
                <Input id="country" defaultValue={PROFILE_INFO.country} />
              </div>
              <Button type="submit" className="self-start sm:col-span-2">
                Save changes
              </Button>
            </form>
          </Card>
        </TabsContent>

        <TabsContent value="security" className="mt-4">
          <Card className="rounded-2xl p-5">
            <h2 className="font-heading text-lg font-medium">Password</h2>
            <p className="mt-1 text-sm text-muted-foreground">
              Change your password or set up two-factor authentication.
            </p>
            <div className="mt-4 flex flex-wrap gap-3">
              <Button variant="outline" nativeButton={false} render={<Link to="/change-password" />}>
                Change password
              </Button>
              <Button variant="outline">Enable two-factor authentication</Button>
            </div>
          </Card>
        </TabsContent>

        <TabsContent value="bank" className="mt-4">
          <Card className="rounded-2xl p-5">
            <div className="flex items-center justify-between">
              <h2 className="font-heading text-lg font-medium">Bank accounts</h2>
              <Button size="sm" variant="outline" nativeButton={false} render={<Link to="/withdrawals" />}>
                Manage
              </Button>
            </div>
            <div className="mt-4 flex flex-col gap-3">
              {BANK_ACCOUNTS.map((account) => (
                <div
                  key={account.id}
                  className="flex items-center gap-3 rounded-xl border border-border p-4"
                >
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
              ))}
            </div>
          </Card>
        </TabsContent>

        <TabsContent value="social" className="mt-4">
          <Card className="rounded-2xl p-5">
            <h2 className="font-heading text-lg font-medium">Social media accounts</h2>
            <div className="mt-4 flex flex-col gap-3">
              {SOCIAL_ACCOUNTS.map((account) => (
                <div
                  key={account.id}
                  className="flex items-center justify-between rounded-xl border border-border p-4"
                >
                  <div>
                    <p className="text-sm font-medium">{account.platform}</p>
                    <p className="text-xs text-muted-foreground">
                      {account.connected ? account.handle : "Not connected"}
                    </p>
                  </div>
                  <Button size="sm" variant={account.connected ? "outline" : "default"}>
                    {account.connected ? "Disconnect" : "Connect"}
                  </Button>
                </div>
              ))}
            </div>
          </Card>
        </TabsContent>

        <TabsContent value="verification" className="mt-4">
          <Card className="rounded-2xl p-5">
            <h2 className="font-heading text-lg font-medium">Verification status</h2>
            <div className="mt-4 flex flex-col gap-3">
              <div className="flex items-center justify-between rounded-xl border border-border p-4">
                <span className="text-sm font-medium">Email verified</span>
                {VERIFICATION_STATUS.email ? (
                  <Badge>
                    <CheckCircle2 />
                    Verified
                  </Badge>
                ) : (
                  <Badge variant="outline">
                    <CircleDashed />
                    Pending
                  </Badge>
                )}
              </div>
              <div className="flex items-center justify-between rounded-xl border border-border p-4">
                <span className="text-sm font-medium">Phone verified</span>
                {VERIFICATION_STATUS.phone ? (
                  <Badge>
                    <CheckCircle2 />
                    Verified
                  </Badge>
                ) : (
                  <Badge variant="outline">
                    <CircleDashed />
                    Pending
                  </Badge>
                )}
              </div>
              <div className="flex items-center justify-between rounded-xl border border-border p-4">
                <span className="text-sm font-medium">Identity verification</span>
                {VERIFICATION_STATUS.identity ? (
                  <Badge>
                    <CheckCircle2 />
                    Verified
                  </Badge>
                ) : (
                  <Button size="sm" variant="outline">
                    Start verification
                  </Button>
                )}
              </div>
            </div>
          </Card>
        </TabsContent>

        <TabsContent value="preferences" className="mt-4">
          <Card className="rounded-2xl p-5">
            <h2 className="font-heading text-lg font-medium">Notification preferences</h2>
            <div className="mt-4 flex flex-col gap-4">
              {NOTIFICATION_PREFERENCES.map((pref) => (
                <div key={pref.id} className="flex items-center justify-between gap-4">
                  <div>
                    <p className="text-sm font-medium">{pref.label}</p>
                    <p className="text-xs text-muted-foreground">{pref.description}</p>
                  </div>
                  <Switch defaultChecked={pref.enabled} />
                </div>
              ))}
            </div>
          </Card>
        </TabsContent>
      </Tabs>
    </div>
  )
}
