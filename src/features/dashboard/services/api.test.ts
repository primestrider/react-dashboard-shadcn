import { afterEach, beforeEach, describe, expect, it, vi } from "vitest"

import { fetchDashboardStats, fetchRevenue } from "./api"

describe("fetchRevenue", () => {
  beforeEach(() => {
    vi.useFakeTimers()
  })

  afterEach(() => {
    vi.useRealTimers()
  })

  it.each([
    ["7d", 7],
    ["30d", 30],
    ["90d", 90],
  ] as const)("returns the last %s of daily revenue, oldest first", async (range, days) => {
    const request = fetchRevenue(range)
    await vi.runAllTimersAsync()
    const points = await request

    expect(points).toHaveLength(days)
    expect(points.at(-1)?.date).toBe("2026-12-06")
    const dates = points.map((point) => point.date)
    expect(dates).toEqual([...dates].sort())
  })

  it("matches the revenue KPI, so the tile and the chart's default range agree", async () => {
    const requests = Promise.all([fetchDashboardStats(), fetchRevenue("30d")])
    await vi.runAllTimersAsync()
    const [stats, points] = await requests

    const revenueStat = stats.find((stat) => stat.key === "revenue")
    expect(revenueStat?.value).toBe(points.reduce((sum, point) => sum + point.revenue, 0))
  })
})
