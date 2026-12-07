import type { DashboardStat, RecentOrder, RevenuePoint, TopProduct } from "../models"

/**
 * Demo data for the dashboard. It stands in for a backend so the page works offline;
 * replace the fetchers in `api.ts` with real `axiosInstance` calls when an API exists.
 */

/** Last day of the demo revenue series; fixed so tests and screenshots are stable. */
const REVENUE_END_DATE = Date.UTC(2026, 11, 6)
const DAY_MS = 24 * 60 * 60 * 1000

/**
 * Builds 90 days of revenue with a weekly rhythm and a slow upward trend.
 * Deterministic (no `Math.random`) so every render and test sees the same numbers.
 */
function buildRevenueSeries(days: number): RevenuePoint[] {
  return Array.from({ length: days }, (_, index) => {
    const date = new Date(REVENUE_END_DATE - (days - 1 - index) * DAY_MS)
    const weekly = Math.sin((index / 7) * 2 * Math.PI) * 900
    const noise = ((index * 37) % 11) * 120
    const trend = index * 28

    return {
      date: date.toISOString().slice(0, 10),
      revenue: Math.round(4200 + trend + weekly + noise),
    }
  })
}

export const MOCK_REVENUE: RevenuePoint[] = buildRevenueSeries(90)

/** KPI period: the last 30 days, so the revenue tile matches the chart's default range. */
const STATS_PERIOD_DAYS = 30

export const MOCK_STATS: DashboardStat[] = [
  {
    key: "revenue",
    value: MOCK_REVENUE.slice(-STATS_PERIOD_DAYS).reduce((sum, point) => sum + point.revenue, 0),
    format: "currency",
    changePercent: 12.4,
  },
  { key: "orders", value: 2_350, format: "number", changePercent: 8.1 },
  { key: "customers", value: 1_284, format: "number", changePercent: -2.3 },
  { key: "conversion", value: 3.42, format: "percent", changePercent: 0.6 },
]

export const MOCK_RECENT_ORDERS: RecentOrder[] = [
  {
    id: "INV-1048",
    customer: "Olivia Martin",
    email: "olivia.martin@example.com",
    createdAt: "2026-12-06T09:24:00Z",
    status: "paid",
    amount: 1_999,
  },
  {
    id: "INV-1047",
    customer: "Budi Santoso",
    email: "budi.santoso@example.com",
    createdAt: "2026-12-06T08:02:00Z",
    status: "pending",
    amount: 349,
  },
  {
    id: "INV-1046",
    customer: "Jackson Lee",
    email: "jackson.lee@example.com",
    createdAt: "2026-12-05T16:45:00Z",
    status: "paid",
    amount: 799,
  },
  {
    id: "INV-1045",
    customer: "Siti Rahma",
    email: "siti.rahma@example.com",
    createdAt: "2026-12-05T11:10:00Z",
    status: "refunded",
    amount: 120,
  },
  {
    id: "INV-1044",
    customer: "William Kim",
    email: "will.kim@example.com",
    createdAt: "2026-12-04T19:31:00Z",
    status: "paid",
    amount: 2_450,
  },
]

export const MOCK_TOP_PRODUCTS: TopProduct[] = [
  { name: "Wireless Headphones", unitsSold: 842 },
  { name: "Mechanical Keyboard", unitsSold: 613 },
  { name: "USB-C Hub", unitsSold: 488 },
  { name: "4K Monitor", unitsSold: 297 },
  { name: "Laptop Stand", unitsSold: 215 },
]
