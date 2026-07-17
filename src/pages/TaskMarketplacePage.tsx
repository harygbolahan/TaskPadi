import * as React from "react"
import { Search } from "lucide-react"

import { Input } from "@/components/ui/Input"
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/Select"
import { TaskCard } from "@/components/TaskCard"
import { CATEGORIES, COUNTRIES, PLATFORMS, TASKS } from "@/data/Tasks"

const SORT_OPTIONS = [
  { value: "reward-desc", label: "Highest reward" },
  { value: "reward-asc", label: "Lowest reward" },
  { value: "time-asc", label: "Quickest first" },
]

export function TaskMarketplacePage() {
  const [search, setSearch] = React.useState("")
  const [platform, setPlatform] = React.useState(PLATFORMS[0])
  const [category, setCategory] = React.useState(CATEGORIES[0])
  const [country, setCountry] = React.useState(COUNTRIES[0])
  const [sort, setSort] = React.useState(SORT_OPTIONS[0].value)

  const filteredTasks = React.useMemo(() => {
    let result = TASKS.filter((task) => {
      const matchesSearch = task.title.toLowerCase().includes(search.toLowerCase())
      const matchesPlatform = platform === PLATFORMS[0] || task.platform === platform
      const matchesCategory = category === CATEGORIES[0] || task.category === category
      const matchesCountry = country === COUNTRIES[0] || task.country === country
      return matchesSearch && matchesPlatform && matchesCategory && matchesCountry
    })

    result = [...result].sort((a, b) => {
      if (sort === "reward-desc") return b.reward - a.reward
      if (sort === "reward-asc") return a.reward - b.reward
      return a.estimatedMinutes - b.estimatedMinutes
    })

    return result
  }, [search, platform, category, country, sort])

  return (
    <div className="flex flex-col gap-6 p-6">
      <div>
        <h1 className="text-2xl font-semibold">Task marketplace</h1>
        <p className="mt-1 text-sm text-muted-foreground">
          Browse available tasks and start earning right away.
        </p>
      </div>

      <div className="flex flex-col gap-3 lg:flex-row lg:items-center">
        <div className="relative flex-1">
          <Search className="absolute top-1/2 left-2.5 size-4 -translate-y-1/2 text-muted-foreground" />
          <Input
            placeholder="Search tasks..."
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            className="pl-8"
          />
        </div>

        <div className="grid grid-cols-2 gap-3 lg:flex">
          <Select value={platform} onValueChange={(v) => setPlatform(v as string)}>
            <SelectTrigger className="w-full lg:w-40">
              <SelectValue placeholder="Platform" />
            </SelectTrigger>
            <SelectContent>
              {PLATFORMS.map((p) => (
                <SelectItem key={p} value={p}>
                  {p}
                </SelectItem>
              ))}
            </SelectContent>
          </Select>

          <Select value={category} onValueChange={(v) => setCategory(v as string)}>
            <SelectTrigger className="w-full lg:w-40">
              <SelectValue placeholder="Category" />
            </SelectTrigger>
            <SelectContent>
              {CATEGORIES.map((c) => (
                <SelectItem key={c} value={c}>
                  {c}
                </SelectItem>
              ))}
            </SelectContent>
          </Select>

          <Select value={country} onValueChange={(v) => setCountry(v as string)}>
            <SelectTrigger className="w-full lg:w-40">
              <SelectValue placeholder="Country" />
            </SelectTrigger>
            <SelectContent>
              {COUNTRIES.map((c) => (
                <SelectItem key={c} value={c}>
                  {c}
                </SelectItem>
              ))}
            </SelectContent>
          </Select>

          <Select value={sort} onValueChange={(v) => setSort(v as string)}>
            <SelectTrigger className="w-full lg:w-40">
              <SelectValue placeholder="Sort by" />
            </SelectTrigger>
            <SelectContent>
              {SORT_OPTIONS.map((option) => (
                <SelectItem key={option.value} value={option.value}>
                  {option.label}
                </SelectItem>
              ))}
            </SelectContent>
          </Select>
        </div>
      </div>

      {filteredTasks.length === 0 ? (
        <p className="py-12 text-center text-sm text-muted-foreground">
          No tasks match your filters.
        </p>
      ) : (
        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {filteredTasks.map((task) => (
            <TaskCard key={task.id} task={task} />
          ))}
        </div>
      )}
    </div>
  )
}
