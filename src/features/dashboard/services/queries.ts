import { queryOptions } from "@tanstack/react-query"

import type { RevenueRange } from "../models"
import { fetchDashboardStats, fetchRecentOrders, fetchRevenue, fetchTopProducts } from "./api"

/**
 * Query factory for this feature: keep every key + fetcher pair here.
 * In components: useQuery(dashboardQueries.revenue("30d"))
 */
export const dashboardKeys = {
  all: ["dashboard"] as const,
  stats: () => [...dashboardKeys.all, "stats"] as const,
  revenue: (range: RevenueRange) => [...dashboardKeys.all, "revenue", range] as const,
  recentOrders: () => [...dashboardKeys.all, "recent-orders"] as const,
  topProducts: () => [...dashboardKeys.all, "top-products"] as const,
}

export const dashboardQueries = {
  stats: () => queryOptions({ queryKey: dashboardKeys.stats(), queryFn: fetchDashboardStats }),
  revenue: (range: RevenueRange) =>
    queryOptions({ queryKey: dashboardKeys.revenue(range), queryFn: () => fetchRevenue(range) }),
  recentOrders: () =>
    queryOptions({ queryKey: dashboardKeys.recentOrders(), queryFn: fetchRecentOrders }),
  topProducts: () =>
    queryOptions({ queryKey: dashboardKeys.topProducts(), queryFn: fetchTopProducts }),
}
