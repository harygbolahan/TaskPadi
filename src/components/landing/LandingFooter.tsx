import * as React from "react"
import { Link } from "react-router-dom"
import { Leaf, Mail, Phone, Send, MessageCircle } from "lucide-react"

import { newsletterApi } from "@/lib/api/newsletter"
import { ApiError } from "@/lib/apiClient"
import { toast } from "@/lib/ToastManager"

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
        toast.success("Subscribed! Watch your inbox for high-paying task drops.")
      })
      .catch((err) => {
        const message =
          err instanceof ApiError
            ? err.fieldError("email") ?? err.message
            : "Something went wrong. Please try again."
        toast.error(message)
      })
      .finally(() => setIsSubmitting(false))
  }

  return (
    <footer className="w-full bg-[#F5F6FE] py-14 px-4 md:px-8 lg:px-16 2xl:px-[10%] text-[#424242] dark:bg-slate-950 dark:text-slate-300">
      <div className="mx-auto max-w-7xl">
        {/* Main Footer 4 Columns Grid */}
        <div className="grid grid-cols-1 gap-10 md:grid-cols-2 lg:grid-cols-4 pb-12">
          {/* Column 1: Brand & Social */}
          <div className="space-y-4">
            <Link to="/" className="flex items-center gap-2">
              <div className="flex size-9 items-center justify-center rounded-2xl bg-linear-to-tr from-[#3d4ef3] to-blue-500 text-white shadow-md shadow-[#3d4ef3]/20">
                <Leaf className="size-5" />
              </div>
              <span className="font-heading text-xl font-bold tracking-tight text-[#232434] dark:text-white">
                Task<span className="text-[#3d4ef3]">Farm</span>
              </span>
            </Link>

            <p className="text-sm leading-relaxed text-gray-600 dark:text-slate-400">
              Your trusted platform for digital micro-tasks, social engagements, and reliable daily online earnings.
            </p>

            {/* Social Icons matching RediProfiles */}
            <div className="flex items-center gap-3 pt-2">
              <a
                href="https://whatsapp.com"
                target="_blank"
                rel="noreferrer"
                aria-label="WhatsApp"
                className="flex size-9 items-center justify-center rounded-full bg-white text-[#3d4ef3] shadow-xs transition hover:bg-[#3d4ef3] hover:text-white dark:bg-slate-850"
              >
                <MessageCircle className="size-4.5" />
              </a>
              <a
                href="https://telegram.org"
                target="_blank"
                rel="noreferrer"
                aria-label="Telegram"
                className="flex size-9 items-center justify-center rounded-full bg-white text-[#3d4ef3] shadow-xs transition hover:bg-[#3d4ef3] hover:text-white dark:bg-slate-850"
              >
                <Send className="size-4.5" />
              </a>
              <a
                href="https://youtube.com"
                target="_blank"
                rel="noreferrer"
                aria-label="YouTube"
                className="flex size-9 items-center justify-center rounded-full bg-white text-[#3d4ef3] shadow-xs transition hover:bg-[#3d4ef3] hover:text-white dark:bg-slate-850"
              >
                <svg className="size-4.5" viewBox="0 0 24 24" fill="currentColor">
                  <path d="M23.498 6.186a3.016 3.016 0 0 0-2.122-2.136C19.505 3.545 12 3.545 12 3.545s-7.505 0-9.377.505A3.017 3.017 0 0 0 .502 6.186C0 8.07 0 12 0 12s0 3.93.502 5.814a3.016 3.016 0 0 0 2.122 2.136c1.871.505 9.376.505 9.376.505s7.505 0 9.377-.505a3.015 3.015 0 0 0 2.122-2.136C24 15.93 24 12 24 12s0-3.93-.502-5.814zM9.545 15.568V8.432L15.818 12l-6.273 3.568z"/>
                </svg>
              </a>
            </div>
          </div>

          {/* Column 2: Quick Links */}
          <div className="space-y-4">
            <h3 className="font-heading text-lg font-bold text-[#232434] dark:text-white">
              Quick Links
            </h3>
            <div className="flex flex-col space-y-2.5 text-sm text-gray-600 dark:text-slate-400">
              <a href="#how-it-works" className="transition hover:text-[#3d4ef3]">
                How It Works
              </a>
              <a href="#what-we-offer" className="transition hover:text-[#3d4ef3]">
                What We Offer
              </a>
              <a href="#why-us" className="transition hover:text-[#3d4ef3]">
                What Sets Us Apart
              </a>
              <a href="#tasks" className="transition hover:text-[#3d4ef3]">
                Task Marketplace
              </a>
              <a href="#testimonials" className="transition hover:text-[#3d4ef3]">
                Earner Reviews
              </a>
            </div>
          </div>

          {/* Column 3: Support */}
          <div className="space-y-4">
            <h3 className="font-heading text-lg font-bold text-[#232434] dark:text-white">
              Support
            </h3>
            <div className="flex flex-col space-y-2.5 text-sm text-gray-600 dark:text-slate-400">
              <Link to="/support" className="transition hover:text-[#3d4ef3]">
                Submit Ticket
              </Link>
              <a href="#faq" className="transition hover:text-[#3d4ef3]">
                Frequently Asked Questions
              </a>
              <a href="https://telegram.org" target="_blank" rel="noreferrer" className="transition hover:text-[#3d4ef3]">
                Earner Telegram Community
              </a>
              <a href="https://whatsapp.com" target="_blank" rel="noreferrer" className="transition hover:text-[#3d4ef3]">
                WhatsApp Help Desk
              </a>
            </div>
          </div>

          {/* Column 4: Contact & Newsletter */}
          <div className="space-y-4">
            <h3 className="font-heading text-lg font-bold text-[#232434] dark:text-white">
              Contact & Updates
            </h3>
            <div className="space-y-2.5 text-sm text-gray-600 dark:text-slate-400">
              <div className="flex items-center gap-2">
                <Mail className="size-4 text-[#3d4ef3]" />
                <span>support@taskfarm.co</span>
              </div>
              <div className="flex items-center gap-2">
                <Phone className="size-4 text-[#3d4ef3]" />
                <span>+234 90 687 366</span>
              </div>
            </div>

            <form onSubmit={handleSubmitNewsletter} className="mt-4 flex flex-col gap-2">
              <p className="text-xs font-semibold text-gray-500 dark:text-slate-400">
                Get notified of top-paying task drops
              </p>
              <div className="flex gap-2">
                <input
                  type="email"
                  required
                  placeholder="Enter your email"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  className="w-full rounded-full border border-gray-200 bg-white px-4 py-2 text-xs focus:border-[#3d4ef3] focus:outline-hidden dark:border-slate-800 dark:bg-slate-900"
                />
                <button
                  type="submit"
                  disabled={isSubmitting}
                  className="rounded-full bg-[#3d4ef3] px-4 py-2 text-xs font-bold text-white transition hover:bg-blue-700 disabled:opacity-60"
                >
                  Join
                </button>
              </div>
            </form>
          </div>
        </div>

        {/* Bottom Section */}
        <div className="border-t border-gray-200/80 pt-8 dark:border-slate-800">
          <div className="flex flex-col items-center justify-between gap-4 md:flex-row">
            {/* Legal Links */}
            <div className="flex gap-6 text-sm text-gray-600 dark:text-slate-400">
              <Link to="/privacy" className="transition hover:text-[#3d4ef3]">
                Privacy Policy
              </Link>
              <Link to="/terms" className="transition hover:text-[#3d4ef3]">
                Terms of Service
              </Link>
            </div>

            {/* Copyright */}
            <div className="text-center md:text-right">
              <p className="text-sm text-gray-600 dark:text-slate-400">
                © {new Date().getFullYear()} Task Farm LTD. All rights reserved.
              </p>
              <p className="mt-0.5 text-xs text-gray-500 dark:text-slate-500">
                Part of the TaskHQ digital ecosystem
              </p>
            </div>
          </div>
        </div>
      </div>
    </footer>
  )
}
