export type Stat = {
  id: string
  value: string
  label: string
}

export const STATS: Stat[] = [
  { id: "workers", value: "50k+", label: "Active workers" },
  { id: "tasks", value: "2M+", label: "Tasks completed" },
  { id: "paid", value: "₦1.8B+", label: "Paid out to workers" },
  { id: "countries", value: "180+", label: "Countries supported" },
]
