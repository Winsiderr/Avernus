"use client"

import { useState, useMemo } from "react"
import { AppShell } from "@/components/shell/app-shell"
import { Card } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { timeline, type TimelineEvent } from "@/lib/data"
import { formatGBP } from "@/lib/utils"
import { cn } from "@/lib/utils"
import {
  ArrowDownLeft,
  ArrowUpRight,
  Banknote,
  Coins,
  CreditCard,
  PiggyBank,
  Repeat,
  TrendingUp,
} from "lucide-react"

const typeMeta: Record<
  TimelineEvent["type"],
  { label: string; icon: typeof Coins; tone: "success" | "danger" | "warning" | "info" | "neutral" }
> = {
  buy: { label: "Buy", icon: Coins, tone: "info" },
  sell: { label: "Sell", icon: TrendingUp, tone: "warning" },
  income: { label: "Income", icon: Banknote, tone: "success" },
  dividend: { label: "Dividend", icon: PiggyBank, tone: "success" },
  subscription: { label: "Subscription", icon: Repeat, tone: "warning" },
  transfer: { label: "Transfer", icon: ArrowUpRight, tone: "neutral" },
  deposit: { label: "Deposit", icon: ArrowDownLeft, tone: "success" },
  withdrawal: { label: "Withdrawal", icon: CreditCard, tone: "danger" },
}

const filters = ["all", "buy", "sell", "income", "dividend", "subscription", "transfer", "deposit", "withdrawal"] as const

export default function TimelinePage() {
  const [filter, setFilter] = useState<(typeof filters)[number]>("all")

  const filtered = useMemo(
    () => (filter === "all" ? timeline : timeline.filter((e) => e.type === filter)),
    [filter],
  )

  const grouped = useMemo(() => {
    const map = new Map<string, TimelineEvent[]>()
    for (const e of filtered) {
      if (!map.has(e.date)) map.set(e.date, [])
      map.get(e.date)!.push(e)
    }
    return Array.from(map.entries())
  }, [filtered])

  return (
    <AppShell title="Financial Timeline" subtitle="Every money movement, in chronological order">
      <div className="mb-6 flex flex-wrap gap-2">
        {filters.map((f) => (
          <button
            key={f}
            onClick={() => setFilter(f)}
            className={cn(
              "rounded-full border px-3.5 py-1.5 text-xs font-medium capitalize transition-colors",
              filter === f
                ? "border-primary/40 bg-primary/15 text-primary"
                : "border-border bg-secondary/40 text-muted-foreground hover:text-foreground",
            )}
          >
            {f === "all" ? "All activity" : typeMeta[f].label}
          </button>
        ))}
      </div>

      <div className="space-y-8">
        {grouped.map(([date, events]) => (
          <div key={date}>
            <div className="mb-3 flex items-center gap-3">
              <span className="text-sm font-semibold text-foreground">{date}</span>
              <span className="h-px flex-1 bg-border" />
            </div>
            <div className="relative space-y-3 pl-6">
              <span className="absolute left-[7px] top-2 bottom-2 w-px bg-border" aria-hidden />
              {events.map((e) => {
                const meta = typeMeta[e.type]
                const Icon = meta.icon
                const positive = e.amount > 0
                const neutral = e.amount === 0
                return (
                  <div key={e.id} className="relative">
                    <span
                      className={cn(
                        "absolute -left-[22px] top-4 h-3.5 w-3.5 rounded-full border-2 border-background",
                        positive ? "bg-primary" : neutral ? "bg-muted-foreground" : "bg-destructive",
                      )}
                      aria-hidden
                    />
                    <Card className="flex items-center gap-4 p-4">
                      <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg bg-secondary/60">
                        <Icon className="h-5 w-5 text-muted-foreground" />
                      </div>
                      <div className="min-w-0 flex-1">
                        <div className="flex items-center gap-2">
                          <p className="truncate text-sm font-medium text-foreground">{e.title}</p>
                          <Badge tone={meta.tone}>{meta.label}</Badge>
                        </div>
                        <p className="truncate text-xs text-muted-foreground">{e.detail}</p>
                      </div>
                      <div className="text-right">
                        <p
                          className={cn(
                            "text-sm font-semibold tabular-nums",
                            neutral ? "text-muted-foreground" : positive ? "text-primary" : "text-foreground",
                          )}
                        >
                          {neutral ? "—" : formatGBP(e.amount, { sign: true })}
                        </p>
                        <p className="text-xs text-muted-foreground">{e.time}</p>
                      </div>
                    </Card>
                  </div>
                )
              })}
            </div>
          </div>
        ))}
      </div>
    </AppShell>
  )
}
