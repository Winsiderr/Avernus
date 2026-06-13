import { Card } from "@/components/ui/card"

export function ExposureBars({
  title,
  data,
}: {
  title: string
  data: { name: string; pct: number }[]
}) {
  return (
    <Card className="p-5">
      <h3 className="font-semibold">{title}</h3>
      <div className="mt-4 space-y-3">
        {data.map((item) => (
          <div key={item.name}>
            <div className="flex items-center justify-between text-sm">
              <span className="text-muted-foreground">{item.name}</span>
              <span className="font-medium tabular-nums">{item.pct}%</span>
            </div>
            <div className="mt-1.5 h-2 w-full overflow-hidden rounded-full bg-secondary">
              <div className="h-full rounded-full bg-gradient-to-r from-primary to-accent" style={{ width: `${item.pct}%` }} />
            </div>
          </div>
        ))}
      </div>
    </Card>
  )
}
