import * as React from "react"

export function useCountdown(target: string | null): string | null {
  const [now, setNow] = React.useState(() => Date.now())

  React.useEffect(() => {
    if (!target) return
    const timer = setInterval(() => setNow(Date.now()), 1000)
    return () => clearInterval(timer)
  }, [target])

  if (!target) return null
  const remainingMs = new Date(target).getTime() - now
  if (remainingMs <= 0) return "Expired"

  const totalSeconds = Math.floor(remainingMs / 1000)
  const hours = Math.floor(totalSeconds / 3600)
  const minutes = Math.floor((totalSeconds % 3600) / 60)
  const seconds = totalSeconds % 60

  if (hours > 0) return `${hours}h ${minutes}m remaining`
  return `${minutes.toString().padStart(2, "0")}:${seconds.toString().padStart(2, "0")} remaining`
}
