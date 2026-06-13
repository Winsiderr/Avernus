import { Card } from "@/components/ui/card"
import { wealthScoreBreakdown, scoreRecommendations } from "@/lib/data"
import { Lightbulb } from "lucide-react"

export function WealthScore({ score }: { score: number }) {
  const radius = 70
  const circumference = 2 * Math.PI * radius
  const offset = circumference - (score / 100) * circumference

  return (
    <Card className="p-5">
      <div className="flex items-center justify-between">
        <h3 className="font-semibold">Wealth Score</h3>
        <span className="text-xs text-muted-foreground">Updated today</span>
      </div>

      <div className="mt-4 flex flex-col items-center gap-6 sm:flex-row sm:items-center">
        <div className="relative shrink-0">
          <svg width="180" height="180" className="-rotate-90">
            <circle cx="90" cy="90" r={radius} fill="none" stroke="var(--secondary)" strokeWidth="12" />
            <circle
              cx="90"
              cy="90"
              r={radius}
              fill="none"
              stroke="var(--primary)"
              strokeWidth="12"
              strokeLinecap="round"
              strokeDasharray={circumference}
              strokeDashoffset={offset}
            />
          </svg>
          <div className="absolute inset-0 flex flex-col items-center justify-center">
            <span className="text-4xl font-semibold tracking-tight">{score}</span>
            <span className="text-xs text-muted-foreground">out of 100</span>
          </div>
        </div>

        <div className="w-full flex-1 space-y-2.5">
          {wealthScoreBreakdown.map((item) => (
            <div key={item.metric}>
              <div className="flex items-center justify-between text-sm">
                <span className="text-muted-foreground">{item.metric}</span>
                <span className="font-medium">{item.score}</span>
              </div>
              <div className="mt-1 h-1.5 w-full overflow-hidden rounded-full bg-secondary">
                <div className="h-full rounded-full bg-primary" style={{ width: `${item.score}%` }} />
              </div>
            </div>
          ))}
        </div>
      </div>

      <div className="mt-5 space-y-2 rounded-lg border border-border bg-secondary/40 p-4">
        <div className="flex items-center gap-2 text-sm font-medium">
          <Lightbulb className="h-4 w-4 text-warning" />
          Recommendations to improve
        </div>
        <ul className="space-y-1.5">
          {scoreRecommendations.map((rec) => (
            <li key={rec} className="flex gap-2 text-sm text-muted-foreground">
              <span className="mt-1 h-1.5 w-1.5 shrink-0 rounded-full bg-primary" />
              {rec}
            </li>
          ))}
        </ul>
      </div>
    </Card>
  )
}
