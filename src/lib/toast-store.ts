export type ToastVariant = "default" | "success" | "error" | "warning" | "info"

export type ToastAction = {
  label: string
  onClick: () => void
}

export type ToastOptions = {
  id?: string
  title?: string
  description?: string
  variant?: ToastVariant
  duration?: number
  action?: ToastAction
}

export type ToastItem = Required<
  Pick<ToastOptions, "id" | "variant" | "duration">
> &
  Pick<ToastOptions, "title" | "description" | "action">

const DEFAULT_DURATION = 5000

let toasts: ToastItem[] = []
const listeners = new Set<() => void>()

function emit() {
  for (const listener of listeners) {
    listener()
  }
}

function subscribe(listener: () => void) {
  listeners.add(listener)
  return () => {
    listeners.delete(listener)
  }
}

function getSnapshot() {
  return toasts
}

function genId() {
  return `${Date.now()}-${Math.random().toString(36).slice(2, 9)}`
}

function dismiss(id: string) {
  toasts = toasts.filter((item) => item.id !== id)
  emit()
}

function show(options: ToastOptions) {
  const id = options.id ?? genId()
  const item: ToastItem = {
    id,
    title: options.title,
    description: options.description,
    variant: options.variant ?? "default",
    duration: options.duration ?? DEFAULT_DURATION,
    action: options.action,
  }

  toasts = [...toasts.filter((existing) => existing.id !== id), item]
  emit()

  return id
}

function variantHelper(variant: ToastVariant) {
  return (titleOrOptions: string | ToastOptions, options?: ToastOptions) => {
    if (typeof titleOrOptions === "string") {
      return show({ ...options, title: titleOrOptions, variant })
    }
    return show({ ...titleOrOptions, variant })
  }
}

export const toast = Object.assign(show, {
  success: variantHelper("success"),
  error: variantHelper("error"),
  warning: variantHelper("warning"),
  info: variantHelper("info"),
  dismiss,
})

export const toastStore = { subscribe, getSnapshot }
