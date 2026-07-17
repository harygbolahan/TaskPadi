import { CheckIcon } from "lucide-react"

import {
  DEFAULT_HEX_FALLBACKS,
  THEME_COLOR_TOKENS,
  THEME_PRESETS,
  useAdminTheme,
} from "@/components/admin-theme-provider"
import { ColorField } from "@/components/admin/color-field"
import { Button } from "@/components/ui/button"
import { toast } from "@/lib/toast-manager"
import { cn } from "@/lib/utils"

export function AdminThemePage() {
  const { colors, radius, setColor, resetColor, applyPreset, setRadius, reset } =
    useAdminTheme()

  const activePresetName = THEME_PRESETS.find(
    (preset) => JSON.stringify(preset.colors) === JSON.stringify(colors)
  )?.name

  return (
    <div className="mx-auto flex max-w-3xl flex-col gap-8 p-6">
      <div>
        <h1 className="text-2xl font-semibold">Theme settings</h1>
        <p className="mt-1 text-sm text-muted-foreground">
          Changes apply instantly across the whole app and are saved automatically.
        </p>
      </div>

      <section className="flex flex-col gap-3">
        <h2 className="text-sm font-medium text-muted-foreground">Presets</h2>
        <div className="flex flex-wrap gap-2">
          {THEME_PRESETS.map((preset) => {
            const isActive = activePresetName === preset.name
            return (
              <button
                key={preset.name}
                type="button"
                onClick={() => {
                  applyPreset(preset.colors)
                  toast.success(`${preset.name} theme applied`)
                }}
                className={cn(
                  "flex items-center gap-1.5 rounded-full border px-3 py-1.5 text-sm transition-colors",
                  isActive
                    ? "border-primary bg-primary/10 text-primary"
                    : "border-border hover:bg-muted"
                )}
              >
                {isActive ? <CheckIcon className="size-3.5" /> : null}
                {preset.name}
              </button>
            )
          })}
        </div>
      </section>

      <section className="flex flex-col gap-3">
        <h2 className="text-sm font-medium text-muted-foreground">Colors</h2>
        <div className="flex flex-col gap-2">
          {THEME_COLOR_TOKENS.map(({ token, label }) => (
            <ColorField
              key={token}
              label={label}
              value={colors[token]}
              fallback={DEFAULT_HEX_FALLBACKS[token]}
              onChange={(hex) => setColor(token, hex)}
              onReset={() => resetColor(token)}
            />
          ))}
        </div>
      </section>

      <section className="flex flex-col gap-3">
        <h2 className="text-sm font-medium text-muted-foreground">Corner radius</h2>
        <div className="flex items-center gap-4 rounded-lg border border-border px-3 py-2.5">
          <input
            type="range"
            min={0}
            max={1.5}
            step={0.05}
            value={radius}
            onChange={(event) => setRadius(Number(event.target.value))}
            className="flex-1 accent-primary"
          />
          <span className="w-16 shrink-0 text-right font-mono text-xs text-muted-foreground">
            {radius.toFixed(2)}rem
          </span>
        </div>
      </section>

      <section className="flex flex-col gap-3">
        <h2 className="text-sm font-medium text-muted-foreground">Live preview</h2>
        <div className="flex flex-wrap items-center gap-2 rounded-lg border border-border p-4">
          <Button>Primary</Button>
          <Button variant="secondary">Secondary</Button>
          <Button variant="outline">Outline</Button>
          <Button variant="ghost">Ghost</Button>
          <Button variant="destructive">Destructive</Button>
        </div>
      </section>

      <div className="flex justify-end border-t border-border pt-4">
        <Button
          variant="outline"
          onClick={() => {
            reset()
            toast("Theme reset to default")
          }}
        >
          Reset all to default
        </Button>
      </div>
    </div>
  )
}
