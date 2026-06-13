import { Card } from "@/components/ui/card"
import { assetHealth } from "@/lib/data"
import { cn } from "@/lib/utils"
import { ShieldAlert, Droplets, Layers, PiggyBank } from "lucide-react"

const icons = [ShieldAlert, Droplets, Layers, PiggyBank]
const toneColor = {
  success: "text-primary",
  danger: "text-destructive",
  warning: "text-warning",
}

export function AssetHealthCards() {
  return (
    <div className="grid grid-cols-2 gap-4 lg:grid-cols-4">
      {assetHealth.map((item, i) => {
        const Icon = icons[i]
        return (
          <Card key={item.label} className="p-4">
            <div className="flex items-center justify-between">
              <span className="text-sm text-muted-foreground">{item.label}</span>
              <Icon className={cn("h-4 w-4", toneColor[item.tone])} />
            </div>
            <p className={cn("mt-2 text-lg font-semibold", toneColor[item.tone])}>{item.status}</p>
          </Card>
        )
      })}
    </div>
  )
}
