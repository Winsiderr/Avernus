"use client"

import { useState } from "react"
import { ChevronLeft } from "lucide-react"
import { Card } from "@/components/ui/card"
import { allocation, assets } from "@/lib/data"
import { cn, formatGBP } from "@/lib/utils"

export function WealthMap() {
  const [drill, setDrill] = useState<string | null>(null)

  const categoryColor = Object.fromEntries(allocation.map((a) => [a.name, a.color]))

  const items = drill
    ? assets
        .filter((a) => a.category === drill)
        .map((a) => ({ name: a.name, value: a.value, color: categoryColor[drill] ?? "var(--chart-1)" }))
    : allocation.map((a) => ({ name: a.name, value: a.value, color: a.color }))

  const total = items.reduce((sum, i) => sum + i.value, 0)

  return (
    <Card className="p-5">
      <div className="flex items-center justify-between">
        <div className="flex items-center gap-2">
          {drill && (
            <button
              onClick={() => setDrill(null)}
              className="flex h-7 w-7 items-center justify-center rounded-lg bg-secondary text-muted-foreground hover:text-foreground"
              aria-label="Back"
            >
              <ChevronLeft className="h-4 w-4" />
            </button>
          )}
          <h3 className="font-semibold">{drill ? `${drill} Breakdown` : "Wealth Map"}</h3>
        </div>
        <span className="text-xs text-muted-foreground">
          {drill ? "Click back to all categories" : "Click a block to drill down"}
        </span>
      </div>

      <div className="mt-4 flex flex-wrap gap-2">
        {items.map((item, i) => {
          const pct = (item.value / total) * 100
          // size buckets for a treemap-like layout
          const basis = pct > 30 ? "flex-[2_1_60%]" : pct > 15 ? "flex-[1_1_40%]" : "flex-[1_1_28%]"
          const clickable = !drill && allocation.some((a) => a.name === item.name)
          return (
            <button
              key={item.name}
              disabled={!clickable}
              onClick={() => clickable && setDrill(item.name)}
              className={cn(
                "group relative min-h-[110px] overflow-hidden rounded-xl border border-border p-4 text-left transition-transform",
                basis,
                clickable && "cursor-pointer hover:-translate-y-0.5",
              )}
              style={{ background: `color-mix(in oklch, ${item.color} 18%, var(--card))` }}
            >
              <span
                className="absolute inset-y-0 left-0 w-1"
                style={{ background: item.color }}
              />
              <p className="text-sm font-medium">{item.name}</p>
              <p className="mt-1 text-lg font-semibold tracking-tight">{formatGBP(item.value, { compact: true })}</p>
              <p className="text-xs text-muted-foreground">{pct.toFixed(1)}% of {drill ? "category" : "net worth"}</p>
            </button>
          )
        })}
      </div>
    </Card>
  )
}
