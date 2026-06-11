import { AppShell } from "@/components/shell/app-shell"
import { Card } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { WealthMap } from "@/components/portfolio/wealth-map"
import { ExposureBars } from "@/components/portfolio/exposure-bars"
import { AllocationDonut } from "@/components/charts/allocation-donut"
import {
  allocation,
  assets,
  sectorExposure,
  countryExposure,
  investorMetrics,
} from "@/lib/data"
import { formatGBP, formatPct, cn } from "@/lib/utils"
import { ArrowUpRight, ArrowDownRight } from "lucide-react"

function ScoreRing({ label, score, note }: { label: string; score: number; note: string }) {
  const r = 36
  const c = 2 * Math.PI * r
  const offset = c - (score / 100) * c
  return (
    <Card className="flex flex-col items-center p-5 text-center">
      <div className="relative">
        <svg width="96" height="96" className="-rotate-90">
          <circle cx="48" cy="48" r={r} fill="none" stroke="var(--secondary)" strokeWidth="8" />
          <circle cx="48" cy="48" r={r} fill="none" stroke="var(--primary)" strokeWidth="8" strokeLinecap="round" strokeDasharray={c} strokeDashoffset={offset} />
        </svg>
        <div className="absolute inset-0 flex items-center justify-center text-xl font-semibold">{score}</div>
      </div>
      <p className="mt-3 text-sm font-medium">{label}</p>
      <p className="mt-1 text-xs text-muted-foreground">{note}</p>
    </Card>
  )
}

export default function PortfolioPage() {
  const topHoldings = [...assets].sort((a, b) => b.value - a.value).slice(0, 5)

  return (
    <AppShell title="Portfolio" subtitle="Deep analytics, exposure breakdowns, and investor-grade metrics">
      <div className="space-y-6">
        {/* Scores */}
        <div className="grid grid-cols-2 gap-4 lg:grid-cols-4">
          <ScoreRing label="Diversification" score={74} note="Across 6 categories" />
          <ScoreRing label="Risk Score" score={62} note="Moderate-high" />
          <ScoreRing label="Liquidity" score={91} note="Strong cash access" />
          <ScoreRing label="Quality" score={83} note="Blue-chip weighted" />
        </div>

        {/* Wealth map */}
        <WealthMap />

        {/* Exposure */}
        <div className="grid grid-cols-1 gap-6 lg:grid-cols-3">
          <Card className="p-5">
            <h3 className="font-semibold">Asset Allocation</h3>
            <div className="mt-2">
              <AllocationDonut data={allocation} height={200} />
            </div>
            <div className="mt-3 space-y-2">
              {allocation.map((s) => (
                <div key={s.name} className="flex items-center justify-between text-sm">
                  <span className="flex items-center gap-2">
                    <span className="h-2.5 w-2.5 rounded-full" style={{ background: s.color }} />
                    {s.name}
                  </span>
                  <span className="text-muted-foreground">{s.pct}%</span>
                </div>
              ))}
            </div>
          </Card>
          <ExposureBars title="Sector Exposure" data={sectorExposure} />
          <ExposureBars title="Country Exposure" data={countryExposure} />
        </div>

        {/* Top holdings + Investor mode */}
        <div className="grid grid-cols-1 gap-6 lg:grid-cols-3">
          <Card className="p-5 lg:col-span-2">
            <h3 className="font-semibold">Top Holdings</h3>
            <div className="mt-4 space-y-2">
              {topHoldings.map((h) => {
                const positive = h.performance >= 0
                return (
                  <div key={h.id} className="flex items-center gap-3 rounded-lg border border-border bg-secondary/30 p-3">
                    <div className="flex h-9 w-9 items-center justify-center rounded-lg bg-secondary text-xs font-semibold">
                      {h.ticker ?? h.name.slice(0, 2).toUpperCase()}
                    </div>
                    <div className="min-w-0 flex-1">
                      <p className="truncate text-sm font-medium">{h.name}</p>
                      <p className="text-xs text-muted-foreground">{h.allocation}% of portfolio</p>
                    </div>
                    <div className="text-right">
                      <p className="text-sm font-medium tabular-nums">{formatGBP(h.value)}</p>
                      <span className={cn("inline-flex items-center gap-0.5 text-xs font-medium", positive ? "text-primary" : "text-destructive")}>
                        {positive ? <ArrowUpRight className="h-3 w-3" /> : <ArrowDownRight className="h-3 w-3" />}
                        {formatPct(Math.abs(h.performance))}
                      </span>
                    </div>
                  </div>
                )
              })}
            </div>
          </Card>

          <Card className="p-5">
            <div className="flex items-center justify-between">
              <h3 className="font-semibold">Investor Mode</h3>
              <Badge tone="info">Advanced</Badge>
            </div>
            <div className="mt-4 grid grid-cols-2 gap-3">
              {investorMetrics.map((m) => (
                <div key={m.label} className="rounded-lg border border-border bg-secondary/30 p-3">
                  <p className="text-xs text-muted-foreground">{m.label}</p>
                  <p className="mt-1 text-lg font-semibold tracking-tight">{m.value}</p>
                </div>
              ))}
            </div>
          </Card>
        </div>
      </div>
    </AppShell>
  )
}
