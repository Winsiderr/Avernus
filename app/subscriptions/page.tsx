"use client"

import { AppShell } from "@/components/shell/app-shell"
import { Card } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { subscriptions } from "@/lib/data"
import { formatGBP } from "@/lib/utils"
import { cn } from "@/lib/utils"
import { CalendarClock, Repeat } from "lucide-react"

export default function SubscriptionsPage() {
  const monthlyTotal = subscriptions.reduce((s, x) => s + x.monthly, 0)
  const yearlyTotal = monthlyTotal * 12
  const sorted = [...subscriptions].sort((a, b) => a.renewsIn - b.renewsIn)

  return (
    <AppShell title="Subscriptions" subtitle="Recurring payments detected across your accounts">
      <div className="mb-6 grid gap-4 sm:grid-cols-3">
        <Card className="p-5">
          <p className="text-xs text-muted-foreground">Monthly spend</p>
          <p className="mt-1 text-2xl font-semibold text-foreground">{formatGBP(monthlyTotal)}</p>
        </Card>
        <Card className="p-5">
          <p className="text-xs text-muted-foreground">Annual spend</p>
          <p className="mt-1 text-2xl font-semibold text-foreground">{formatGBP(yearlyTotal)}</p>
        </Card>
        <Card className="p-5">
          <p className="text-xs text-muted-foreground">Active subscriptions</p>
          <p className="mt-1 text-2xl font-semibold text-foreground">{subscriptions.length}</p>
        </Card>
      </div>

      <Card className="overflow-hidden">
        <div className="flex items-center justify-between border-b border-border p-5">
          <div className="flex items-center gap-2">
            <Repeat className="h-4 w-4 text-primary" />
            <h3 className="font-semibold text-foreground">Upcoming renewals</h3>
          </div>
          <span className="text-xs text-muted-foreground">Sorted by next charge</span>
        </div>
        <ul className="divide-y divide-border">
          {sorted.map((s) => (
            <li key={s.id} className="flex items-center gap-4 p-4 transition-colors hover:bg-secondary/30">
              <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg bg-secondary/60 text-sm font-semibold text-foreground">
                {s.name.charAt(0)}
              </div>
              <div className="min-w-0 flex-1">
                <p className="truncate text-sm font-medium text-foreground">{s.name}</p>
                <p className="text-xs text-muted-foreground">{s.category}</p>
              </div>
              <Badge tone={s.renewsIn <= 3 ? "warning" : "neutral"}>
                <CalendarClock className="h-3 w-3" />
                {s.renewsIn === 1 ? "Tomorrow" : `${s.renewsIn} days`}
              </Badge>
              <div className="w-24 text-right">
                <p className="text-sm font-semibold text-foreground tabular-nums">{formatGBP(s.monthly)}</p>
                <p className="text-xs text-muted-foreground">{s.renewalDate}</p>
              </div>
            </li>
          ))}
        </ul>
      </Card>

      <Card className={cn("mt-6 p-5")}>
        <h3 className="font-semibold text-foreground">Optimization tip</h3>
        <p className="mt-2 text-sm leading-relaxed text-muted-foreground">
          {"You're spending "}
          <span className="font-medium text-foreground">{formatGBP(yearlyTotal)}</span>
          {" per year on subscriptions. Switching Adobe Creative Cloud to an annual plan could save roughly "}
          <span className="font-medium text-primary">{formatGBP(124)}</span>
          {" a year."}
        </p>
      </Card>
    </AppShell>
  )
}
