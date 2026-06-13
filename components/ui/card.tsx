"use client"

import { cn } from "@/lib/utils"

export function Card({
  className,
  children,
  glass = true,
  ...props
}: React.HTMLAttributes<HTMLDivElement> & { glass?: boolean }) {
  return (
    <div
      className={cn(
        "rounded-xl",
        glass ? "glass" : "bg-card border border-border",
        className,
      )}
      {...props}
    >
      {children}
    </div>
  )
}
