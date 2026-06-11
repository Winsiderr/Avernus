"use client"

import { useState } from "react"
import { Search, Bell, Menu, X, Plus } from "lucide-react"
import { notifications } from "@/lib/data"
import { cn } from "@/lib/utils"

export function Topbar({
  title,
  subtitle,
  onMenu,
}: {
  title: string
  subtitle?: string
  onMenu: () => void
}) {
  const [showNotifs, setShowNotifs] = useState(false)
  const unread = notifications.filter((n) => n.unread).length

  return (
    <header className="sticky top-0 z-30 flex h-16 items-center gap-3 border-b border-border bg-background/70 px-4 backdrop-blur-xl md:px-6">
      <button
        onClick={onMenu}
        className="flex h-9 w-9 items-center justify-center rounded-lg text-muted-foreground hover:bg-secondary lg:hidden"
        aria-label="Open menu"
      >
        <Menu className="h-5 w-5" />
      </button>

      <div className="hidden min-w-0 flex-col md:flex">
        <h1 className="truncate text-lg font-semibold tracking-tight">{title}</h1>
        {subtitle && <p className="truncate text-xs text-muted-foreground">{subtitle}</p>}
      </div>

      <div className="ml-auto flex items-center gap-2 md:gap-3">
        <div className="relative hidden sm:block">
          <Search className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground" />
          <input
            type="text"
            placeholder="Search assets, transactions..."
            className="h-9 w-44 rounded-lg border border-input bg-secondary/60 pl-9 pr-3 text-sm outline-none transition-all placeholder:text-muted-foreground focus:w-64 focus:border-ring focus:bg-secondary md:w-56"
          />
        </div>

        <button className="hidden h-9 items-center gap-1.5 rounded-lg bg-primary px-3 text-sm font-medium text-primary-foreground transition-opacity hover:opacity-90 sm:flex">
          <Plus className="h-4 w-4" />
          Add Asset
        </button>

        <div className="relative">
          <button
            onClick={() => setShowNotifs((s) => !s)}
            className="relative flex h-9 w-9 items-center justify-center rounded-lg text-muted-foreground hover:bg-secondary"
            aria-label="Notifications"
          >
            <Bell className="h-5 w-5" />
            {unread > 0 && (
              <span className="absolute right-1.5 top-1.5 h-2 w-2 rounded-full bg-primary ring-2 ring-background" />
            )}
          </button>

          {showNotifs && (
            <>
              <div className="fixed inset-0 z-40" onClick={() => setShowNotifs(false)} />
              <div className="glass-strong animate-fade-up absolute right-0 top-12 z-50 w-80 rounded-xl p-2 shadow-2xl">
                <div className="flex items-center justify-between px-3 py-2">
                  <span className="text-sm font-semibold">Notifications</span>
                  <button onClick={() => setShowNotifs(false)} className="text-muted-foreground hover:text-foreground">
                    <X className="h-4 w-4" />
                  </button>
                </div>
                <div className="scrollbar-thin max-h-80 space-y-1 overflow-y-auto">
                  {notifications.map((n) => (
                    <div
                      key={n.id}
                      className={cn(
                        "rounded-lg p-3 transition-colors hover:bg-secondary/60",
                        n.unread && "bg-secondary/40",
                      )}
                    >
                      <div className="flex items-start gap-2">
                        {n.unread && <span className="mt-1.5 h-2 w-2 shrink-0 rounded-full bg-primary" />}
                        <div className={cn("min-w-0", !n.unread && "pl-4")}>
                          <p className="text-sm font-medium">{n.title}</p>
                          <p className="text-xs text-muted-foreground">{n.detail}</p>
                          <p className="mt-0.5 text-[11px] text-muted-foreground">{n.time}</p>
                        </div>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </>
          )}
        </div>
      </div>
    </header>
  )
}
