"use client"

import { useState, useRef, useEffect } from "react"
import { AppShell } from "@/components/shell/app-shell"
import { Card } from "@/components/ui/card"
import { netWorth, allocation } from "@/lib/data"
import { formatGBP } from "@/lib/utils"
import { cn } from "@/lib/utils"
import { Sparkles, Send, User } from "lucide-react"

type Message = { role: "user" | "assistant"; content: string }

const suggestions = [
  "How is my net worth doing this month?",
  "Am I too concentrated in crypto?",
  "Can I afford a £3,000 holiday?",
  "How can I improve my wealth score?",
]

function answer(q: string): string {
  const lower = q.toLowerCase()
  if (lower.includes("net worth") || lower.includes("this month")) {
    return `Your net worth is currently ${formatGBP(netWorth.total)}, up ${formatGBP(netWorth.month)} (+${netWorth.monthPct}%) this month. The biggest contributor was your crypto allocation, which rebounded strongly. You're tracking ${formatGBP(netWorth.year)} ahead year-over-year.`
  }
  if (lower.includes("crypto") || lower.includes("concentrat")) {
    const crypto = allocation.find((a) => a.name === "Crypto")
    return `Yes — crypto makes up ${crypto?.pct}% of your portfolio (${formatGBP(crypto?.value ?? 0)}), which is above the 30% threshold I'd recommend for your risk profile. Bitcoin alone is 31% of your net worth. Consider trimming to rebalance into fixed income or stocks to reduce volatility.`
  }
  if (lower.includes("afford") || lower.includes("holiday") || lower.includes("3,000") || lower.includes("3000")) {
    return `Yes, comfortably. You have ${formatGBP(23117)} in cash with a healthy 6-month emergency buffer intact. A £3,000 holiday would still leave you above your liquidity target, and your current savings rate (28%) would replenish it within ~5 weeks.`
  }
  if (lower.includes("wealth score") || lower.includes("improve")) {
    return `Your wealth score is ${netWorth.wealthScore}/100 — strong. To push higher: (1) reduce crypto concentration below 35%, (2) add a fixed-income position to improve diversification, and (3) grow your emergency fund to 6 months of expenses. Each step would add an estimated 3-5 points.`
  }
  return `Based on your portfolio of ${formatGBP(netWorth.total)}, your finances are in good shape with a wealth score of ${netWorth.wealthScore}/100. Your main opportunity is reducing crypto concentration. Ask me about your net worth, risk exposure, goals, or affordability of a purchase.`
}

export default function AssistantPage() {
  const [messages, setMessages] = useState<Message[]>([
    {
      role: "assistant",
      content: `Hi James — I'm your WealthOS AI. I can see your full financial picture: ${formatGBP(netWorth.total)} net worth across crypto, stocks, cash and property. Ask me anything about your money.`,
    },
  ])
  const [input, setInput] = useState("")
  const [thinking, setThinking] = useState(false)
  const endRef = useRef<HTMLDivElement>(null)

  useEffect(() => {
    endRef.current?.scrollIntoView({ behavior: "smooth" })
  }, [messages, thinking])

  function send(text: string) {
    const q = text.trim()
    if (!q || thinking) return
    setMessages((m) => [...m, { role: "user", content: q }])
    setInput("")
    setThinking(true)
    setTimeout(() => {
      setMessages((m) => [...m, { role: "assistant", content: answer(q) }])
      setThinking(false)
    }, 700)
  }

  return (
    <AppShell title="AI Assistant" subtitle="Conversational insight into your entire financial life">
      <div className="mx-auto flex h-[calc(100vh-180px)] max-w-3xl flex-col">
        <Card className="flex flex-1 flex-col overflow-hidden">
          <div className="scrollbar-thin flex-1 space-y-5 overflow-y-auto p-5">
            {messages.map((m, i) => (
              <div key={i} className={cn("flex gap-3", m.role === "user" && "flex-row-reverse")}>
                <div
                  className={cn(
                    "flex h-8 w-8 shrink-0 items-center justify-center rounded-full",
                    m.role === "assistant" ? "bg-primary/15 text-primary" : "bg-secondary text-foreground",
                  )}
                >
                  {m.role === "assistant" ? <Sparkles className="h-4 w-4" /> : <User className="h-4 w-4" />}
                </div>
                <div
                  className={cn(
                    "max-w-[80%] rounded-2xl px-4 py-2.5 text-sm leading-relaxed",
                    m.role === "assistant"
                      ? "bg-secondary/50 text-foreground"
                      : "bg-primary text-primary-foreground",
                  )}
                >
                  {m.content}
                </div>
              </div>
            ))}
            {thinking && (
              <div className="flex gap-3">
                <div className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-primary/15 text-primary">
                  <Sparkles className="h-4 w-4" />
                </div>
                <div className="flex items-center gap-1 rounded-2xl bg-secondary/50 px-4 py-3">
                  <span className="h-2 w-2 animate-pulse rounded-full bg-muted-foreground [animation-delay:0ms]" />
                  <span className="h-2 w-2 animate-pulse rounded-full bg-muted-foreground [animation-delay:150ms]" />
                  <span className="h-2 w-2 animate-pulse rounded-full bg-muted-foreground [animation-delay:300ms]" />
                </div>
              </div>
            )}
            <div ref={endRef} />
          </div>

          {messages.length <= 1 && (
            <div className="flex flex-wrap gap-2 px-5 pb-3">
              {suggestions.map((s) => (
                <button
                  key={s}
                  onClick={() => send(s)}
                  className="rounded-full border border-border bg-secondary/40 px-3 py-1.5 text-xs text-muted-foreground transition-colors hover:border-primary/40 hover:text-foreground"
                >
                  {s}
                </button>
              ))}
            </div>
          )}

          <form
            onSubmit={(e) => {
              e.preventDefault()
              send(input)
            }}
            className="flex items-center gap-2 border-t border-border p-3"
          >
            <input
              value={input}
              onChange={(e) => setInput(e.target.value)}
              placeholder="Ask about your finances..."
              className="flex-1 bg-transparent px-3 py-2 text-sm text-foreground outline-none placeholder:text-muted-foreground"
            />
            <button
              type="submit"
              disabled={!input.trim()}
              className="flex h-9 w-9 items-center justify-center rounded-lg bg-primary text-primary-foreground transition-opacity disabled:opacity-40"
              aria-label="Send message"
            >
              <Send className="h-4 w-4" />
            </button>
          </form>
        </Card>
      </div>
    </AppShell>
  )
}
