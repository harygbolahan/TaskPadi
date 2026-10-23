import * as React from "react"
import { Sparkles, User as UserIcon, Headset, Paperclip, Send, Loader2, MessageCircle, ImageOff } from "lucide-react"
import { motion, AnimatePresence } from "framer-motion"

import { Button } from "@/components/ui/Button"
import { Card } from "@/components/ui/Card"
import { Textarea } from "@/components/ui/Textarea"
import { Input } from "@/components/ui/Input"
import { Label } from "@/components/ui/Label"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/Select"
import { supportApi, type SupportMessage, type SupportTicket, type TicketCategory } from "@/lib/api/support"
import { getEcho } from "@/lib/echoClient"
import { useAuth } from "@/context/AuthContext"
import { ApiError } from "@/lib/apiClient"
import { toast } from "@/lib/ToastManager"
import { cn } from "@/lib/utils"

const CATEGORY_OPTIONS: { value: TicketCategory; label: string }[] = [
  { value: "PAYOUTS", label: "Payouts & withdrawals" },
  { value: "TASKS", label: "Tasks & submissions" },
  { value: "ACCOUNT", label: "Account & profile" },
  { value: "SECURITY", label: "Security" },
  { value: "OTHER", label: "Something else" },
]

function errorMessage(err: unknown): string {
  if (err instanceof ApiError) return err.message
  return "Something went wrong. Please try again."
}

function formatTime(iso: string): string {
  try {
    return new Intl.DateTimeFormat("en-GB", { hour: "2-digit", minute: "2-digit" }).format(new Date(iso))
  } catch {
    return iso
  }
}

function AttachmentImage({ ticketUuid, message }: { ticketUuid: string; message: SupportMessage }) {
  const [src, setSrc] = React.useState<string | null>(null)
  const [failed, setFailed] = React.useState(false)

  React.useEffect(() => {
    let objectUrl: string | null = null
    let cancelled = false

    supportApi
      .fetchAttachmentBlobUrl(ticketUuid, message.uuid)
      .then((url) => {
        if (cancelled) return
        objectUrl = url
        setSrc(url)
      })
      .catch(() => !cancelled && setFailed(true))

    return () => {
      cancelled = true
      if (objectUrl) URL.revokeObjectURL(objectUrl)
    }
  }, [ticketUuid, message.uuid])

  if (failed) {
    return (
      <div className="flex h-24 w-32 items-center justify-center rounded-xl border border-border/50 bg-muted/40 text-muted-foreground">
        <ImageOff className="size-5" />
      </div>
    )
  }

  if (!src) {
    return (
      <div className="flex h-24 w-32 items-center justify-center rounded-xl border border-border/50 bg-muted/40">
        <Loader2 className="size-4 animate-spin text-muted-foreground" />
      </div>
    )
  }

  return (
    <a href={src} target="_blank" rel="noreferrer">
      <img src={src} alt="Attachment" className="max-h-56 max-w-64 rounded-xl border border-border/50 object-cover" />
    </a>
  )
}

function MessageBubble({ ticketUuid, message }: { ticketUuid: string; message: SupportMessage }) {
  const isWorker = message.sender_type === "WORKER"
  const isBot = message.sender_type === "BOT"

  const label = isBot ? "Taskpadi Assistant" : isWorker ? "You" : (message.sender_name ?? "Support agent")
  const Icon = isBot ? Sparkles : isWorker ? UserIcon : Headset

  return (
    <div className={cn("flex w-full gap-2.5", isWorker ? "flex-row-reverse" : "flex-row")}>
      <div
        className={cn(
          "flex size-7 shrink-0 items-center justify-center rounded-full border",
          isBot
            ? "border-violet-500/20 bg-violet-500/10 text-violet-600 dark:text-violet-400"
            : isWorker
              ? "border-primary/20 bg-primary/10 text-primary"
              : "border-emerald-500/20 bg-emerald-500/10 text-emerald-600 dark:text-emerald-400"
        )}
      >
        <Icon className="size-3.5" />
      </div>

      <div className={cn("flex max-w-[75%] flex-col gap-1", isWorker ? "items-end" : "items-start")}>
        <div className="flex items-center gap-1.5 px-1">
          <span className="text-[10px] font-bold text-muted-foreground">{label}</span>
          <span className="text-[10px] text-muted-foreground/70">{formatTime(message.created_at)}</span>
        </div>

        {message.body && (
          <div
            className={cn(
              "rounded-2xl px-3.5 py-2 text-xs leading-relaxed sm:text-sm",
              isWorker
                ? "rounded-tr-sm bg-primary text-primary-foreground"
                : isBot
                  ? "rounded-tl-sm border border-violet-500/20 bg-violet-500/5 text-foreground"
                  : "rounded-tl-sm border border-border/50 bg-muted/50 text-foreground"
            )}
          >
            {message.body}
          </div>
        )}

        {message.has_attachment && <AttachmentImage ticketUuid={ticketUuid} message={message} />}
      </div>
    </div>
  )
}

