import type { TaskCategory } from "@/lib/api/taskCategories"
import { getTaskCategoryIcon } from "@/lib/api/taskCategoryIcons"

const COLOR_CLASSES = [
  "bg-purple-500/10 text-purple-600 dark:text-purple-400",
  "bg-teal-500/10 text-teal-600 dark:text-teal-400",
  "bg-pink-500/10 text-pink-600 dark:text-pink-400",
  "bg-emerald-500/10 text-emerald-600 dark:text-emerald-400",
]

interface TaskCategoriesCardProps {
  categories: TaskCategory[]
}

export function TaskCategoriesCard({ categories }: TaskCategoriesCardProps) {
  return (
    <div className="group relative flex h-full flex-col justify-between overflow-hidden rounded-3xl border-0 bg-card p-5.5 shadow-[0_4px_20px_-4px_rgba(0,0,0,0.05)] transition-all duration-300 before:absolute before:top-0 before:right-0 before:left-0 before:h-[2.5px] before:rounded-t-3xl before:bg-linear-to-r before:from-primary/50 before:via-emerald-400/30 before:to-transparent hover:shadow-[0_8px_30px_-6px_rgba(0,0,0,0.08)]">
      <div className="flex flex-col gap-0.5 border-b border-muted/30 pb-2">
        <h3 className="font-heading text-xs font-extrabold text-foreground">
          Task Categories
        </h3>
        <p className="text-[9px] font-semibold text-muted-foreground uppercase">
          Immediate access micro-jobs
        </p>
      </div>
      <div className="mt-3 grid grid-cols-2 gap-3 sm:grid-cols-4">
        {categories.map((category, index) => {
          const Icon = getTaskCategoryIcon(category.icon)
          const color = COLOR_CLASSES[index % COLOR_CLASSES.length]

          return (
            <button
              key={category.uuid}
              className="group/cat flex cursor-pointer flex-col items-center justify-center gap-2 rounded-2xl border-0 bg-muted/30 p-3 shadow-2xs transition-all duration-200 hover:-translate-y-0.5 hover:bg-muted/60 hover:shadow-xs"
            >
              <span
                className={`flex size-10 items-center justify-center rounded-xl shadow-2xs transition-transform duration-200 group-hover/cat:scale-105 ${color}`}
              >
                <Icon className="size-5" />
              </span>
              <span className="text-center text-[11px] font-bold text-foreground">
                {category.name}
              </span>
            </button>
          )
        })}
      </div>
    </div>
  )
}
