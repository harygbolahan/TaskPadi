import * as React from "react"
import { Link } from "react-router-dom"
import { Mail, Phone, Send, MessageCircle } from "lucide-react"

import { YoutubeIcon } from "@/components/landing/SocialIcons"

import { newsletterApi } from "@/lib/api/newsletter"
import { ApiError } from "@/lib/apiClient"
import { toast } from "@/lib/ToastManager"
import { BrandLogo } from "@/components/brand/BrandLogo"

export function LandingFooter() {
  const [email, setEmail] = React.useState("")
  const [isSubmitting, setIsSubmitting] = React.useState(false)

  const handleSubmitNewsletter = (e: React.FormEvent) => {
    e.preventDefault()
    if (isSubmitting || !email.trim()) return

    setIsSubmitting(true)
    newsletterApi
      .subscribe(email)
      .then(() => {
        setEmail("")
        toast.success(
          "Subscribed! Watch your inbox for high-paying task drops."
        )
      })
      .catch((err) => {
        const message =
          err instanceof ApiError
            ? (err.fieldError("email") ?? err.message)
            : "Something went wrong. Please try again."
        toast.error(message)
      })
      .finally(() => setIsSubmitting(false))
  }

  const columnTitle =
    "font-heading text-base font-semibold text-foreground mb-4"
  const linkClass = "text-muted-foreground transition-colors hover:text-primary"
  const socialClass =
    "flex size-9 items-center justify-center rounded-full bg-muted text-muted-foreground transition-colors hover:bg-primary hover:text-primary-foreground"

  return (
    <footer className="border-t border-border bg-background px-4 py-14">
      <div className="mx-auto max-w-7xl">
        <div className="grid grid-cols-1 gap-10 pb-12 md:grid-cols-2 lg:grid-cols-4">
          <div>
            <Link
              to="/"
              aria-label="Taskpadi home"
              className="flex items-center"
            >
              <BrandLogo className="h-8" />
            </Link>
            <p className="mt-4 text-sm leading-relaxed text-muted-foreground">
              The most trusted platform connecting task creators with earners —
              micro-tasks, social engagements, and reliable daily online
              earnings.
            </p>
            <div className="mt-5 flex items-center gap-3">
              <a
                href="https://whatsapp.com"
                target="_blank"
                rel="noreferrer"
                aria-label="WhatsApp"
                className={socialClass}
              >
                <MessageCircle className="size-4" />
              </a>
              <a
                href="https://telegram.org"
                target="_blank"
                rel="noreferrer"
                aria-label="Telegram"
                className={socialClass}
              >
                <Send className="size-4" />
              </a>
              <a
                href="https://youtube.com"
                target="_blank"
                rel="noreferrer"
                aria-label="YouTube"
                className={socialClass}
              >
                <YoutubeIcon className="size-4" />
              </a>
            </div>
          </div>

          <div>
            <h4 className={columnTitle}>Product</h4>
            <ul className="space-y-2.5 text-sm">
              <li>
                <a href="#features" className={linkClass}>
                  Features
                </a>
              </li>
              <li>
                <a href="#how-it-works" className={linkClass}>
                  How It Works
                </a>
              </li>
              <li>
                <a href="#tasks" className={linkClass}>
                  Task Marketplace
                </a>
              </li>
              <li>
                <a href="#testimonials" className={linkClass}>
                  Testimonials
                </a>
              </li>
            </ul>
          </div>

          <div>
            <h4 className={columnTitle}>Support</h4>
            <ul className="space-y-2.5 text-sm">
              <li>
                <Link to="/support" className={linkClass}>
                  Submit a Ticket
                </Link>
              </li>
              <li>
                <a href="#faq" className={linkClass}>
                  FAQ
                </a>
              </li>
              <li>
                <a
                  href="https://telegram.org"
                  target="_blank"
                  rel="noreferrer"
                  className={linkClass}
                >
                  Telegram Community
                </a>
              </li>
              <li>
                <a
                  href="https://whatsapp.com"
                  target="_blank"
                  rel="noreferrer"
                  className={linkClass}
                >
                  WhatsApp Help Desk
                </a>
              </li>
            </ul>
          </div>

          <div>
            <h4 className={columnTitle}>Contact &amp; Updates</h4>
            <ul className="space-y-2.5 text-sm text-muted-foreground">
              <li className="flex items-center gap-2">
                <Mail className="size-4 text-primary" />
                <span>support@taskpadi.ng</span>
              </li>
              <li className="flex items-center gap-2">
                <Phone className="size-4 text-primary" />
                <span>+234 90 687 366</span>
              </li>
            </ul>

            <form onSubmit={handleSubmitNewsletter} className="mt-5">
              <label
                htmlFor="landing-newsletter"
                className="text-xs font-semibold text-muted-foreground"
              >
                Get notified of top-paying task drops
              </label>
              <div className="mt-2 flex gap-2">
                <input
                  id="landing-newsletter"
                  type="email"
                  required
                  placeholder="Enter your email"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  className="w-full rounded-full border border-border bg-background px-4 py-2 text-xs focus:border-primary focus:outline-hidden"
                />
                <button
                  type="submit"
                  disabled={isSubmitting}
                  className="rounded-full bg-primary px-4 py-2 text-xs font-bold text-primary-foreground transition hover:bg-primary/90 disabled:opacity-60"
                >
                  Join
                </button>
              </div>
            </form>
          </div>
        </div>

        <div className="flex flex-col items-center justify-between gap-4 border-t border-border pt-8 text-sm text-muted-foreground md:flex-row">
          <div className="flex gap-6">
            <Link to="/privacy" className={linkClass}>
              Privacy Policy
            </Link>
            <Link to="/terms" className={linkClass}>
              Terms of Service
            </Link>
          </div>
          <p>
            &copy; {new Date().getFullYear()} Taskpadi LTD. All rights reserved.
          </p>
        </div>
      </div>
    </footer>
  )
}
