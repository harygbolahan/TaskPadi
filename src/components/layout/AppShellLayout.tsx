import { Link, NavLink, Outlet } from "react-router-dom"
import { Bell } from "lucide-react"

import { Avatar, AvatarFallback } from "@/components/ui/Avatar"
import { ThemeToggle } from "@/components/ThemeToggle"
import { SIDEBAR_NAV_ITEMS } from "@/data/SidebarNavItems"
import { cn } from "@/lib/utils"

export function AppShellLayout() {
  return (
    <div className="flex min-h-svh">
      <aside
        id="sidebar"
        className="sticky top-0 hidden h-svh w-60 shrink-0 flex-col gap-1 border-r border-border p-4 md:flex"
      >
        <Link to="/" className="mb-6 flex items-center gap-2 px-2">
          <span className="flex size-9 shrink-0 items-center justify-center rounded-lg bg-primary font-heading text-sm font-semibold text-primary-foreground">
            TF
          </span>
          <span className="font-heading text-base font-semibold">Task Farm</span>
        </Link>

        {SIDEBAR_NAV_ITEMS.map((item) => (
          <NavLink
            key={item.to}
            to={item.to}
            className={({ isActive }) =>
              cn(
                "flex items-center gap-3 rounded-xl px-3 py-2.5 text-sm font-medium text-muted-foreground transition-colors hover:bg-muted hover:text-foreground",
                isActive && "bg-primary/10 text-primary hover:bg-primary/10 hover:text-primary"
              )
            }
          >
            <item.icon className="size-5 shrink-0" />
            {item.label}
          </NavLink>
        ))}
      </aside>

      <div className="flex min-w-0 flex-1 flex-col">
        <header className="flex items-center justify-between border-b border-border px-6 py-3">
          <Link to="/" className="font-heading text-sm font-semibold md:hidden">
            Task Farm
          </Link>
          <span className="hidden md:block" />
          <div className="flex items-center gap-4">
            <ThemeToggle />
            <NavLink
              to="/notifications"
              className="relative text-muted-foreground hover:text-foreground"
            >
              <Bell className="size-5" />
              <span className="absolute -top-0.5 -right-0.5 size-2 rounded-full bg-primary" />
            </NavLink>
            <NavLink to="/profile" className="flex items-center gap-2">
              <Avatar size="sm">
                <AvatarFallback>JD</AvatarFallback>
              </Avatar>
              <span className="hidden text-sm font-medium sm:inline">Jamie Doe</span>
            </NavLink>
          </div>
        </header>

        <main className="flex-1">
          <Outlet />
        </main>
      </div>
    </div>
  )
}
