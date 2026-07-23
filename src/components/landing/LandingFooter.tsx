import * as React from "react"
import { Link } from "react-router-dom"
import { AtSign, Send, Leaf, Loader2, Check } from "lucide-react"

import { Separator } from "@/components/ui/Separator"
import { newsletterApi } from "@/lib/api/newsletter"
import { ApiError } from "@/lib/apiClient"
import { toast } from "@/lib/ToastManager"

const FOOTER_COLUMNS = [
  {
    title: "Product",
    links: [
      { label: "How it works", href: "#how-it-works" },
      { label: "Tasks", href: "#tasks" },
      { label: "Earnings", href: "#features" },
    ],
  },
  {
    title: "Company",
    links: [
      { label: "About Us", href: "#" },
      { label: "Careers", href: "#" },
      { label: "Contact Support", href: "#" },
    ],
  },
  {
    title: "Legal",
    links: [
      { label: "Privacy policy", href: "/privacy" },
      { label: "Terms of service", href: "/terms" },
      { label: "Task Rules", href: "#" },
    ],
  },
]

export function LandingFooter() {
  const [email, setEmail] = React.useState("")
  const [isSubmitting, setIsSubmitting] = React.useState(false)
  const [isSubscribed, setIsSubscribed] = React.useState(false)

  const handleSubmitNewsletter = (e: React.FormEvent) => {
    e.preventDefault()
    if (isSubmitting) return

    setIsSubmitting(true)
    newsletterApi
      .subscribe(email)
      .then(() => {
        setIsSubscribed(true)
        setEmail("")
        toast.success("You're subscribed! Watch your inbox for new tasks.")
      })
      .catch((err) => {
        const message = err instanceof ApiError ? err.fieldError("email") ?? err.message : "Something went wrong. Please try again."
        toast.error(message)
      })
      .finally(() => setIsSubmitting(false))
  }

  return (
    <footer className="border-t border-border/60 bg-muted/20">
      <div className="mx-auto max-w-6xl px-6 py-16">
        <div className="grid grid-cols-1 gap-8 sm:grid-cols-12">
          {/* Logo & Operational Status Column (col-span-3) */}
          <div className="flex flex-col gap-3 sm:col-span-3">
            <Link
              to="/"
              className="flex items-center gap-2 font-heading text-lg font-bold tracking-tight text-foreground transition-transform hover:scale-[1.02]"
            >
              <div className="flex size-7 items-center justify-center rounded-lg bg-linear-to-tr from-primary to-emerald-400 text-primary-foreground">
                <Leaf className="size-4" />
              </div>
              <span className="bg-linear-to-r from-foreground to-foreground/80 bg-clip-text text-transparent">
                Task Farm
              </span>
            </Link>
            <p className="max-w-[22ch] text-xs leading-relaxed text-muted-foreground sm:text-sm">
              Earn money completing simple digital social and media tasks.
            </p>

            {/* Pulsing Status indicator */}
            <div className="mt-1 flex items-center gap-2">
              <span className="relative flex size-2.5">
                <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-emerald-400 opacity-75"></span>
                <span className="relative inline-flex size-2.5 rounded-full bg-emerald-500"></span>
              </span>
              <span className="text-[10px] font-bold tracking-wider text-emerald-600 uppercase">
                All systems operational
              </span>
            </div>
          </div>

          {/* Links Columns (col-span-6: 3 columns of col-span-2) */}
          {FOOTER_COLUMNS.map((column) => (
            <div key={column.title} className="sm:col-span-2">
              <p className="text-xs font-bold tracking-wide text-foreground sm:text-sm">
                {column.title}
              </p>
              <ul className="mt-4 flex flex-col gap-2.5">
                {column.links.map((link) => {
                  const isHashOrExternal =
                    link.href.startsWith("#") || link.href.startsWith("http")
                  return (
                    <li key={link.label}>
                      {isHashOrExternal ? (
                        <a
                          href={link.href}
                          className="group relative text-xs text-muted-foreground transition-colors duration-200 hover:text-foreground sm:text-sm"
                        >
                          {link.label}
                          <span className="absolute bottom-0 left-0 h-px w-0 bg-primary transition-all duration-200 group-hover:w-full" />
                        </a>
                      ) : (
                        <Link
                          to={link.href}
                          className="group relative text-xs text-muted-foreground transition-colors duration-200 hover:text-foreground sm:text-sm"
                        >
                          {link.label}
                          <span className="absolute bottom-0 left-0 h-px w-0 bg-primary transition-all duration-200 group-hover:w-full" />
                        </Link>
                      )}
                    </li>
                  )
                })}
              </ul>
            </div>
          ))}

          {/* Newsletter signup column (col-span-3) */}
          <div className="flex flex-col gap-2 sm:col-span-3">
            <p className="text-xs font-bold tracking-wide text-foreground sm:text-sm">
              Stay Updated
            </p>
            <p className="mt-1 text-xs leading-relaxed text-muted-foreground">
              Subscribe to get alerts when new high-paying tasks are available.
            </p>
            <form onSubmit={handleSubmitNewsletter} className="mt-3 flex gap-2">
              <input
                type="email"
                required
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                disabled={isSubmitting}
                placeholder="Your email"
                className="h-10 w-full rounded-xl border border-border/70 bg-background/50 px-3 text-xs focus:ring-1 focus:ring-primary focus:outline-none disabled:opacity-60"
              />
              <button
                type="submit"
                disabled={isSubmitting}
                className="flex h-10 shrink-0 cursor-pointer items-center justify-center gap-1.5 rounded-xl bg-primary px-3 text-xs font-bold text-primary-foreground shadow-sm transition-colors hover:bg-primary/95 disabled:cursor-not-allowed disabled:opacity-70"
              >
                {isSubmitting ? (
                  <Loader2 className="size-3.5 animate-spin" />
                ) : isSubscribed ? (
                  <Check className="size-3.5" />
                ) : (
                  "Join"
                )}
              </button>
            </form>
          </div>
        </div>

        <Separator className="my-10 opacity-65" />

        <div className="flex flex-col gap-5 sm:flex-row sm:items-center sm:justify-between">
          <p className="text-xs text-muted-foreground">
            © {new Date().getFullYear()} Task Farm. All rights reserved. Made
            for creators and workers.
          </p>

          {/* Social Icons */}
          <div className="flex gap-2">
            <a
              href="#"
              aria-label="X (Twitter)"
              className="flex size-8.5 items-center justify-center rounded-lg border border-border/80 text-muted-foreground transition-all duration-200 hover:border-primary/45 hover:bg-primary/5 hover:text-primary"
            >
              <AtSign className="size-4" />
            </a>
            <a
              href="#"
              aria-label="Telegram"
              className="flex size-8.5 items-center justify-center rounded-lg border border-border/80 text-muted-foreground transition-all duration-200 hover:border-primary/45 hover:bg-primary/5 hover:text-primary"
            >
              <Send className="size-4" />
            </a>
            <a
              href="#"
              aria-label="YouTube"
              className="flex size-8.5 items-center justify-center rounded-lg border border-border/80 text-muted-foreground transition-all duration-200 hover:border-primary/45 hover:bg-primary/5 hover:text-primary"
            >
              <svg
                className="size-4"
                fill="currentColor"
                viewBox="0 0 24 24"
                aria-hidden="true"
              >
                <path
                  fillRule="evenodd"
                  d="M19.812 5.418c.861.23 1.538.907 1.768 1.768C22 8.68 22 12 22 12s0 3.32-.42 4.814a2.44 2.44 0 0 1-1.768 1.768C18.32 19 12 19 12 19s-6.32 0-7.814-.418a2.44 2.44 0 0 1-1.768-1.768C2 15.32 2 12 2 12s0-3.32.418-4.814a2.44 2.44 0 0 1 1.768-1.768C5.68 5 12 5 12 5s6.32 0 7.812.418ZM10 9v6l5.5-3L10 9Z"
                  clipRule="evenodd"
                />
              </svg>
            </a>
            <a
              href="#"
              aria-label="GitHub"
              className="flex size-8.5 items-center justify-center rounded-lg border border-border/80 text-muted-foreground transition-all duration-200 hover:border-primary/45 hover:bg-primary/5 hover:text-primary"
            >
              <svg
                className="size-4"
                fill="currentColor"
                viewBox="0 0 24 24"
                aria-hidden="true"
              >
                <path
                  fillRule="evenodd"
                  d="M12 2C6.477 2 2 6.484 2 12.017c0 4.425 2.865 8.18 6.839 9.504.5.092.682-.217.682-.483 0-.237-.008-.868-.013-1.703-2.782.605-3.369-1.343-3.369-1.343-.454-1.158-1.11-1.466-1.11-1.466-.908-.62.069-.608.069-.608 1.003.07 1.53 1.032 1.53 1.032.892 1.53 2.341 1.088 2.91.832.092-.647.35-1.088.636-1.338-2.22-.253-4.555-1.113-4.555-4.951 0-1.093.39-1.988 1.029-2.688-.103-.253-.446-1.272.098-2.65 0 0 .84-.27 2.75 1.026A9.564 9.564 0 0 1 12 6.844c.85.004 1.705.115 2.504.337 1.909-1.296 2.747-1.027 2.747-1.027.546 1.379.202 2.398.1 2.651.64.7 1.028 1.595 1.028 2.688 0 3.848-2.339 4.695-4.566 4.943.359.309.678.92.678 1.855 0 1.338-.012 2.419-.012 2.747 0 .268.18.58.688.482A10.019 10.019 0 0 0 22 12.017C22 6.484 17.522 2 12 2Z"
                  clipRule="evenodd"
                />
              </svg>
            </a>
          </div>
        </div>
      </div>
    </footer>
  )
}
