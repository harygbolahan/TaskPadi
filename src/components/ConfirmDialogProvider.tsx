/* eslint-disable react-refresh/only-export-components */
import * as React from "react"

import { Button } from "@/components/ui/Button"
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/Dialog"

export type ConfirmOptions = {
  title?: string
  description?: string
  confirmText?: string
  cancelText?: string
  variant?: "default" | "destructive"
}

type ConfirmRequest = ConfirmOptions & {
  resolve: (value: boolean) => void
}

let showConfirmRequest: ((request: ConfirmRequest) => void) | null = null

export function confirm(options: ConfirmOptions = {}): Promise<boolean> {
  return new Promise((resolve) => {
    if (!showConfirmRequest) {
      console.warn("ConfirmDialogProvider is not mounted yet.")
      resolve(false)
      return
    }

    showConfirmRequest({ ...options, resolve })
  })
}

export function confirmDelete(itemLabel = "this item"): Promise<boolean> {
  return confirm({
    title: `Delete ${itemLabel}?`,
    description: "This action cannot be undone.",
    confirmText: "Delete",
    cancelText: "Cancel",
    variant: "destructive",
  })
}

export function ConfirmDialogProvider({
  children,
}: {
  children: React.ReactNode
}) {
  const [request, setRequest] = React.useState<ConfirmRequest | null>(null)
  const [open, setOpen] = React.useState(false)

  React.useEffect(() => {
    showConfirmRequest = (nextRequest) => {
      setRequest(nextRequest)
      setOpen(true)
    }

    return () => {
      showConfirmRequest = null
    }
  }, [])

  const settle = React.useCallback(
    (value: boolean) => {
      request?.resolve(value)
      setOpen(false)
    },
    [request]
  )

  return (
    <>
      {children}
      <Dialog
        open={open}
        onOpenChange={(nextOpen) => {
          if (!nextOpen) {
            settle(false)
          }
        }}
        onOpenChangeComplete={(nextOpen) => {
          if (!nextOpen) {
            setRequest(null)
          }
        }}
      >
        <DialogContent showClose={false} className="max-w-sm">
          <DialogHeader>
            <DialogTitle>{request?.title ?? "Are you sure?"}</DialogTitle>
            {request?.description ? (
              <DialogDescription>{request.description}</DialogDescription>
            ) : null}
          </DialogHeader>
          <DialogFooter>
            <Button variant="outline" onClick={() => settle(false)}>
              {request?.cancelText ?? "Cancel"}
            </Button>
            <Button
              variant={request?.variant === "destructive" ? "destructive" : "default"}
              onClick={() => settle(true)}
            >
              {request?.confirmText ?? "Confirm"}
            </Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>
    </>
  )
}
