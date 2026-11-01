import { Link } from "react-router-dom"

import { cn } from "@/lib/utils"

const TABS = [
  { id: "available", to: "/tasks", label: "Available Tasks" },
  { id: "mine", to: "/my-tasks", label: "My Tasks" },
] as const

/** Switches between the task marketplace and the user's own task history. */
export function TasksTabs({ active }: { active: "available" | "mine" }) {
  return (
    <div className="grid w-full grid-cols-2 gap-1 rounded-2xl bg-muted/60 p-1 sm:w-fit">
      {TABS.map((tab) => (
        <Link
          key={tab.id}
          to={tab.to}
          aria-current={tab.id === active ? "page" : undefined}
          className={cn(
            "rounded-xl px-4 py-2 text-center text-xs font-bold transition-colors sm:px-6",
            tab.id === active
              ? "bg-card text-primary shadow-xs"
              : "text-muted-foreground hover:text-foreground"
          )}
        >
          {tab.label}
        </Link>
      ))}
    </div>
  )
}
