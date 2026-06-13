import { AppShell } from "@/components/shell/app-shell"
import { Card } from "@/components/ui/card"
import { KpiCard } from "@/components/dashboard/kpi-card"
import { WealthScore } from "@/components/dashboard/wealth-score"
import { AiInsights } from "@/components/dashboard/ai-insights"
import { AllocationCard } from "@/components/dashboard/allocation-card"
import { AssetHealthCards } from "@/components/dashboard/asset-health"
import { PerformanceChart } from "@/components/charts/performance-chart"
import { RangeToggle } from "@/components/ui/range-toggle"
import { netWorth, performanceSeries } from "@/lib/data"

export default function DashboardPage() {
  return (
    <AppShell title="Dashboard" subtitle="Welcome back, James — here's your complete financial picture">
      <div className="space-y-6">
        {/* KPIs */}
        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 xl:grid-cols-4">
          <KpiCard label="Net Worth" value={netWorth.total} change={netWorth.today} changePct={netWorth.todayPct} highlight />
          <KpiCard label="Today" value={netWorth.today} change={netWorth.today} changePct={netWorth.todayPct} />
          <KpiCard label="This Month" value={netWorth.month} change={netWorth.month} changePct={netWorth.monthPct} />
          <KpiCard label="This Year" value={netWorth.year} change={netWorth.year} changePct={netWorth.yearPct} />
        </div>

        {/* Performance + Allocation */}
        <div className="grid grid-cols-1 gap-6 lg:grid-cols-3">
          <Card className="p-5 lg:col-span-2">
            <div className="flex flex-wrap items-center justify-between gap-3">
              <div>
                <h3 className="font-semibold">Portfolio Performance</h3>
                <p className="text-sm text-muted-foreground">Net worth over the last 12 months</p>
              </div>
              <RangeToggle />
            </div>
            <div className="mt-4">
              <PerformanceChart data={performanceSeries} />
            </div>
          </Card>

          <AllocationCard />
        </div>

        {/* Asset health */}
        <AssetHealthCards />

        {/* Wealth Score + AI Insights */}
        <div className="grid grid-cols-1 gap-6 lg:grid-cols-2">
          <WealthScore score={netWorth.wealthScore} />
          <AiInsights />
        </div>
      </div>
    </AppShell>
  )
}
