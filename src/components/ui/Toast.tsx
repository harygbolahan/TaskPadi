/* eslint-disable react-refresh/only-export-components */
import * as React from "react"
import { Toast } from "@base-ui/react/toast"
import { cva, type VariantProps } from "class-variance-authority"
import { AlertTriangle, CheckCircle2, Info, X, XCircle } from "lucide-react"

import { cn } from "@/lib/utils"
import { toastManager } from "@/lib/ToastManager"

const toastVariants = cva(
  "group pointer-events-auto relative flex w-full items-start gap-3 rounded-lg border p-4 shadow-lg transition-all data-[starting-style]:translate-y-1 data-[starting-style]:opacity-0 data-[ending-style]:translate-x-2 data-[ending-style]:opacity-0",
  {
    variants: {
      variant: {
        default: "border-border bg-popover text-popover-foreground",
        success: "border-success/30 bg-success/10 text-success [&_[data-icon]]:text-success",
        error:
          "border-destructive/30 bg-destructive/10 text-destructive [&_[data-icon]]:text-destructive",
        warning: "border-warning/30 bg-warning/10 text-warning [&_[data-icon]]:text-warning",
        info: "border-info/30 bg-info/10 text-info [&_[data-icon]]:text-info",
      },
    },
    defaultVariants: {
      variant: "default",
    },
  }
)

const toastIcons: Record<string, React.ComponentType<{ className?: string }>> = {
  success: CheckCircle2,
  error: XCircle,
  warning: AlertTriangle,
  info: Info,
}

function ToastList() {
  const { toasts } = Toast.useToastManager()

  return toasts.map((item) => {
    const variant = (item.type as VariantProps<typeof toastVariants>["variant"]) ?? "default"
    const Icon = item.type ? toastIcons[item.type] : undefined

    return (
      <Toast.Root
        key={item.id}
        toast={item}
        className={cn(toastVariants({ variant }))}
      >
        {Icon ? <Icon data-icon className="mt-0.5 size-4 shrink-0" /> : null}
        <div className="flex min-w-0 flex-1 flex-col gap-1">
          {item.title ? (
            <Toast.Title className="text-sm leading-tight font-medium text-foreground" />
          ) : null}
          {item.description ? (
            <Toast.Description className="text-sm text-muted-foreground" />
          ) : null}
          {item.actionProps ? (
            <Toast.Action
              className="mt-1 text-left text-sm font-medium underline underline-offset-4"
              {...item.actionProps}
            />
          ) : null}
        </div>
        <Toast.Close
          aria-label="Dismiss notification"
          className="shrink-0 rounded-md p-1 text-muted-foreground/70 opacity-0 transition-opacity outline-none hover:text-foreground focus-visible:opacity-100 group-hover:opacity-100"
        >
          <X className="size-3.5" />
        </Toast.Close>
      </Toast.Root>
    )
  })
}

function Toaster() {
  return (
    <Toast.Provider toastManager={toastManager} limit={5}>
      <Toast.Portal>
        <Toast.Viewport className="pointer-events-none fixed top-0 right-0 z-100 flex w-full max-w-sm flex-col gap-2 p-4 outline-none sm:top-4 sm:right-4">
          <ToastList />
        </Toast.Viewport>
      </Toast.Portal>
    </Toast.Provider>
  )
}

export { Toaster, toastVariants }
