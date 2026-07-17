import { Link } from "react-router-dom"
import { AtSign, Rss, Send } from "lucide-react"

import { Separator } from "@/components/ui/Separator"

const FOOTER_COLUMNS = [
  {
    title: "Product",
    links: [
      { label: "How it works", href: "#how-it-works" },
      { label: "Tasks", href: "#tasks" },
      { label: "Features", href: "#features" },
    ],
  },
  {
    title: "Company",
    links: [
      { label: "About", href: "#" },
      { label: "Careers", href: "#" },
      { label: "Contact", href: "#" },
    ],
  },
  {
    title: "Legal",
    links: [
      { label: "Privacy policy", href: "#" },
      { label: "Terms of service", href: "#" },
    ],
  },
]

export function LandingFooter() {
  return (
    <footer className="border-t border-border">
      <div className="mx-auto max-w-6xl px-6 py-12">
        <div className="grid grid-cols-2 gap-8 sm:grid-cols-4">
          <div>
            <Link to="/" className="font-heading text-lg font-semibold">
              Task Farm
            </Link>
            <p className="mt-2 max-w-[20ch] text-sm text-muted-foreground">
              Earn money completing simple digital tasks.
            </p>
            <div className="mt-4 flex gap-3 text-muted-foreground">
              <a href="#" aria-label="X (Twitter)" className="hover:text-foreground">
                <AtSign className="size-4" />
              </a>
              <a href="#" aria-label="Telegram" className="hover:text-foreground">
                <Send className="size-4" />
              </a>
              <a href="#" aria-label="Blog" className="hover:text-foreground">
                <Rss className="size-4" />
              </a>
            </div>
          </div>

          {FOOTER_COLUMNS.map((column) => (
            <div key={column.title}>
              <p className="text-sm font-medium">{column.title}</p>
              <ul className="mt-3 flex flex-col gap-2">
                {column.links.map((link) => (
                  <li key={link.label}>
                    <a
                      href={link.href}
                      className="text-sm text-muted-foreground hover:text-foreground"
                    >
                      {link.label}
                    </a>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>

        <Separator className="my-8" />

        <p className="text-xs text-muted-foreground">
          © {new Date().getFullYear()} Task Farm. All rights reserved.
        </p>
      </div>
    </footer>
  )
}
