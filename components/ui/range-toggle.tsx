"use client"

import { useState } from "react"
import { cn } from "@/lib/utils"

export function RangeToggle({
  ranges = ["1D", "1W", "1M", "1Y", "All"],
  defaultValue = "1Y",
  onChange,
}: {
  ranges?: string[]
  defaultValue?: string
  onChange?: (r: string) => void
}) {
  const [active, setActive] = useState(defaultValue)
  return (
    <div className="flex items-center gap-1 rounded-lg border border-border bg-secondary/40 p-1">
      {ranges.map((r) => (
        <button
          key={r}
          onClick={() => {
            setActive(r)
            onChange?.(r)
          }}
          className={cn(
            "rounded-md px-2.5 py-1 text-xs font-medium transition-colors",
            active === r ? "bg-primary text-primary-foreground" : "text-muted-foreground hover:text-foreground",
          )}
        >
          {r}
        </button>
      ))}
    </div>
  )
}
