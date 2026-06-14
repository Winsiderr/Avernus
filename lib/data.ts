// Central mock data for WealthOS

export const netWorth = {
  total: 128430,
  today: 412,
  todayPct: 0.32,
  month: 3910,
  monthPct: 3.14,
  year: 22140,
  yearPct: 20.8,
  wealthScore: 82,
}

export const performanceSeries = [
  { date: "Jan", value: 106290 },
  { date: "Feb", value: 109840 },
  { date: "Mar", value: 104120 },
  { date: "Apr", value: 112760 },
  { date: "May", value: 118300 },
  { date: "Jun", value: 115940 },
  { date: "Jul", value: 121480 },
  { date: "Aug", value: 119220 },
  { date: "Sep", value: 124870 },
  { date: "Oct", value: 122310 },
  { date: "Nov", value: 126540 },
  { date: "Dec", value: 128430 },
]

export type AllocationSlice = {
  name: string
  value: number
  pct: number
  color: string
}

export const allocation: AllocationSlice[] = [
  { name: "Crypto", value: 53941, pct: 42, color: "var(--chart-1)" },
  { name: "Stocks", value: 32108, pct: 25, color: "var(--chart-2)" },
  { name: "Cash", value: 23117, pct: 18, color: "var(--chart-3)" },
  { name: "Real Estate", value: 19264, pct: 15, color: "var(--chart-4)" },
]

export const wealthScoreBreakdown = [
  { metric: "Diversification", score: 74, note: "Moderate spread across 4 categories" },
  { metric: "Liquidity", score: 91, note: "Healthy cash reserves" },
  { metric: "Savings Rate", score: 86, note: "Saving 28% of income" },
  { metric: "Risk Exposure", score: 68, note: "Elevated crypto volatility" },
  { metric: "Asset Concentration", score: 79, note: "Bitcoin is 31% of net worth" },
]

export const scoreRecommendations = [
  "Reduce crypto concentration below 35% to improve risk balance.",
  "Add a bond or fixed-income position to diversify volatility.",
  "Increase emergency fund to cover 6 months of expenses.",
]

export type Asset = {
  id: string
  name: string
  ticker?: string
  category: "Crypto" | "Stocks" | "Cash" | "Real Estate" | "Commodities" | "Collectibles"
  value: number
  performance: number
  allocation: number
  lastUpdated: string
  source: string
}

export const assets: Asset[] = [
  { id: "btc", name: "Bitcoin", ticker: "BTC", category: "Crypto", value: 39780, performance: 8.4, allocation: 31, lastUpdated: "2 min ago", source: "Coinbase" },
  { id: "eth", name: "Ethereum", ticker: "ETH", category: "Crypto", value: 11240, performance: -3.2, allocation: 8.8, lastUpdated: "2 min ago", source: "MetaMask" },
  { id: "sol", name: "Solana", ticker: "SOL", category: "Crypto", value: 2921, performance: 12.6, allocation: 2.3, lastUpdated: "5 min ago", source: "Phantom" },
  { id: "aapl", name: "Apple Inc.", ticker: "AAPL", category: "Stocks", value: 14320, performance: 1.9, allocation: 11.2, lastUpdated: "1 hr ago", source: "Trading212" },
  { id: "vusa", name: "Vanguard S&P 500", ticker: "VUSA", category: "Stocks", value: 12480, performance: 2.4, allocation: 9.7, lastUpdated: "1 hr ago", source: "Interactive Brokers" },
  { id: "nvda", name: "NVIDIA Corp.", ticker: "NVDA", category: "Stocks", value: 5308, performance: 6.1, allocation: 4.1, lastUpdated: "1 hr ago", source: "eToro" },
  { id: "gbp", name: "GBP Current Account", category: "Cash", value: 15117, performance: 0.1, allocation: 11.8, lastUpdated: "3 hr ago", source: "Open Banking" },
  { id: "savings", name: "High-Yield Savings", category: "Cash", value: 8000, performance: 0.4, allocation: 6.2, lastUpdated: "3 hr ago", source: "Open Banking" },
  { id: "flat", name: "Manchester Flat", category: "Real Estate", value: 19264, performance: 0.8, allocation: 15, lastUpdated: "30 days ago", source: "Manual" },
  { id: "gold", name: "Gold Bullion", category: "Commodities", value: 4200, performance: 1.3, allocation: 3.3, lastUpdated: "Manual", source: "Manual" },
  { id: "watch", name: "Rolex Submariner", category: "Collectibles", value: 9800, performance: 2.1, allocation: 7.6, lastUpdated: "Manual", source: "Manual" },
]