function TypingIndicator() {
  return (
    <div className="flex w-full gap-2.5">
      <div className="flex size-7 shrink-0 items-center justify-center rounded-full border border-violet-500/20 bg-violet-500/10 text-violet-600 dark:text-violet-400">
        <Sparkles className="size-3.5" />
      </div>
      <div className="flex items-center gap-1 rounded-2xl rounded-tl-sm border border-violet-500/20 bg-violet-500/5 px-3.5 py-2.5">
        {[0, 1, 2].map((i) => (
          <motion.span
            key={i}
            className="size-1.5 rounded-full bg-violet-500/70"
            animate={{ y: [0, -4, 0] }}
            transition={{ duration: 0.8, repeat: Infinity, delay: i * 0.15 }}
          />
        ))}
      </div>
    </div>
  )
}

function StartConversationForm({ onCreated }: { onCreated: (ticket: SupportTicket) => void }) {
  const [subject, setSubject] = React.useState("")
  const [category, setCategory] = React.useState<TicketCategory>("OTHER")
  const [body, setBody] = React.useState("")
  const [submitting, setSubmitting] = React.useState(false)

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault()
    if (!subject.trim() || !body.trim()) {
      toast.error("Please fill in a subject and describe your issue.")
      return
    }

    setSubmitting(true)
    try {
      const ticket = await supportApi.openTicket({ subject: subject.trim(), category, body: body.trim() })
      onCreated(ticket)
    } catch (err) {
      toast.error(errorMessage(err))
    } finally {
      setSubmitting(false)
    }
  }

  return (
    <Card className="mx-auto w-full max-w-lg rounded-3xl border border-border/50 p-6 shadow-xs">
      <div className="mb-4 flex flex-col items-center gap-2 text-center">
        <div className="flex size-11 items-center justify-center rounded-2xl bg-primary/10 text-primary">
          <MessageCircle className="size-5" />
        </div>
        <h2 className="font-heading text-lg font-extrabold text-foreground">Start a conversation</h2>
        <p className="text-xs text-muted-foreground">
          Our AI assistant replies first and can pull up your account details instantly. Ask to talk to a human
          anytime.
        </p>
      </div>

      <form onSubmit={(e) => void handleSubmit(e)} className="flex flex-col gap-4">
        <div className="flex flex-col gap-1.5">
          <Label htmlFor="support-subject">Subject</Label>
          <Input
            id="support-subject"
            value={subject}
            onChange={(e) => setSubject(e.target.value)}
            placeholder="e.g. Withdrawal stuck in pending"
            maxLength={150}
            required
          />
        </div>

        <div className="flex flex-col gap-1.5">
          <Label>Category</Label>
          <Select value={category} onValueChange={(v) => setCategory((v as TicketCategory) || "OTHER")}>
            <SelectTrigger className="w-full">
              <SelectValue placeholder="Choose a category" />
            </SelectTrigger>
            <SelectContent>
              {CATEGORY_OPTIONS.map((opt) => (
                <SelectItem key={opt.value} value={opt.value}>
                  {opt.label}
                </SelectItem>
              ))}
            </SelectContent>
          </Select>
        </div>

        <div className="flex flex-col gap-1.5">
          <Label htmlFor="support-body">What's going on?</Label>
          <Textarea
            id="support-body"
            value={body}
            onChange={(e) => setBody(e.target.value)}
            placeholder="Describe your issue in a few sentences..."
            maxLength={2000}
            rows={4}
            required
          />
        </div>

        <Button type="submit" disabled={submitting} className="mt-1 h-10 rounded-2xl font-bold">
          {submitting ? <Loader2 className="size-4 animate-spin" /> : "Start conversation"}
        </Button>
      </form>
    </Card>
  )
}

