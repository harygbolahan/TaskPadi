/* eslint-disable react-refresh/only-export-components */
import * as React from "react"

export type ThemeColorToken =
  | "primary"
  | "secondary"
  | "accent"
  | "destructive"
  | "success"
  | "warning"
  | "info"
  | "background"
  | "foreground"

export type AdminThemeColors = Partial<Record<ThemeColorToken, string>>

export const THEME_COLOR_TOKENS: {
  token: ThemeColorToken
  label: string
  cssVar: string
}[] = [
  { token: "primary", label: "Primary", cssVar: "--primary" },
  { token: "secondary", label: "Secondary", cssVar: "--secondary" },
  { token: "accent", label: "Accent", cssVar: "--accent" },
  { token: "destructive", label: "Destructive", cssVar: "--destructive" },
  { token: "success", label: "Success", cssVar: "--success" },
  { token: "warning", label: "Warning", cssVar: "--warning" },
  { token: "info", label: "Info", cssVar: "--info" },
  { token: "background", label: "Background", cssVar: "--background" },
  { token: "foreground", label: "Foreground", cssVar: "--foreground" },
]

export const DEFAULT_HEX_FALLBACKS: Record<ThemeColorToken, string> = {
  primary: "#10b981",
  secondary: "#ecfdf5",
  accent: "#d1fae5",
  destructive: "#e7000b",
  success: "#16a34a",
  warning: "#eab308",
  info: "#2563eb",
  background: "#ffffff",
  foreground: "#0a0a0a",
}

export type ThemePreset = {
  name: string
  colors: AdminThemeColors
}

export const THEME_PRESETS: ThemePreset[] = [
  {
    name: "Default",
    colors: {},
  },
  {
    name: "Task Farm",
    colors: {
      primary: "#10b981",
      secondary: "#ecfdf5",
      accent: "#d1fae5",
    },
  },
  {
    name: "Ocean",
    colors: {
      primary: "#0369a1",
      secondary: "#e0f2fe",
      accent: "#0891b2",
      success: "#0d9488",
      info: "#2563eb",
    },
  },
  {
    name: "Sunset",
    colors: {
      primary: "#ea580c",
      secondary: "#fff7ed",
      accent: "#e11d48",
      warning: "#f59e0b",
      destructive: "#dc2626",
    },
  },
  {
    name: "Forest",
    colors: {
      primary: "#15803d",
      secondary: "#f0fdf4",
      accent: "#65a30d",
      success: "#16a34a",
      info: "#0891b2",
    },
  },
  {
    name: "Violet",
    colors: {
      primary: "#7c3aed",
      secondary: "#f5f3ff",
      accent: "#c026d3",
      info: "#6366f1",
    },
  },
]

type AdminThemeState = {
  colors: AdminThemeColors
  radius: number
  setColor: (token: ThemeColorToken, hex: string) => void
  resetColor: (token: ThemeColorToken) => void
  applyPreset: (colors: AdminThemeColors) => void
  setRadius: (radius: number) => void
  reset: () => void
}

const STORAGE_KEY = "admin-theme-settings"
const DEFAULT_RADIUS = 0.625

const AdminThemeContext = React.createContext<AdminThemeState | undefined>(
  undefined
)

function readStoredSettings(): { colors: AdminThemeColors; radius: number } {
  try {
    const raw = localStorage.getItem(STORAGE_KEY)
    if (!raw) {
      return { colors: {}, radius: DEFAULT_RADIUS }
    }

    const parsed = JSON.parse(raw) as {
      colors?: AdminThemeColors
      radius?: number
    }

    const colors = parsed.colors ?? {}
    if (colors.primary === "#f2540c" || colors.primary === "#ea580c") {
      colors.primary = "#10b981"
      if (colors.secondary === "#fff3ec") colors.secondary = "#ecfdf5"
      if (colors.accent === "#ffe4d3") colors.accent = "#d1fae5"
    }

    return {
      colors,
      radius: typeof parsed.radius === "number" ? parsed.radius : DEFAULT_RADIUS,
    }
  } catch {
    return { colors: {}, radius: DEFAULT_RADIUS }
  }
}

function applyColorsToDocument(colors: AdminThemeColors, radius: number) {
  const root = document.documentElement

  for (const { token, cssVar } of THEME_COLOR_TOKENS) {
    const value = colors[token]
    if (value) {
      root.style.setProperty(cssVar, value)
    } else {
      root.style.removeProperty(cssVar)
    }
  }

  root.style.setProperty("--radius", `${radius}rem`)
}

export function AdminThemeProvider({ children }: { children: React.ReactNode }) {
  const [colors, setColors] = React.useState<AdminThemeColors>(
    () => readStoredSettings().colors
  )
  const [radius, setRadiusState] = React.useState<number>(
    () => readStoredSettings().radius
  )

  React.useEffect(() => {
    applyColorsToDocument(colors, radius)
    localStorage.setItem(STORAGE_KEY, JSON.stringify({ colors, radius }))
  }, [colors, radius])

  const setColor = React.useCallback((token: ThemeColorToken, hex: string) => {
    setColors((current) => ({ ...current, [token]: hex }))
  }, [])

  const resetColor = React.useCallback((token: ThemeColorToken) => {
    setColors((current) => {
      const next = { ...current }
      delete next[token]
      return next
    })
  }, [])

  const setRadius = React.useCallback((nextRadius: number) => {
    setRadiusState(nextRadius)
  }, [])

  const applyPreset = React.useCallback((presetColors: AdminThemeColors) => {
    setColors(presetColors)
  }, [])

  const reset = React.useCallback(() => {
    setColors({})
    setRadiusState(DEFAULT_RADIUS)
  }, [])

  const value = React.useMemo(
    () => ({ colors, radius, setColor, resetColor, applyPreset, setRadius, reset }),
    [colors, radius, setColor, resetColor, applyPreset, setRadius, reset]
  )

  return (
    <AdminThemeContext.Provider value={value}>
      {children}
    </AdminThemeContext.Provider>
  )
}

export function useAdminTheme() {
  const context = React.useContext(AdminThemeContext)

  if (context === undefined) {
    throw new Error("useAdminTheme must be used within an AdminThemeProvider")
  }

  return context
}
