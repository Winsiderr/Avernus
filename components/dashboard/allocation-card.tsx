import { Card } from "@/components/ui/card"
import { AllocationDonut } from "@/components/charts/allocation-donut"
import { allocation, netWorth } from "@/lib/data"
import { formatGBP } from "@/lib/utils"

export function AllocationCard() {
  return (
    <Card className="p-5">
      <h3 className="font-semibold">Asset Allocation</h3>
      <div className="relative mt-2">
        <AllocationDonut data={allocation} />
        <div className="pointer-events-none absolute inset-0 flex flex-col items-center justify-center">
          <span className="text-xs text-muted-foreground">Total</span>
          <span className="text-xl font-semibold tracking-tight">{formatGBP(netWorth.total, { compact: true })}</span>
        </div>
      </div>
      <div className="mt-4 grid grid-cols-2 gap-3">
        {allocation.map((slice) => (
          <div key={slice.name} className="flex items-center gap-2">
            <span className="h-2.5 w-2.5 shrink-0 rounded-full" style={{ background: slice.color }} />
            <div className="min-w-0">
              <p className="truncate text-sm font-medium">{slice.name}</p>
              <p className="text-xs text-muted-foreground">{slice.pct}% · {formatGBP(slice.value, { compact: true })}</p>
            </div>
          </div>
        ))}
      </div>
    </Card>
  )
}
