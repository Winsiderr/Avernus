"use client"

import { AppShell } from "@/components/shell/app-shell"
import { Card } from "@/components/ui/card"
import { forecastScenarios, performanceSeries } from "@/lib/data"
import { formatGBP } from "@/lib/utils"
import { Area, AreaChart, ResponsiveContainer, Tooltip, XAxis, YAxis } from "recharts"
import { Download, FileText } from "lucide-react"

const reportFiles = [
  { name: "Net Worth Statement", period: "December 2025", type: "PDF" },
  { name: "Tax Summary (Capital Gains)", period: "FY 2024/25", type: "PDF" },
  { name: "Portfolio Performance", period: "Q4 2025", type: "CSV" },
  { name: "Transaction History", period: "Full year 2025", type: "CSV" },
]

export default function ReportsPage() {
  return (
    <AppShell title="Reports & Forecasts" subtitle="Projections, statements, and exports">
      <Card className="mb-6 p-5">
        <h3 className="font-semibold text-foreground">Net worth forecast</h3>
        <p className="mb-4 text-sm text-muted-foreground">Projected range based on your historical growth and volatility</p>
        <div className="h-64">
          <ResponsiveContainer width="100%" height="100%">
            <AreaChart data={performanceSeries}>
              <defs>
                <linearGradient id="fc" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="0%" stopColor="var(--primary)" stopOpacity={0.35} />
                  <stop offset="100%" stopColor="var(--primary)" stopOpacity={0} />
                </linearGradient>
              </defs>
              <XAxis dataKey="date" stroke="var(--muted-foreground)" fontSize={11} tickLine={false} axisLine={false} />
              <YAxis
                stroke="var(--muted-foreground)"
                fontSize={11}
                tickLine={false}
                axisLine={false}
                tickFormatter={(v) => formatGBP(v, { compact: true })}
                width={48}
              />
              <Tooltip
                contentStyle={{
                  background: "var(--popover)",
                  border: "1px solid var(--border)",
                  borderRadius: 12,
                  color: "var(--foreground)",
                  fontSize: 12,
                }}
                formatter={(v: number) => [formatGBP(v), "Net worth"]}
              />
              <Area type="monotone" dataKey="value" stroke="var(--primary)" strokeWidth={2} fill="url(#fc)" />
            </AreaChart>
          </ResponsiveContainer>
        </div>
      </Card>

      <div className="mb-6 grid gap-4 md:grid-cols-3">
        {forecastScenarios.map((s) => (
          <Card key={s.horizon} className="p-5">
            <p className="text-sm font-medium text-foreground">{s.horizon}</p>
            <p className="mt-2 text-2xl font-semibold text-primary">{formatGBP(s.expected, { compact: true })}</p>
            <p className="text-xs text-muted-foreground">Expected value</p>
            <div className="mt-4 space-y-2 text-xs">
              <div className="flex items-center justify-between">
                <span className="text-muted-foreground">Conservative</span>
                <span className="font-medium text-foreground tabular-nums">{formatGBP(s.worst, { compact: true })}</span>
              </div>
              <div className="flex items-center justify-between">
                <span className="text-muted-foreground">Optimistic</span>
                <span className="font-medium text-foreground tabular-nums">{formatGBP(s.best, { compact: true })}</span>
              </div>
            </div>
          </Card>
        ))}
      </div>

      <Card className="overflow-hidden">
        <div className="flex items-center gap-2 border-b border-border p-5">
          <FileText className="h-4 w-4 text-primary" />
          <h3 className="font-semibold text-foreground">Statements & exports</h3>
        </div>
        <ul className="divide-y divide-border">
          {reportFiles.map((f) => (
            <li key={f.name} className="flex items-center gap-4 p-4 transition-colors hover:bg-secondary/30">
              <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg bg-secondary/60 text-xs font-semibold text-muted-foreground">
                {f.type}
              </div>
              <div className="min-w-0 flex-1">
                <p className="truncate text-sm font-medium text-foreground">{f.name}</p>
                <p className="text-xs text-muted-foreground">{f.period}</p>
              </div>
              <button className="flex items-center gap-1.5 rounded-lg border border-border px-3 py-1.5 text-xs font-medium text-foreground transition-colors hover:bg-secondary">
                <Download className="h-3.5 w-3.5" />
                Download
              </button>
            </li>
          ))}
        </ul>
      </Card>
    </AppShell>
  )
}
