import { Card } from "@/components/ui/card"
import { connections } from "@/lib/data"
import { Check, Plus, Wallet, Building2, LineChart, Landmark } from "lucide-react"
import { cn } from "@/lib/utils"

const groups = [
  { key: "wallets", label: "Crypto Wallets", icon: Wallet, items: connections.wallets },
  { key: "exchanges", label: "Crypto Exchanges", icon: Building2, items: connections.exchanges },
  { key: "brokerages", label: "Brokerage Accounts", icon: LineChart, items: connections.brokerages },
  { key: "banks", label: "Bank Accounts", icon: Landmark, items: connections.banks },
] as const

export function ConnectionsPanel() {
  return (
    <div className="grid grid-cols-1 gap-4 md:grid-cols-2 xl:grid-cols-4">
      {groups.map((group) => {
        const Icon = group.icon
        return (
          <Card key={group.key} className="p-5">
            <div className="flex items-center gap-2">
              <div className="flex h-8 w-8 items-center justify-center rounded-lg bg-secondary">
                <Icon className="h-4 w-4 text-primary" />
              </div>
              <h3 className="text-sm font-semibold">{group.label}</h3>
            </div>
            <div className="mt-4 space-y-2">
              {group.items.map((item) => (
                <div
                  key={item.name}
                  className="flex items-center justify-between rounded-lg border border-border bg-secondary/30 px-3 py-2"
                >
                  <span className="text-sm">{item.name}</span>
                  {item.connected ? (
                    <span className="inline-flex items-center gap-1 text-xs font-medium text-primary">
                      <Check className="h-3.5 w-3.5" /> Linked
                    </span>
                  ) : (
                    <button className="inline-flex items-center gap-1 text-xs font-medium text-muted-foreground hover:text-foreground">
                      <Plus className="h-3.5 w-3.5" /> Connect
                    </button>
                  )}
                </div>
              ))}
            </div>
          </Card>
        )
      })}
    </div>
  )
}