export function SupportPage() {
  const { user } = useAuth()
  const [ticket, setTicket] = React.useState<SupportTicket | null>(null)
  const [loading, setLoading] = React.useState(true)
  const [startingNew, setStartingNew] = React.useState(false)
  const [body, setBody] = React.useState("")
  const [sending, setSending] = React.useState(false)
  const [uploading, setUploading] = React.useState(false)
  const fileInputRef = React.useRef<HTMLInputElement>(null)
  const bottomRef = React.useRef<HTMLDivElement>(null)

  const loadTicket = React.useCallback(async () => {
    try {
      const current = await supportApi.getCurrentTicket()
      setTicket(current)
      if (current) {
        supportApi.markRead(current.uuid).catch(() => {})
      }
    } catch (err) {
      toast.error(errorMessage(err))
    } finally {
      setLoading(false)
    }
  }, [])

  // Fallback poll while the page is open — lighter interval than the shell's
  // badge poll since the worker is actively looking at this thread. Also
  // covers the initial load (fires once immediately, then every 15s). The
  // initial call is deferred a microtask so the effect body itself never
  // synchronously triggers setState (react-hooks/set-state-in-effect).
  //
  // Keyed on user?.uuid: this page never unmounts across a login/logout
  // (same route, no remount), so without this the previous worker's ticket
  // stayed in state until the next 15s poll — long enough for the new
  // worker to fire a reply/read against someone else's ticket and get a
  // 403 from assertOwnership().
  React.useEffect(() => {
    queueMicrotask(() => {
      setTicket(null)
      setLoading(true)
      void loadTicket()
    })
    const interval = setInterval(() => void loadTicket(), 15_000)
    return () => clearInterval(interval)
  }, [loadTicket, user?.uuid])

  React.useEffect(() => {
    if (!user) return
    const echo = getEcho()
    if (!echo) return

    const channel = echo.private(`worker.${user.uuid}`)
    const handler = () => void loadTicket()
    channel.listen(".support.message.posted", handler)

    return () => {
      channel.stopListening(".support.message.posted", handler)
    }
  }, [user, loadTicket])

  React.useEffect(() => {
    bottomRef.current?.scrollIntoView({ behavior: "smooth" })
  }, [ticket?.messages.length])

  async function handleSend(e: React.FormEvent) {
    e.preventDefault()
    if (!ticket || !body.trim() || sending) return

    setSending(true)
    const text = body.trim()
    setBody("")
    try {
      const updated = await supportApi.sendMessage(ticket.uuid, { body: text })
      setTicket(updated)
    } catch (err) {
      toast.error(errorMessage(err))
      setBody(text)
    } finally {
      setSending(false)
    }
  }

  async function handleAttach(e: React.ChangeEvent<HTMLInputElement>) {
    const file = e.target.files?.[0]
    e.target.value = ""
    if (!file || !ticket) return

    setUploading(true)
    try {
      const uploadTicket = await supportApi.requestUploadUrl()
      await supportApi.uploadAttachment(uploadTicket, file)
      const updated = await supportApi.sendMessage(ticket.uuid, { attachment_key: uploadTicket.key })
      setTicket(updated)
    } catch (err) {
      toast.error(errorMessage(err))
    } finally {
      setUploading(false)
    }
  }

  async function handleEscalate() {
    if (!ticket) return
    try {
      const updated = await supportApi.escalate(ticket.uuid)
      setTicket(updated)
      toast.success("We're connecting you with a support agent.")
    } catch (err) {
      toast.error(errorMessage(err))
    }
  }

  if (loading) {
    return (
      <div className="flex w-full items-center justify-center p-16">
        <Loader2 className="size-8 animate-spin text-primary" />
      </div>
    )
  }

  if (!ticket || startingNew) {
    return (
      <div className="mx-auto flex w-full max-w-7xl flex-col gap-5 p-4 sm:gap-6 sm:p-6">
        {ticket && (
          <button
            type="button"
            onClick={() => setStartingNew(false)}
            className="w-fit text-xs font-bold text-muted-foreground hover:text-foreground"
          >
            ← Back to previous conversation
          </button>
        )}
        <StartConversationForm
          onCreated={(t) => {
            setTicket(t)
            setStartingNew(false)
          }}
        />
      </div>
    )
  }

  const isBotHandling = ticket.mode === "BOT"
  const isBotTyping = sending && isBotHandling

  return (
    <div className="mx-auto flex w-full max-w-4xl flex-col gap-4 p-4 sm:gap-5 sm:p-6">
      <div className="flex flex-col justify-between gap-2 sm:flex-row sm:items-center">
        <div>
          <div className="mb-1.5 inline-flex items-center gap-2 rounded-full border border-primary/20 bg-primary/10 px-3 py-1 text-xs font-bold text-primary">
            <MessageCircle className="size-3.5" /> Support
          </div>
          <h1 className="font-heading text-xl font-extrabold tracking-tight text-foreground sm:text-2xl">
            {ticket.subject}
          </h1>
        </div>

        {ticket.status === "RESOLVED" && (
          <div className="flex flex-wrap items-center gap-2">
            <span className="w-fit rounded-full border border-emerald-500/20 bg-emerald-500/10 px-3 py-1 text-xs font-bold text-emerald-600 dark:text-emerald-400">
              Resolved — reply to reopen
            </span>
            <Button
              type="button"
              variant="outline"
              size="sm"
              className="h-8 rounded-full text-xs font-bold"
              onClick={() => setStartingNew(true)}
            >
              Start new ticket
            </Button>
          </div>
        )}
      </div>

      <Card className="flex h-[65vh] flex-col overflow-hidden rounded-3xl border border-border/50 p-0 shadow-xs">
        <div className="flex-1 space-y-4 overflow-y-auto p-4 sm:p-5">
          <AnimatePresence initial={false}>
            {ticket.messages.map((message) => (
              <motion.div
                key={message.uuid}
                initial={{ opacity: 0, y: 8 }}
                animate={{ opacity: 1, y: 0 }}
              >
                <MessageBubble ticketUuid={ticket.uuid} message={message} />
              </motion.div>
            ))}
          </AnimatePresence>
          {isBotTyping && <TypingIndicator />}
          <div ref={bottomRef} />
        </div>

        <div className="border-t border-border/40 p-3 sm:p-4">
          {isBotHandling ? (
            <button
              type="button"
              onClick={() => void handleEscalate()}
              className="mb-2.5 flex w-full cursor-pointer items-center justify-center gap-1.5 rounded-2xl border border-border/50 bg-muted/40 py-2 text-xs font-bold text-foreground transition-colors hover:bg-muted/70"
            >
              <Headset className="size-3.5" /> Talk to a human
            </button>
          ) : (
            <p className="mb-2.5 flex items-center justify-center gap-1.5 text-center text-[11px] font-semibold text-muted-foreground">
              <Headset className="size-3.5" />
              {ticket.mode === "AWAITING_HUMAN"
                ? "Waiting for the next available agent..."
                : "Connected with a support agent"}
            </p>
          )}

          <form onSubmit={(e) => void handleSend(e)} className="flex items-end gap-2">
            <input ref={fileInputRef} type="file" accept="image/png,image/jpeg,image/webp" className="hidden" onChange={(e) => void handleAttach(e)} />
            <Button
              type="button"
              variant="outline"
              size="icon"
              disabled={uploading}
              onClick={() => fileInputRef.current?.click()}
              className="h-10 rounded-2xl"
              aria-label="Attach image"
            >
              {uploading ? <Loader2 className="size-4 animate-spin" /> : <Paperclip className="size-4" />}
            </Button>
            <Textarea
              value={body}
              onChange={(e) => setBody(e.target.value)}
              placeholder="Type a message..."
              rows={1}
              maxLength={2000}
              className="max-h-32 min-h-10 flex-1 resize-none rounded-2xl"
              onKeyDown={(e) => {
                if (e.key === "Enter" && !e.shiftKey) {
                  e.preventDefault()
                  void handleSend(e)
                }
              }}
            />
            <Button type="submit" disabled={sending || !body.trim()} size="icon" className="h-10 shrink-0 rounded-2xl">
              {sending ? <Loader2 className="size-4 animate-spin" /> : <Send className="size-4" />}
            </Button>
          </form>
        </div>
      </Card>
    </div>
  )
}
