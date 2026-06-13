"use client"

import { useState } from "react"
import { AppShell } from "@/components/shell/app-shell"
import { Card } from "@/components/ui/card"
import { ConnectionsPanel } from "@/components/assets/connections-panel"
import { cn } from "@/lib/utils"

function Toggle({ checked, onChange }: { checked: boolean; onChange: () => void }) {
  return (
    <button
      onClick={onChange}
      role="switch"
      aria-checked={checked}
      className={cn(
        "relative h-6 w-11 shrink-0 rounded-full transition-colors",
        checked ? "bg-primary" : "bg-secondary",
      )}
    >
      <span
        className={cn(
          "absolute top-0.5 h-5 w-5 rounded-full bg-background transition-transform",
          checked ? "translate-x-[22px]" : "translate-x-0.5",
        )}
      />
    </button>
  )
}

const prefs = [
  { key: "investor", label: "Investor Mode", desc: "Show advanced metrics like Sharpe ratio and beta", on: true },
  { key: "privacy", label: "Privacy Mode", desc: "Blur balances until you tap to reveal", on: false },
  { key: "ai", label: "AI Insights", desc: "Proactive alerts and recommendations", on: true },
  { key: "alerts", label: "Price Alerts", desc: "Notify on large asset movements (±10%)", on: true },
  { key: "weekly", label: "Weekly Digest", desc: "Email summary every Monday morning", on: false },
]

export default function SettingsPage() {
  const [toggles, setToggles] = useState<Record<string, boolean>>(
    Object.fromEntries(prefs.map((p) => [p.key, p.on])),
  )
  const [currency, setCurrency] = useState("GBP")

  return (
    <AppShell title="Settings" subtitle="Manage your account, connections, and preferences">
      <div className="grid gap-6 lg:grid-cols-3">
        <div className="space-y-6 lg:col-span-2">
          <Card className="p-5">
            <h3 className="font-semibold text-foreground">Profile</h3>
            <div className="mt-4 flex items-center gap-4">
              <div className="flex h-16 w-16 items-center justify-center rounded-full bg-primary/15 text-xl font-semibold text-primary">
                JS
              </div>
              <div>
                <p className="font-medium text-foreground">James Sterling</p>
                <p className="text-sm text-muted-foreground">james@sterling.io · Pro plan</p>
              </div>
            </div>
            <div className="mt-5 grid gap-4 sm:grid-cols-2">
              <label className="block">
                <span className="text-xs text-muted-foreground">Full name</span>
                <input
                  defaultValue="James Sterling"
                  className="mt-1 w-full rounded-lg border border-border bg-secondary/40 px-3 py-2 text-sm text-foreground outline-none focus:border-primary/40"
                />
              </label>
              <label className="block">
                <span className="text-xs text-muted-foreground">Base currency</span>
                <select
                  value={currency}
                  onChange={(e) => setCurrency(e.target.value)}
                  className="mt-1 w-full rounded-lg border border-border bg-secondary/40 px-3 py-2 text-sm text-foreground outline-none focus:border-primary/40"
                >
                  <option value="GBP">GBP (£)</option>
                  <option value="USD">USD ($)</option>
                  <option value="EUR">EUR (€)</option>
                </select>
              </label>
            </div>
          </Card>

          <Card className="p-5">
            <h3 className="font-semibold text-foreground">Preferences</h3>
            <ul className="mt-4 divide-y divide-border">
              {prefs.map((p) => (
                <li key={p.key} className="flex items-center justify-between gap-4 py-3.5">
                  <div>
                    <p className="text-sm font-medium text-foreground">{p.label}</p>
                    <p className="text-xs text-muted-foreground">{p.desc}</p>
                  </div>
                  <Toggle
                    checked={toggles[p.key]}
                    onChange={() => setToggles((t) => ({ ...t, [p.key]: !t[p.key] }))}
                  />
                </li>
              ))}
            </ul>
          </Card>
        </div>

        <div>
          <ConnectionsPanel />
        </div>
      </div>
    </AppShell>
  )
}
