export const DashboardPagePath = {
  DASHBOARD: "/dashboard",
} as const

/**
 * Route `handle` for dashboard pages. The layout reads it to show the page title in the
 * header, so each page names itself in one place.
 */
export type DashboardRouteHandle = {
  titleKey: "overview"
}

/** Headline metric keys; each one has a translated label under `features.dashboard.stats`. */
export type DashboardStatKey = "revenue" | "orders" | "customers" | "conversion"

/** One KPI tile: the current value and its change against the previous period. */
export type DashboardStat = {
  key: DashboardStatKey
  /** Raw value; how it is shown (currency, count, percent) is decided by `format`. */
  value: number
  format: "currency" | "number" | "percent"
  /** Change against the previous period, in percent (e.g. `12.5` or `-3.1`). */
  changePercent: number
}

/** Revenue booked on one day (ISO date `yyyy-MM-dd`). */
export type RevenuePoint = {
  date: string
  revenue: number
}

/** Time windows the revenue chart can show. */
export type RevenueRange = "7d" | "30d" | "90d"

export type OrderStatus = "paid" | "pending" | "refunded"

export type RecentOrder = {
  id: string
  customer: string
  email: string
  /** ISO date-time the order was placed. */
  createdAt: string
  status: OrderStatus
  amount: number
}

export type TopProduct = {
  name: string
  unitsSold: number
}
