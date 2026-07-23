import * as React from "react"

import type { EarningsChartPoint } from "@/lib/api/wallet"
import { formatCurrency } from "@/lib/currency"

const VIEW_WIDTH = 600
const VIEW_HEIGHT = 240
const PAD_LEFT = 42
const PAD_RIGHT = 12
const PAD_TOP = 20
const PAD_BOTTOM = 24

function niceMax(max: number): number {
  if (max <= 0) return 10
  const magnitude = 10 ** Math.floor(Math.log10(max))
  const step = magnitude / 2
  return Math.ceil(max / step) * step
}

function getBezierPath(points: { x: number; y: number }[]): string {
  if (points.length === 0) return ""
  if (points.length === 1) return `M ${points[0].x} ${points[0].y}`
  
  let path = `M ${points[0].x} ${points[0].y}`
  
  for (let i = 0; i < points.length - 1; i++) {
    const curr = points[i]
    const next = points[i + 1]
    
    const cp1x = curr.x + (next.x - curr.x) / 3
    const cp1y = curr.y
    const cp2x = curr.x + 2 * (next.x - curr.x) / 3
    const cp2y = next.y
    
    path += ` C ${cp1x} ${cp1y}, ${cp2x} ${cp2y}, ${next.x} ${next.y}`
  }
  
  return path
}

export function EarningsAreaChart({ data }: { data: EarningsChartPoint[] }) {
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

  const linePath = getBezierPath(points)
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
      className="relative h-64 w-full select-none"
      onPointerMove={handlePointerMove}
      onPointerLeave={() => setHoverIndex(null)}
    >
      <svg
        viewBox={`0 0 ${VIEW_WIDTH} ${VIEW_HEIGHT}`}
        className="h-full w-full overflow-visible"
        preserveAspectRatio="none"
      >
        <defs>
          <linearGradient id="chartGradient" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stopColor="var(--primary)" stopOpacity="0.22" />
            <stop offset="100%" stopColor="var(--primary)" stopOpacity="0.0" />
          </linearGradient>
        </defs>

        {/* Grid Lines */}
        {gridLines.map((line) => (
          <g key={line.value}>
            <line
              x1={PAD_LEFT}
              x2={VIEW_WIDTH - PAD_RIGHT}
              y1={line.y}
              y2={line.y}
              className="stroke-border/40"
              strokeWidth={1}
              strokeDasharray="4 4"
            />
            <text
              x={PAD_LEFT - 12}
              y={line.y}
              textAnchor="end"
              dominantBaseline="middle"
              className="fill-muted-foreground font-mono text-[9px] font-medium"
            >
              {Math.round(line.value / 1000)}k
            </text>
          </g>
        ))}

        {/* Areas & Lines */}
        <path d={areaPath} fill="url(#chartGradient)" />
        <path
          d={linePath}
          fill="none"
          className="stroke-primary"
          strokeWidth={2.5}
          strokeLinejoin="round"
          strokeLinecap="round"
        />

        {/* Hover Line */}
        {hovered ? (
          <line
            x1={hovered.x}
            x2={hovered.x}
            y1={PAD_TOP}
            y2={PAD_TOP + chartHeight}
            className="stroke-muted-foreground/35"
            strokeWidth={1.5}
            strokeDasharray="3 3"
          />
        ) : null}

        {/* Pulsing indicator on the last point */}
        <circle
          cx={last.x}
          cy={last.y}
          r={7}
          className="fill-primary/20 stroke-none"
          style={{ transformOrigin: `${last.x}px ${last.y}px` }}
        />
        <circle
          cx={last.x}
          cy={last.y}
          r={4}
          className="fill-primary stroke-background"
          strokeWidth={2}
        />
        
        {/* Hover Dot */}
        {hovered && hoverIndex !== points.length - 1 ? (
          <circle
            cx={hovered.x}
            cy={hovered.y}
            r={4.5}
            className="fill-primary stroke-background shadow-sm"
            strokeWidth={2}
          />
        ) : null}

        {/* X Axis Labels */}
        {points.map((p) => (
          <text
            key={p.label}
            x={p.x}
            y={VIEW_HEIGHT - 6}
            textAnchor="middle"
            className="fill-muted-foreground font-sans text-[9px] font-semibold"
          >
            {p.label}
          </text>
        ))}
      </svg>

      {/* Glassmorphic Tooltip */}
      {hovered ? (
        <div
          className="pointer-events-none absolute z-10 -translate-x-1/2 -translate-y-full rounded-xl border border-border/60 bg-popover/90 backdrop-blur-md px-3.5 py-2 text-xs whitespace-nowrap text-popover-foreground shadow-xl transition-all duration-150"
          style={{
            left: `${(hovered.x / VIEW_WIDTH) * 100}%`,
            top: `${(hovered.y / VIEW_HEIGHT) * 100 - 6}%`,
          }}
        >
          <p className="text-[10px] uppercase font-bold text-muted-foreground tracking-wider mb-0.5">{hovered.label}</p>
          <p className="font-heading text-sm font-bold text-foreground">{formatCurrency(hovered.value)}</p>
        </div>
      ) : null}
    </div>
  )
}
