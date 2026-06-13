"use client"

import { AppShell } from "@/components/shell/app-shell"
import { Card } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { goals } from "@/lib/data"
import { formatGBP } from "@/lib/utils"
import { cn } from "@/lib/utils"
import { Plus, Target } from "lucide-react"

function statusTone(text: string): "success" | "warning" | "info" {
  if (text.startsWith("Ahead")) return "success"
  if (text.startsWith("Behind")) return "warning"
  return "info"
}

export default function GoalsPage() {
  const totalTarget = goals.reduce((s, g) => s + g.target, 0)
  const totalCurrent = goals.reduce((s, g) => s + g.current, 0)
  const overall = Math.round((totalCurrent / totalTarget) * 100)

  return (
    <AppShell title="Goals" subtitle="Track progress toward what matters">
      <div className="mb-6 grid gap-4 sm:grid-cols-3">
        <Card className="p-5">
          <p className="text-xs text-muted-foreground">Total saved across goals</p>
          <p className="mt-1 text-2xl font-semibold text-foreground">{formatGBP(totalCurrent)}</p>
        </Card>
        <Card className="p-5">
          <p className="text-xs text-muted-foreground">Combined target</p>
          <p className="mt-1 text-2xl font-semibold text-foreground">{formatGBP(totalTarget)}</p>
        </Card>
        <Card className="p-5">
          <p className="text-xs text-muted-foreground">Overall completion</p>
          <p className="mt-1 text-2xl font-semibold text-primary">{overall}%</p>
        </Card>
      </div>

      <div className="grid gap-4 md:grid-cols-2">
        {goals.map((g) => {
          const pct = Math.min(100, Math.round((g.current / g.target) * 100))
          const r = 34
          const c = 2 * Math.PI * r
          return (
            <Card key={g.id} className="p-5">
              <div className="flex items-start gap-4">
                <div className="relative h-[88px] w-[88px] shrink-0">
                  <svg viewBox="0 0 88 88" className="h-full w-full -rotate-90">
                    <circle cx="44" cy="44" r={r} fill="none" stroke="var(--border)" strokeWidth="8" />
                    <circle
                      cx="44"
                      cy="44"
                      r={r}
                      fill="none"
                      stroke="var(--primary)"
                      strokeWidth="8"
                      strokeLinecap="round"
                      strokeDasharray={c}
                      strokeDashoffset={c - (c * pct) / 100}
                    />
                  </svg>
                  <div className="absolute inset-0 flex items-center justify-center">
                    <span className="text-lg font-semibold text-foreground">{pct}%</span>
                  </div>
                </div>
                <div className="min-w-0 flex-1">
                  <div className="flex items-center justify-between gap-2">
                    <h3 className="truncate font-semibold text-foreground">{g.name}</h3>
                    <Badge tone={statusTone(g.estCompletion)}>{g.category}</Badge>
                  </div>
                  <p className="mt-1 text-sm text-muted-foreground">
                    <span className="font-medium text-foreground">{formatGBP(g.current)}</span> of {formatGBP(g.target)}
                  </p>
                  <div className="mt-3 flex items-center justify-between text-xs">
                    <span className="text-muted-foreground">Target: {g.targetDate}</span>
                    <span
                      className={cn(
                        "font-medium",
                        g.estCompletion.startsWith("Behind") ? "text-warning" : "text-primary",
                      )}
                    >
                      {g.estCompletion}
                    </span>
                  </div>
                </div>
              </div>
            </Card>
          )
        })}

        <button className="flex min-h-[160px] flex-col items-center justify-center gap-2 rounded-xl border border-dashed border-border text-muted-foreground transition-colors hover:border-primary/40 hover:text-foreground">
          <div className="flex h-11 w-11 items-center justify-center rounded-full bg-secondary/60">
            <Plus className="h-5 w-5" />
          </div>
          <span className="text-sm font-medium">Create a new goal</span>
        </button>
      </div>

      <Card className="mt-6 p-5">
        <div className="flex items-center gap-2">
          <Target className="h-4 w-4 text-primary" />
          <h3 className="font-semibold text-foreground">AI projection</h3>
        </div>
        <p className="mt-2 text-sm leading-relaxed text-muted-foreground">
          {"At your current savings rate of 28%, you're on track to reach 3 of 4 goals ahead of schedule. Increasing monthly contributions to your Japan Trip by "}
          <span className="font-medium text-foreground">{formatGBP(120)}</span>
          {" would bring it back on track for September 2026."}
        </p>
      </Card>
    </AppShell>
  )
}
