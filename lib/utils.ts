import { clsx, type ClassValue } from "clsx"
import { twMerge } from "tailwind-merge"

export function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs))
}

export function formatGBP(value: number, opts?: { compact?: boolean; sign?: boolean }) {
  const sign = opts?.sign && value > 0 ? "+" : ""
  const formatted = new Intl.NumberFormat("en-GB", {
    style: "currency",
    currency: "GBP",
    notation: opts?.compact ? "compact" : "standard",
    maximumFractionDigits: opts?.compact ? 1 : 0,
  }).format(value)
  return `${sign}${formatted}`
}

export function formatPct(value: number, opts?: { sign?: boolean }) {
  const sign = opts?.sign && value > 0 ? "+" : ""
  return `${sign}${value.toFixed(2)}%`
}
