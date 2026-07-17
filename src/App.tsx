import * as React from "react"

import { Button } from "@/components/ui/button"
import { AdminThemePage } from "@/pages/admin-theme-page"
import { ShowcasePage } from "@/pages/showcase-page"
import { cn } from "@/lib/utils"

type View = "home" | "showcase" | "admin"

const NAV_ITEMS: { view: View; label: string }[] = [
  { view: "home", label: "Home" },
  { view: "showcase", label: "Showcase" },
  { view: "admin", label: "Admin Theme" },
]

function Nav({
  view,
  onChange,
}: {
  view: View
  onChange: (view: View) => void
}) {
  return (
    <nav className="flex items-center gap-1 border-b border-border px-6 py-3">
      <span className="mr-4 font-heading text-sm font-semibold">Task Farm</span>
      {NAV_ITEMS.map((item) => (
        <button
          key={item.view}
          type="button"
          onClick={() => onChange(item.view)}
          className={cn(
            "rounded-md px-3 py-1.5 text-sm font-medium transition-colors",
            view === item.view
              ? "bg-primary/10 text-primary"
              : "text-muted-foreground hover:bg-muted hover:text-foreground"
          )}
        >
          {item.label}
        </button>
      ))}
    </nav>
  )
}

function HomeView() {
  return (
    <div className="flex min-h-[60vh] p-6">
      <div className="flex max-w-md min-w-0 flex-col gap-4 text-sm leading-loose">
        <div>
          <h1 className="font-medium">Project ready!</h1>
          <p>You may now add components and start building.</p>
          <p>
            Check out the <span className="font-medium">Showcase</span> page for
            toasts and modals, or <span className="font-medium">Admin Theme</span>{" "}
            to customize colors live.
          </p>
          <Button className="mt-2">Button</Button>
        </div>
        <div className="font-mono text-xs text-muted-foreground">
          (Press <kbd>d</kbd> to toggle dark mode)
        </div>
      </div>
    </div>
  )
}

export function App() {
  const [view, setView] = React.useState<View>("home")

  return (
    <div className="min-h-svh">
      <Nav view={view} onChange={setView} />
      {view === "home" ? <HomeView /> : null}
      {view === "showcase" ? <ShowcasePage /> : null}
      {view === "admin" ? <AdminThemePage /> : null}
    </div>
  )
}

export default App
