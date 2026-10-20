import * as React from "react"

import { cn } from "@/lib/utils"

type InteractiveGridProps = {
  rows?: number
  cols?: number
  cellSize?: number
  className?: string
}

const RIPPLE_RADIUS = 10
const RIPPLE_STEP_MS = 50
const RIPPLE_CLEAR_MS = 2000

export function InteractiveGrid({
  rows = 12,
  cols = 30,
  cellSize = 56,
  className,
}: InteractiveGridProps) {
  const [clicked, setClicked] = React.useState<{ row: number; col: number } | null>(null)
  const gridRef = React.useRef<HTMLDivElement>(null)
  const clearTimer = React.useRef<ReturnType<typeof setTimeout> | undefined>(undefined)

  React.useEffect(() => () => clearTimeout(clearTimer.current), [])

  const handleClick = (e: React.MouseEvent<HTMLDivElement>) => {
    const rect = gridRef.current?.getBoundingClientRect()
    if (!rect) return
    const col = Math.floor((e.clientX - rect.left) / cellSize)
    const row = Math.floor((e.clientY - rect.top) / cellSize)
    if (row < 0 || row >= rows || col < 0 || col >= cols) return

    setClicked({ row, col })
    clearTimeout(clearTimer.current)
    clearTimer.current = setTimeout(() => setClicked(null), RIPPLE_CLEAR_MS)
  }

  return (
    <div
      aria-hidden
      className={cn(
        "absolute inset-0 overflow-hidden mask-[radial-gradient(ellipse_70%_75%_at_50%_40%,#000_35%,transparent_100%)]",
        className
      )}
    >
      <div
        ref={gridRef}
        onClick={handleClick}
        className="absolute top-0 left-1/2 grid -translate-x-1/2 cursor-pointer"
        style={{
          gridTemplateColumns: `repeat(${cols}, ${cellSize}px)`,
          gridAutoRows: `${cellSize}px`,
          width: cols * cellSize,
          height: rows * cellSize,
        }}
      >
        {Array.from({ length: rows * cols }, (_, i) => {
          const row = Math.floor(i / cols)
          const col = i % cols
          const distance = clicked
            ? Math.hypot(row - clicked.row, col - clicked.col)
            : Infinity
          const lit = distance < RIPPLE_RADIUS

          return (
            <div
              key={i}
              className={cn(
                "border border-primary/10",
                lit ? "landing-cell-ripple bg-primary/5" : "opacity-40"
              )}
              style={
                lit
                  ? ({ "--ripple-delay": `${distance * RIPPLE_STEP_MS}ms` } as React.CSSProperties)
                  : undefined
              }
            />
          )
        })}
      </div>
    </div>
  )
}
