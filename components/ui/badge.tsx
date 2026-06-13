import { cn } from "@/lib/utils"

type Tone = "success" | "danger" | "warning" | "info" | "neutral"

const tones: Record<Tone, string> = {
  success: "bg-[oklch(0.78_0.16_162_/_15%)] text-primary border-[oklch(0.78_0.16_162_/_30%)]",
  danger: "bg-[oklch(0.62_0.21_18_/_15%)] text-destructive border-[oklch(0.62_0.21_18_/_30%)]",
  warning: "bg-[oklch(0.8_0.15_75_/_15%)] text-warning border-[oklch(0.8_0.15_75_/_30%)]",
  info: "bg-[oklch(0.7_0.13_230_/_15%)] text-accent border-[oklch(0.7_0.13_230_/_30%)]",
  neutral: "bg-secondary text-secondary-foreground border-border",
}

export function Badge({
  tone = "neutral",
  className,
  children,
}: {
  tone?: Tone
  className?: string
  children: React.ReactNode
}) {
  return (
    <span
      className={cn(
        "inline-flex items-center gap-1 rounded-full border px-2.5 py-0.5 text-xs font-medium",
        tones[tone],
        className,
      )}
    >
      {children}
    </span>
  )
}
