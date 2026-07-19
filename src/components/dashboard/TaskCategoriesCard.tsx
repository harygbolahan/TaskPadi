import { Share2, MessageSquare, Tv, Zap } from "lucide-react"

export function TaskCategoriesCard() {
  const categories = [
    { icon: Share2, label: "Social Tasks", color: "bg-purple-500/10 text-purple-600 dark:text-purple-400" },
    { icon: MessageSquare, label: "Surveys", color: "bg-teal-500/10 text-teal-600 dark:text-teal-400" },
    { icon: Tv, label: "Media Tasks", color: "bg-pink-500/10 text-pink-600 dark:text-pink-400" },
    { icon: Zap, label: "App Testing", color: "bg-emerald-500/10 text-emerald-600 dark:text-emerald-400" },
  ]

  return (
    <div className="group relative overflow-hidden rounded-3xl bg-card border-0 p-5.5 shadow-[0_4px_20px_-4px_rgba(0,0,0,0.05)] hover:shadow-[0_8px_30px_-6px_rgba(0,0,0,0.08)] transition-all duration-300 h-full flex flex-col justify-between before:absolute before:top-0 before:left-0 before:right-0 before:h-[2.5px] before:bg-gradient-to-r before:from-primary/50 before:via-emerald-400/30 before:to-transparent before:rounded-t-3xl">
      <div className="flex flex-col gap-0.5 border-b border-muted/30 pb-2">
        <h3 className="font-heading text-xs font-extrabold text-foreground">Task Categories</h3>
        <p className="text-[9px] text-muted-foreground uppercase font-semibold">Immediate access micro-jobs</p>
      </div>
      <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 mt-3">
        {categories.map(({ icon: Icon, label, color }) => (
          <button
            key={label}
            className="flex flex-col items-center justify-center gap-2 p-3 bg-muted/30 rounded-2xl hover:bg-muted/60 hover:-translate-y-0.5 shadow-2xs hover:shadow-xs transition-all duration-200 cursor-pointer border-0 group/cat"
          >
            <span className={`flex size-10 items-center justify-center rounded-xl shadow-2xs transition-transform duration-200 group-hover/cat:scale-105 ${color}`}>
              <Icon className="size-5" />
            </span>
            <span className="text-[11px] font-bold text-foreground text-center">{label}</span>
          </button>
        ))}
      </div>
    </div>
  )
}