export type TimelineEvent = {
  id: string
  type: "buy" | "sell" | "income" | "dividend" | "subscription" | "transfer" | "deposit" | "withdrawal"
  title: string
  detail: string
  amount: number
  date: string
  time: string
}

export const timeline: TimelineEvent[] = [
  { id: "1", type: "buy", title: "Bought Bitcoin", detail: "0.012 BTC via Coinbase", amount: -480, date: "Today", time: "14:32" },
  { id: "2", type: "income", title: "Received Salary", detail: "Monthly payroll deposit", amount: 4200, date: "Today", time: "09:01" },
  { id: "3", type: "dividend", title: "Dividend Received", detail: "VUSA quarterly distribution", amount: 86, date: "Yesterday", time: "16:45" },
  { id: "4", type: "subscription", title: "Subscription Renewal", detail: "Adobe Creative Cloud", amount: -52, date: "Yesterday", time: "08:00" },
  { id: "5", type: "buy", title: "Stock Purchase", detail: "12 shares of NVDA", amount: -1340, date: "2 days ago", time: "15:10" },
  { id: "6", type: "transfer", title: "Crypto Transfer", detail: "ETH moved to Ledger", amount: 0, date: "3 days ago", time: "11:22" },
  { id: "7", type: "deposit", title: "Large Deposit", detail: "Transfer from external bank", amount: 5000, date: "5 days ago", time: "10:05" },
  { id: "8", type: "withdrawal", title: "Large Withdrawal", detail: "Property deposit payment", amount: -3500, date: "1 week ago", time: "13:40" },
]

export type Goal = {
  id: string
  name: string
  current: number
  target: number
  targetDate: string
  estCompletion: string
  category: string
}

export const goals: Goal[] = [
  { id: "g1", name: "Retirement Fund", current: 84200, target: 500000, targetDate: "2045", estCompletion: "On track · 2044", category: "Retirement" },
  { id: "g2", name: "House Deposit", current: 38500, target: 60000, targetDate: "Dec 2026", estCompletion: "Ahead · Aug 2026", category: "House Purchase" },
  { id: "g3", name: "Emergency Fund", current: 14800, target: 18000, targetDate: "Mar 2026", estCompletion: "On track · Feb 2026", category: "Emergency Fund" },
  { id: "g4", name: "Japan Trip", current: 2100, target: 6000, targetDate: "Sep 2026", estCompletion: "Behind · Nov 2026", category: "Vacation" },
]

export type Subscription = {
  id: string
  name: string
  category: string
  monthly: number
  renewsIn: number
  renewalDate: string
}

export const subscriptions: Subscription[] = [
  { id: "s1", name: "Netflix", category: "Entertainment", monthly: 15.99, renewsIn: 3, renewalDate: "14 Jun" },
  { id: "s2", name: "Spotify", category: "Music", monthly: 11.99, renewsIn: 8, renewalDate: "19 Jun" },
  { id: "s3", name: "ChatGPT Plus", category: "Productivity", monthly: 20.0, renewsIn: 1, renewalDate: "12 Jun" },
  { id: "s4", name: "Adobe Creative Cloud", category: "Design", monthly: 51.98, renewsIn: 27, renewalDate: "8 Jul" },
  { id: "s5", name: "iCloud+", category: "Storage", monthly: 2.99, renewsIn: 14, renewalDate: "25 Jun" },
  { id: "s6", name: "Amazon Prime", category: "Shopping", monthly: 8.99, renewsIn: 19, renewalDate: "30 Jun" },
]

