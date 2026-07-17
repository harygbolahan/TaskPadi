import * as React from "react"
import { Link, NavLink, Outlet } from "react-router-dom"
import { Bell, ChevronDown, Menu, X } from "lucide-react"

import { Avatar, AvatarFallback } from "@/components/ui/Avatar"
import { ThemeToggle } from "@/components/ThemeToggle"
import { SIDEBAR_NAV_GROUPS } from "@/data/SidebarNavItems"
import { cn } from "@/lib/utils"

function SidebarNav({ onNavigate }: { onNavigate?: () => void }) {
  return (
    <nav className="flex flex-col gap-4">
      {SIDEBAR_NAV_GROUPS.map((group) => (
        <div key={group.label} className="flex flex-col gap-1">
          <p className="px-3 text-[10px] font-semibold tracking-wider text-neutral-500 uppercase">
            {group.label}
          </p>
          {group.items.map((item) => (
            <NavLink
              key={item.to}
              to={item.to}
              onClick={onNavigate}
              className={({ isActive }) =>
                cn(
                  "flex items-center gap-3 rounded-xl px-3 py-2.5 text-sm font-medium text-neutral-400 transition-colors hover:bg-white/5 hover:text-white",
                  isActive && "bg-white/10 text-white"
                )
              }
            >
              <item.icon className="size-5 shrink-0" />
              {item.label}
            </NavLink>
          ))}
        </div>
      ))}
    </nav>
  )
}

export function AppShellLayout() {
  const [mobileNavOpen, setMobileNavOpen] = React.useState(false)

  return (
    <div className="flex min-h-svh">
      <aside
        id="sidebar"
        className="sticky top-0 hidden h-svh w-64 shrink-0 flex-col overflow-y-auto bg-neutral-950 p-4 md:flex"
      >
        <Link to="/" className="mb-6 flex items-center gap-2 px-2">
          <span className="flex size-9 shrink-0 items-center justify-center rounded-lg bg-primary font-heading text-sm font-semibold text-white">
            TF
          </span>
          <span className="font-heading text-base font-semibold text-white">Task Farm</span>
        </Link>

        <SidebarNav />
      </aside>

      <div className="flex min-w-0 flex-1 flex-col">
        <header className="flex items-center justify-between border-b border-border px-4 py-3 sm:px-6">
          <div className="flex items-center gap-2">
            <button
              type="button"
              className="inline-flex size-9 items-center justify-center rounded-md text-foreground md:hidden"
              onClick={() => setMobileNavOpen((v) => !v)}
              aria-label="Toggle navigation menu"
            >
              {mobileNavOpen ? <X className="size-5" /> : <Menu className="size-5" />}
            </button>
            <Link to="/" className="font-heading text-sm font-semibold md:hidden">
              Task Farm
            </Link>
          </div>

          <div className="flex items-center gap-3 sm:gap-4">
            <ThemeToggle />
            <NavLink
              to="/notifications"
              className="relative text-muted-foreground hover:text-foreground"
            >
              <Bell className="size-5" />
              <span className="absolute -top-0.5 -right-0.5 size-2 rounded-full bg-primary" />
            </NavLink>
            <NavLink to="/profile" className="flex items-center gap-1.5">
              <Avatar size="sm">
                <AvatarFallback>JD</AvatarFallback>
              </Avatar>
              <span className="hidden text-sm font-medium sm:inline">Jamie Doe</span>
              <ChevronDown className="hidden size-3.5 text-muted-foreground sm:inline" />
            </NavLink>
          </div>
        </header>

        {mobileNavOpen ? (
          <div className="animate-in fade-in slide-in-from-top-2 bg-neutral-950 p-4 duration-200 md:hidden">
            <SidebarNav onNavigate={() => setMobileNavOpen(false)} />
          </div>
        ) : null}

        <main className="flex-1">
          <Outlet />
        </main>
      </div>
    </div>
  )
}
