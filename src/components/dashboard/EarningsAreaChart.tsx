import * as React from "react"

import type { EarningsPoint } from "@/data/DashboardMock"
import { formatCurrency } from "@/lib/currency"

const VIEW_WIDTH = 600
const VIEW_HEIGHT = 240
const PAD_LEFT = 56
const PAD_RIGHT = 16
const PAD_TOP = 24
const PAD_BOTTOM = 28

function niceMax(max: number): number {
  if (max <= 0) return 10
  const magnitude = 10 ** Math.floor(Math.log10(max))
  const step = magnitude / 2
  return Math.ceil(max / step) * step
}

export function EarningsAreaChart({ data }: { data: EarningsPoint[] }) {
  const [hoverIndex, setHoverIndex] = React.useState<number | null>(null)
  const containerRef = React.useRef<HTMLDivElement>(null)

  const max = niceMax(Math.max(...data.map((d) => d.value), 1))
  const chartWidth = VIEW_WIDTH - PAD_LEFT - PAD_RIGHT
  const chartHeight = VIEW_HEIGHT - PAD_TOP - PAD_BOTTOM
  const xStep = data.length > 1 ? chartWidth / (data.length - 1) : 0

  const points = data.map((point, i) => ({
    ...point,
    x: PAD_LEFT + i * xStep,
    y: PAD_TOP + chartHeight - (point.value / max) * chartHeight,
  }))

  const linePath = points.map((p, i) => `${i === 0 ? "M" : "L"} ${p.x} ${p.y}`).join(" ")
  const areaPath = `${linePath} L ${points[points.length - 1].x} ${PAD_TOP + chartHeight} L ${points[0].x} ${PAD_TOP + chartHeight} Z`

  const gridSteps = 4
  const gridLines = Array.from({ length: gridSteps + 1 }, (_, i) => {
    const value = (max / gridSteps) * i
    const y = PAD_TOP + chartHeight - (value / max) * chartHeight
    return { value, y }
  })

  const last = points[points.length - 1]
  const hovered = hoverIndex !== null ? points[hoverIndex] : null

  function handlePointerMove(event: React.PointerEvent<HTMLDivElement>) {
    const container = containerRef.current
    if (!container) return
    const rect = container.getBoundingClientRect()
    const relativeX = ((event.clientX - rect.left) / rect.width) * VIEW_WIDTH
    let nearest = 0
    let nearestDist = Infinity
    points.forEach((p, i) => {
      const dist = Math.abs(p.x - relativeX)
      if (dist < nearestDist) {
        nearestDist = dist
        nearest = i
      }
    })
    setHoverIndex(nearest)
  }

  return (
    <div
      ref={containerRef}
      className="relative h-64 w-full"
      onPointerMove={handlePointerMove}
      onPointerLeave={() => setHoverIndex(null)}
    >
      <svg
        viewBox={`0 0 ${VIEW_WIDTH} ${VIEW_HEIGHT}`}
        className="h-full w-full overflow-visible"
        preserveAspectRatio="none"
      >
        {gridLines.map((line) => (
          <g key={line.value}>
            <line
              x1={PAD_LEFT}
              x2={VIEW_WIDTH - PAD_RIGHT}
              y1={line.y}
              y2={line.y}
              className="stroke-border"
              strokeWidth={1}
            />
            <text
              x={PAD_LEFT - 10}
              y={line.y}
              textAnchor="end"
              dominantBaseline="middle"
              className="fill-muted-foreground text-[10px]"
            >
              {Math.round(line.value / 1000)}k
            </text>
          </g>
        ))}

        <path d={areaPath} className="fill-primary/10" />
        <path
          d={linePath}
          fill="none"
          className="stroke-primary"
          strokeWidth={2}
          strokeLinejoin="round"
          strokeLinecap="round"
        />

        {hovered ? (
          <line
            x1={hovered.x}
            x2={hovered.x}
            y1={PAD_TOP}
            y2={PAD_TOP + chartHeight}
            className="stroke-muted-foreground/40"
            strokeWidth={1}
          />
        ) : null}

        <circle
          cx={last.x}
          cy={last.y}
          r={5}
          className="fill-primary stroke-background"
          strokeWidth={2}
        />
        {hovered && hoverIndex !== points.length - 1 ? (
          <circle
            cx={hovered.x}
            cy={hovered.y}
            r={5}
            className="fill-primary stroke-background"
            strokeWidth={2}
          />
        ) : null}

        {(() => {
          const labelText = formatCurrency(last.value)
          const labelWidth = labelText.length * 6.5 + 12
          const labelBelow = last.y < PAD_TOP + chartHeight / 2
          const labelY = labelBelow ? last.y + 18 : last.y - 14
          return (
            <g>
              <rect
                x={last.x - labelWidth}
                y={labelY - 13}
                width={labelWidth}
                height={18}
                rx={4}
                className="fill-card"
              />
              <text
                x={last.x - 6}
                y={labelY}
                textAnchor="end"
                className="fill-foreground text-[11px] font-medium"
              >
                {labelText}
              </text>
            </g>
          )
        })()}

        {points.map((p) => (
          <text
            key={p.label}
            x={p.x}
            y={VIEW_HEIGHT - 6}
            textAnchor="middle"
            className="fill-muted-foreground text-[10px]"
          >
            {p.label}
          </text>
        ))}
      </svg>

      {hovered ? (
        <div
          className="pointer-events-none absolute z-10 -translate-x-1/2 -translate-y-full rounded-lg border border-border bg-popover px-3 py-1.5 text-xs whitespace-nowrap text-popover-foreground shadow-md"
          style={{
            left: `${(hovered.x / VIEW_WIDTH) * 100}%`,
            top: `${(hovered.y / VIEW_HEIGHT) * 100 - 4}%`,
          }}
        >
          <p className="font-semibold">{formatCurrency(hovered.value)}</p>
          <p className="text-muted-foreground">{hovered.label}</p>
        </div>
      ) : null}
    </div>
  )
}
