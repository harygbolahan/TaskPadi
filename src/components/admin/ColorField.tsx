import { RotateCcwIcon } from "lucide-react"

import { cn } from "@/lib/utils"

function isValidHex(value: string) {
  return /^#([0-9a-fA-F]{3}|[0-9a-fA-F]{6})$/.test(value)
}

export function ColorField({
  label,
  value,
  fallback,
  onChange,
  onReset,
}: {
  label: string
  value: string | undefined
  fallback: string
  onChange: (hex: string) => void
  onReset: () => void
}) {
  const swatchValue = value && isValidHex(value) ? value : fallback

  return (
    <div className="flex items-center justify-between gap-3 rounded-lg border border-border px-3 py-2.5">
      <div className="flex min-w-0 items-center gap-3">
        <div className="relative shrink-0">
          <input
            type="color"
            aria-label={`${label} color picker`}
            value={swatchValue}
            onChange={(event) => onChange(event.target.value)}
            className="size-8 cursor-pointer appearance-none rounded-md border border-border bg-transparent p-0 [&::-moz-color-swatch]:rounded-md [&::-moz-color-swatch]:border-none [&::-webkit-color-swatch]:rounded-md [&::-webkit-color-swatch]:border-none [&::-webkit-color-swatch-wrapper]:rounded-md [&::-webkit-color-swatch-wrapper]:p-0"
          />
        </div>
        <div className="min-w-0">
          <p className="truncate text-sm font-medium">{label}</p>
          <p className="truncate font-mono text-xs text-muted-foreground">
            {value && isValidHex(value) ? value : "using theme default"}
          </p>
        </div>
      </div>
      <div className="flex shrink-0 items-center gap-1.5">
        <input
          type="text"
          value={value ?? ""}
          placeholder={fallback}
          onChange={(event) => onChange(event.target.value)}
          spellCheck={false}
          className={cn(
            "h-8 w-24 rounded-md border border-border bg-background px-2 font-mono text-xs outline-none focus-visible:border-ring focus-visible:ring-3 focus-visible:ring-ring/50"
          )}
        />
        <button
          type="button"
          onClick={onReset}
          aria-label={`Reset ${label} to default`}
          title="Reset to default"
          className="flex size-8 shrink-0 items-center justify-center rounded-md text-muted-foreground transition-colors hover:bg-muted hover:text-foreground"
        >
          <RotateCcwIcon className="size-3.5" />
        </button>
      </div>
    </div>
  )
}
