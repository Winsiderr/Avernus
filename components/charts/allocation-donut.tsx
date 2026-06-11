"use client"

import { Cell, Pie, PieChart, ResponsiveContainer, Tooltip } from "recharts"
import type { AllocationSlice } from "@/lib/data"
import { formatGBP } from "@/lib/utils"

export function AllocationDonut({
  data,
  height = 240,
}: {
  data: AllocationSlice[]
  height?: number
}) {
  return (
    <ResponsiveContainer width="100%" height={height}>
      <PieChart>
        <Pie
          data={data}
          dataKey="value"
          nameKey="name"
          cx="50%"
          cy="50%"
          innerRadius="62%"
          outerRadius="92%"
          paddingAngle={3}
          stroke="none"
        >
          {data.map((slice) => (
            <Cell key={slice.name} fill={slice.color} />
          ))}
        </Pie>
        <Tooltip
          contentStyle={{
            background: "var(--popover)",
            border: "1px solid var(--border)",
            borderRadius: "0.75rem",
            color: "var(--popover-foreground)",
            fontSize: "13px",
          }}
          formatter={(v: number, n: string) => [formatGBP(v), n]}
        />
      </PieChart>
    </ResponsiveContainer>
  )
}
