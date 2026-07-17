import { cn } from "@/lib/utils"

export function EarningsChart({
  data,
}: {
  data: { label: string; value: number }[]
}) {
  const max = Math.max(...data.map((d) => d.value))

  return (
    <div className="flex h-40 items-end justify-between gap-2">
      {data.map((point, index) => (
        <div key={point.label} className="flex flex-1 flex-col items-center gap-2">
          <div className="flex h-32 w-full items-end">
            <div
              className={cn(
                "w-full rounded-md bg-muted transition-all",
                index === data.length - 1 && "bg-primary"
              )}
              style={{ height: `${Math.max((point.value / max) * 100, 6)}%` }}
            />
          </div>
          <span className="text-xs text-muted-foreground">{point.label}</span>
        </div>
      ))}
    </div>
  )
}
