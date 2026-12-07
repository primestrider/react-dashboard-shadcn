import type { DashboardStat, RecentOrder, RevenuePoint, RevenueRange, TopProduct } from "../models"
import { MOCK_RECENT_ORDERS, MOCK_REVENUE, MOCK_STATS, MOCK_TOP_PRODUCTS } from "./mock-data"

/** Simulated network latency so loading states are visible in the demo. */
const MOCK_DELAY_MS = 400

const RANGE_DAYS: Record<RevenueRange, number> = { "7d": 7, "30d": 30, "90d": 90 }

/**
 * Resolves `data` after a short delay, the way a real request would.
 * Swap each fetcher's body for `axiosInstance.get(...)` once a backend exists.
 */
const respond = <T>(data: T): Promise<T> =>
  new Promise((resolve) => setTimeout(() => resolve(data), MOCK_DELAY_MS))

/** KPI tiles for the current period. */
export const fetchDashboardStats = (): Promise<DashboardStat[]> => respond(MOCK_STATS)

/** Daily revenue for the last 7, 30 or 90 days, oldest first. */
export const fetchRevenue = (range: RevenueRange): Promise<RevenuePoint[]> =>
  respond(MOCK_REVENUE.slice(-RANGE_DAYS[range]))

/** The latest orders, newest first. */
export const fetchRecentOrders = (): Promise<RecentOrder[]> => respond(MOCK_RECENT_ORDERS)

/** Best-selling products this period, highest first. */
export const fetchTopProducts = (): Promise<TopProduct[]> => respond(MOCK_TOP_PRODUCTS)