export const aiInsights = [
  {
    title: "Concentration risk detected",
    body: "Your portfolio is heavily concentrated in crypto assets. 68% of your net worth depends on cryptocurrency market performance.",
    severity: "warning" as const,
  },
  {
    title: "Savings rate is strong",
    body: "You're saving 28% of your income this month — well above the 20% benchmark for your goals.",
    severity: "positive" as const,
  },
  {
    title: "Rebalancing opportunity",
    body: "Adding a fixed-income position could reduce portfolio volatility by an estimated 14% with minimal impact on returns.",
    severity: "info" as const,
  },
]

export const forecastScenarios = [
  { horizon: "1 Year", worst: 118000, expected: 142000, best: 168000 },
  { horizon: "5 Years", worst: 156000, expected: 248000, best: 392000 },
  { horizon: "10 Years", worst: 214000, expected: 486000, best: 912000 },
]

export const investorMetrics = [
  { label: "CAGR", value: "18.4%", note: "5-year compound annual growth" },
  { label: "Sharpe Ratio", value: "1.42", note: "Risk-adjusted return" },
  { label: "Volatility", value: "22.7%", note: "Annualized standard deviation" },
  { label: "Max Drawdown", value: "-31.2%", note: "Largest peak-to-trough" },
  { label: "Annualized Return", value: "16.9%", note: "Trailing 12 months" },
  { label: "Beta", value: "1.08", note: "Market correlation" },
]

export const assetHealth = [
  { label: "Crypto Risk", status: "High", tone: "danger" as const },
  { label: "Liquidity", status: "Excellent", tone: "success" as const },
  { label: "Diversification", status: "Moderate", tone: "warning" as const },
  { label: "Cash Reserve", status: "Good", tone: "success" as const },
]

export const notifications = [
  { id: "n1", title: "Bitcoin moved +10%", detail: "BTC is up significantly in the last 24 hours.", time: "12m ago", unread: true },
  { id: "n2", title: "Goal milestone reached", detail: "House Deposit passed 60% of target.", time: "2h ago", unread: true },
  { id: "n3", title: "Large transaction detected", detail: "£5,000 deposit from external bank.", time: "5h ago", unread: true },
  { id: "n4", title: "Subscription renewal approaching", detail: "ChatGPT Plus renews tomorrow.", time: "8h ago", unread: false },
  { id: "n5", title: "Portfolio down 5%", detail: "Crypto holdings dropped overnight.", time: "1d ago", unread: false },
]

export const connections = {
  wallets: [
    { name: "MetaMask", connected: true },
    { name: "Phantom", connected: true },
    { name: "Rabby", connected: false },
    { name: "Ledger", connected: true },
    { name: "WalletConnect", connected: false },
  ],
  exchanges: [
    { name: "Binance", connected: false },
    { name: "Coinbase", connected: true },
    { name: "Kraken", connected: false },
    { name: "Bybit", connected: false },
  ],
  brokerages: [
    { name: "Interactive Brokers", connected: true },
    { name: "Trading212", connected: true },
    { name: "eToro", connected: true },
  ],
  banks: [{ name: "Open Banking", connected: true }],
}

export const sectorExposure = [
  { name: "Technology", pct: 38 },
  { name: "Financials", pct: 18 },
  { name: "Consumer", pct: 14 },
  { name: "Energy", pct: 9 },
  { name: "Healthcare", pct: 11 },
  { name: "Other", pct: 10 },
]

export const countryExposure = [
  { name: "United States", pct: 52 },
  { name: "United Kingdom", pct: 24 },
  { name: "Eurozone", pct: 12 },
  { name: "Asia Pacific", pct: 8 },
  { name: "Other", pct: 4 },
]
