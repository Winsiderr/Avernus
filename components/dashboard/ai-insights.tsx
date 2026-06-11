import { Card } from "@/components/ui/card"
import { aiInsights } from "@/lib/data"
import { Sparkles, AlertTriangle, TrendingUp, Info } from "lucide-react"
import { cn } from "@/lib/utils"
import Link from "next/link"

const config = {
  warning: { icon: AlertTriangle, color: "text-warning", bg: "bg-[oklch(0.8_0.15_75_/_12%)]" },
  positive: { icon: TrendingUp, color: "text-primary", bg: "bg-[oklch(0.78_0.16_162_/_12%)]" },
  info: { icon: Info, color: "text-accent", bg: "bg-[oklch(0.7_0.13_230_/_12%)]" },
}

export function AiInsights() {
  return (
    <Card className="p-5">
      <div className="flex items-center justify-between">
        <div className="flex items-center gap-2">
          <Sparkles className="h-4 w-4 text-primary" />
          <h3 className="font-semibold">AI Insights</h3>
        </div>
        <Link href="/assistant" className="text-xs font-medium text-primary hover:underline">
          Ask AI
        </Link>
      </div>

      <div className="mt-4 space-y-3">
        {aiInsights.map((insight) => {
          const c = config[insight.severity]
          const Icon = c.icon
          return (
            <div key={insight.title} className="flex gap-3 rounded-lg border border-border bg-secondary/30 p-3">
              <div className={cn("flex h-8 w-8 shrink-0 items-center justify-center rounded-lg", c.bg)}>
                <Icon className={cn("h-4 w-4", c.color)} />
              </div>
              <div>
                <p className="text-sm font-medium">{insight.title}</p>
                <p className="mt-0.5 text-sm leading-relaxed text-muted-foreground">{insight.body}</p>
              </div>
            </div>
          )
        })}
      </div>
    </Card>
  )
}
