import * as React from "react"

import { THEME_COLOR_TOKENS } from "@/components/admin-theme-provider"
import { confirm, confirmDelete } from "@/components/confirm-dialog-provider"
import { Button } from "@/components/ui/button"
import {
  Dialog,
  DialogClose,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "@/components/ui/dialog"
import { toast } from "@/lib/toast-manager"

function Section({
  title,
  description,
  children,
}: {
  title: string
  description?: string
  children: React.ReactNode
}) {
  return (
    <section className="flex flex-col gap-3">
      <div>
        <h2 className="text-lg font-semibold">{title}</h2>
        {description ? (
          <p className="text-sm text-muted-foreground">{description}</p>
        ) : null}
      </div>
      <div className="rounded-lg border border-border p-4">{children}</div>
    </section>
  )
}

export function ShowcasePage() {
  const [deleting, setDeleting] = React.useState(false)

  return (
    <div className="mx-auto flex max-w-3xl flex-col gap-10 p-6">
      <div>
        <h1 className="text-2xl font-semibold">Component showcase</h1>
        <p className="mt-1 text-sm text-muted-foreground">
          Typography, toasts, and modals — all driven by the same theme tokens the
          admin panel edits.
        </p>
      </div>

      <Section title="Typography">
        <div className="flex flex-col gap-3">
          <div>
            <p className="mb-1 text-xs text-muted-foreground">
              Heading font &mdash; Familjen Grotesk Variable
            </p>
            <h1 className="text-3xl font-heading font-semibold">
              Task Farm Dashboard
            </h1>
            <h3 className="text-lg font-heading font-medium">
              Welcome back, let&apos;s get things done
            </h3>
          </div>
          <div>
            <p className="mb-1 text-xs text-muted-foreground">
              Body font &mdash; Hanken Grotesk Variable
            </p>
            <p className="font-sans">
              The quick brown fox jumps over the lazy dog. Task Farm helps you
              manage your workflow with ease.
            </p>
          </div>
        </div>
      </Section>

      <Section
        title="Color tokens"
        description="Edit these live from the admin theme panel."
      >
        <div className="grid grid-cols-2 gap-3 sm:grid-cols-3">
          {THEME_COLOR_TOKENS.map(({ token, label }) => (
            <div key={token} className="flex items-center gap-2">
              <span
                className="size-6 shrink-0 rounded-md border border-border"
                style={{ backgroundColor: `var(--${token})` }}
              />
              <span className="text-sm">{label}</span>
            </div>
          ))}
        </div>
      </Section>

      <Section title="Buttons">
        <div className="flex flex-wrap gap-2">
          <Button>Default</Button>
          <Button variant="secondary">Secondary</Button>
          <Button variant="outline">Outline</Button>
          <Button variant="ghost">Ghost</Button>
          <Button variant="destructive">Destructive</Button>
          <Button variant="link">Link</Button>
        </div>
      </Section>

      <Section
        title="Toasts"
        description="Fire from anywhere with toast(...) — no hook required."
      >
        <div className="flex flex-wrap gap-2">
          <Button variant="outline" onClick={() => toast("Heads up, something happened")}>
            Default
          </Button>
          <Button
            variant="outline"
            onClick={() =>
              toast.success("Saved successfully", {
                description: "Your changes have been saved.",
              })
            }
          >
            Success
          </Button>
          <Button
            variant="outline"
            onClick={() =>
              toast.error("Something went wrong", {
                description: "Please try again in a moment.",
              })
            }
          >
            Error
          </Button>
          <Button
            variant="outline"
            onClick={() =>
              toast.warning("Storage almost full", {
                description: "You're at 90% of your plan limit.",
              })
            }
          >
            Warning
          </Button>
          <Button
            variant="outline"
            onClick={() =>
              toast.info("New feature available", {
                description: "Custom theming is now live.",
              })
            }
          >
            Info
          </Button>
          <Button
            variant="outline"
            onClick={() =>
              toast("Message archived", {
                actionProps: {
                  children: "Undo",
                  onClick: () => toast.info("Restored"),
                },
              })
            }
          >
            With action
          </Button>
        </div>
      </Section>

      <Section
        title="Modals"
        description="A plain dialog, plus an imperative confirm()/confirmDelete() API usable from any event handler."
      >
        <div className="flex flex-wrap gap-2">
          <Dialog>
            <DialogTrigger render={<Button variant="outline">Open dialog</Button>} />
            <DialogContent>
              <DialogHeader>
                <DialogTitle>Invite a teammate</DialogTitle>
                <DialogDescription>
                  They&apos;ll get an email invite to join this workspace.
                </DialogDescription>
              </DialogHeader>
              <DialogFooter>
                <DialogClose render={<Button variant="outline">Cancel</Button>} />
                <DialogClose render={<Button onClick={() => toast.success("Invite sent")}>Send invite</Button>} />
              </DialogFooter>
            </DialogContent>
          </Dialog>

          <Button
            variant="outline"
            onClick={async () => {
              const confirmed = await confirm({
                title: "Publish changes?",
                description: "This will make your theme visible to all users.",
                confirmText: "Publish",
              })
              if (confirmed) {
                toast.success("Changes published")
              }
            }}
          >
            Confirm action
          </Button>

          <Button
            variant="destructive"
            disabled={deleting}
            onClick={async () => {
              const confirmed = await confirmDelete("this task")
              if (confirmed) {
                setDeleting(true)
                await new Promise((resolve) => setTimeout(resolve, 600))
                setDeleting(false)
                toast.success("Task deleted")
              }
            }}
          >
            {deleting ? "Deleting…" : "Delete task"}
          </Button>
        </div>
      </Section>
    </div>
  )
}
