"use client"

import { useMemo, useState } from "react"
import { Search, ArrowUpDown, ArrowUpRight, ArrowDownRight } from "lucide-react"
import { Card } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { assets, type Asset } from "@/lib/data"
import { cn, formatGBP, formatPct } from "@/lib/utils"

const categories = ["All", "Crypto", "Stocks", "Cash", "Real Estate", "Commodities", "Collectibles"]
type SortKey = "name" | "value" | "performance" | "allocation"

const catTone: Record<string, "success" | "info" | "warning" | "neutral"> = {
  Crypto: "success",
  Stocks: "info",
  Cash: "neutral",
  "Real Estate": "warning",
  Commodities: "warning",
  Collectibles: "info",
}

export function AssetsTable() {
  const [query, setQuery] = useState("")
  const [category, setCategory] = useState("All")
  const [sort, setSort] = useState<{ key: SortKey; dir: "asc" | "desc" }>({ key: "value", dir: "desc" })

  const filtered = useMemo(() => {
    let list = assets.filter((a) => {
      const matchesQuery =
        a.name.toLowerCase().includes(query.toLowerCase()) ||
        a.ticker?.toLowerCase().includes(query.toLowerCase()) ||
        a.source.toLowerCase().includes(query.toLowerCase())
      const matchesCat = category === "All" || a.category === category
      return matchesQuery && matchesCat
    })
    list = [...list].sort((a, b) => {
      const dir = sort.dir === "asc" ? 1 : -1
      if (sort.key === "name") return a.name.localeCompare(b.name) * dir
      return ((a[sort.key] as number) - (b[sort.key] as number)) * dir
    })
    return list
  }, [query, category, sort])

  const toggleSort = (key: SortKey) =>
    setSort((s) => ({ key, dir: s.key === key && s.dir === "desc" ? "asc" : "desc" }))

  return (
    <Card className="overflow-hidden">
      <div className="flex flex-col gap-3 border-b border-border p-4 md:flex-row md:items-center md:justify-between">
        <div className="relative">
          <Search className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground" />
          <input
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Search assets..."
            className="h-9 w-full rounded-lg border border-input bg-secondary/60 pl-9 pr-3 text-sm outline-none placeholder:text-muted-foreground focus:border-ring md:w-64"
          />
        </div>
        <div className="scrollbar-thin flex gap-1.5 overflow-x-auto pb-1">
          {categories.map((c) => (
            <button
              key={c}
              onClick={() => setCategory(c)}
              className={cn(
                "shrink-0 rounded-lg px-3 py-1.5 text-xs font-medium transition-colors",
                category === c ? "bg-primary text-primary-foreground" : "bg-secondary/60 text-muted-foreground hover:text-foreground",
              )}
            >
              {c}
            </button>
          ))}
        </div>
      </div>

      <div className="scrollbar-thin overflow-x-auto">
        <table className="w-full min-w-[720px] text-sm">
          <thead>
            <tr className="border-b border-border text-left text-xs text-muted-foreground">
              <Th onClick={() => toggleSort("name")}>Name</Th>
              <th className="px-4 py-3 font-medium">Category</th>
              <Th onClick={() => toggleSort("value")} className="text-right">Value</Th>
              <Th onClick={() => toggleSort("performance")} className="text-right">Performance</Th>
              <Th onClick={() => toggleSort("allocation")} className="text-right">Allocation</Th>
              <th className="px-4 py-3 text-right font-medium">Last Updated</th>
            </tr>
          </thead>
          <tbody>
            {filtered.map((a) => (
              <AssetRow key={a.id} asset={a} />
            ))}
            {filtered.length === 0 && (
              <tr>
                <td colSpan={6} className="px-4 py-10 text-center text-muted-foreground">
                  No assets match your filters.
                </td>
              </tr>
            )}
          </tbody>
        </table>
      </div>
    </Card>
  )
}

function Th({
  children,
  onClick,
  className,
}: {
  children: React.ReactNode
  onClick: () => void
  className?: string
}) {
  return (
    <th className={cn("px-4 py-3 font-medium", className)}>
      <button onClick={onClick} className={cn("inline-flex items-center gap-1 hover:text-foreground", className?.includes("right") && "flex-row-reverse")}>
        {children}
        <ArrowUpDown className="h-3 w-3" />
      </button>
    </th>
  )
}

function AssetRow({ asset }: { asset: Asset }) {
  const positive = asset.performance >= 0
  return (
    <tr className="border-b border-border/60 transition-colors last:border-0 hover:bg-secondary/30">
      <td className="px-4 py-3">
        <div className="flex items-center gap-3">
          <div className="flex h-9 w-9 items-center justify-center rounded-lg bg-secondary text-xs font-semibold">
            {asset.ticker ?? asset.name.slice(0, 2).toUpperCase()}
          </div>
          <div>
            <p className="font-medium">{asset.name}</p>
            <p className="text-xs text-muted-foreground">{asset.source}</p>
          </div>
        </div>
      </td>
      <td className="px-4 py-3">
        <Badge tone={catTone[asset.category]}>{asset.category}</Badge>
      </td>
      <td className="px-4 py-3 text-right font-medium tabular-nums">{formatGBP(asset.value)}</td>
      <td className="px-4 py-3 text-right">
        <span className={cn("inline-flex items-center gap-1 font-medium tabular-nums", positive ? "text-primary" : "text-destructive")}>
          {positive ? <ArrowUpRight className="h-3.5 w-3.5" /> : <ArrowDownRight className="h-3.5 w-3.5" />}
          {formatPct(Math.abs(asset.performance))}
        </span>
      </td>
      <td className="px-4 py-3 text-right tabular-nums text-muted-foreground">{asset.allocation}%</td>
      <td className="px-4 py-3 text-right text-xs text-muted-foreground">{asset.lastUpdated}</td>
    </tr>
  )
}
