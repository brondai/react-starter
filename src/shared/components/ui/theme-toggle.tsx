import { Moon, SunMedium } from "lucide-react"

import { Button } from "@/shared/components/ui/button"
import { useTheme } from "@/shared/lib/theme-provider"

function getResolvedTheme(theme: "dark" | "light" | "system") {
  if (theme !== "system") return theme

  if (typeof window === "undefined") return "light"

  return window.matchMedia("(prefers-color-scheme: dark)").matches
    ? "dark"
    : "light"
}

export function ThemeToggle() {
  const { theme, setTheme } = useTheme()
  const resolvedTheme = getResolvedTheme(theme)
  const isDark = resolvedTheme === "dark"

  return (
    <Button
      type="button"
      variant="ghost"
      size="icon-sm"
      className="shrink-0"
      aria-label={`Switch to ${isDark ? "light" : "dark"} theme`}
      title={`Switch to ${isDark ? "light" : "dark"} theme`}
      onClick={() => setTheme(isDark ? "light" : "dark")}
    >
      {isDark ? <SunMedium className="size-4" /> : <Moon className="size-4" />}
    </Button>
  )
}
