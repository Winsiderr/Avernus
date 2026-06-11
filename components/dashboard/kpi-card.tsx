import { ArrowUpRight, ArrowDownRight } from "lucide-react"
import { Card } from "@/components/ui/card"
import { cn, formatGBP, formatPct } from "@/lib/utils"

export function KpiCard({
  label,
  value,
  change,
  changePct,
  highlight = false,
}: {
  label: string
  value: number
  change: number
  changePct: number
  highlight?: boolean
}) {
  const positive = change >= 0
  return (
    <Card className={cn("p-5", highlight && "ring-1 ring-primary/30")}>
      <p className="text-sm text-muted-foreground">{label}</p>
      <p className={cn("mt-2 text-2xl font-semibold tracking-tight md:text-3xl", highlight && "text-gradient")}>
        {formatGBP(value)}
      </p>
      <div
        className={cn(
          "mt-3 inline-flex items-center gap-1 text-sm font-medium",
          positive ? "text-primary" : "text-destructive",
        )}
      >
        {positive ? <ArrowUpRight className="h-4 w-4" /> : <ArrowDownRight className="h-4 w-4" />}
        {formatGBP(Math.abs(change), { sign: false })}
        <span className="text-muted-foreground">·</span>
        {formatPct(changePct, { sign: true })}
      </div>
    </Card>
  )
}
