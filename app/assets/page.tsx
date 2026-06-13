import { AppShell } from "@/components/shell/app-shell"
import { AssetsTable } from "@/components/assets/assets-table"
import { ConnectionsPanel } from "@/components/assets/connections-panel"

export default function AssetsPage() {
  return (
    <AppShell title="Assets" subtitle="Every account and holding, aggregated in one place">
      <div className="space-y-6">
        <div>
          <h2 className="mb-3 text-sm font-semibold text-muted-foreground">Connected Accounts</h2>
          <ConnectionsPanel />
        </div>
        <div>
          <h2 className="mb-3 text-sm font-semibold text-muted-foreground">All Holdings</h2>
          <AssetsTable />
        </div>
      </div>
    </AppShell>
  )
}
