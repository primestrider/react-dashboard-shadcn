import { QueryClient, QueryClientProvider } from "@tanstack/react-query"
import { render, screen, within } from "@testing-library/react"
import userEvent from "@testing-library/user-event"
import type { ReactNode } from "react"
import { beforeAll, describe, expect, it, vi } from "vitest"

import { i18n } from "@/plugins/language"

import * as api from "../services/api"
import { MOCK_RECENT_ORDERS, MOCK_STATS, MOCK_TOP_PRODUCTS } from "../services/mock-data"
import RecentOrdersTable from "./RecentOrdersTable"
import StatCards from "./StatCards"
import TopProducts from "./TopProducts"

vi.mock("../services/api", () => ({
  fetchDashboardStats: vi.fn(),
  fetchRevenue: vi.fn(),
  fetchRecentOrders: vi.fn(),
  fetchTopProducts: vi.fn(),
}))

/** Renders `ui` with a fresh query client that does not retry, so errors surface at once. */
function renderWithQuery(ui: ReactNode) {
  const queryClient = new QueryClient({ defaultOptions: { queries: { retry: false } } })
  render(<QueryClientProvider client={queryClient}>{ui}</QueryClientProvider>)
}

describe("dashboard sections", () => {
  beforeAll(async () => {
    await i18n.changeLanguage("en")
  })

  it("shows each KPI with its formatted value and the direction of change in words", async () => {
    vi.mocked(api.fetchDashboardStats).mockResolvedValue(MOCK_STATS)
    renderWithQuery(<StatCards />)

    expect(await screen.findByText("$205,433")).toBeInTheDocument()
    expect(screen.getByText("Total revenue")).toBeInTheDocument()
    expect(screen.getByText("3.42%")).toBeInTheDocument()
    expect(screen.getByText("Up 12.4%")).toBeInTheDocument()
    expect(screen.getByText("Down 2.3%")).toBeInTheDocument()
  })

  it("lists recent orders with a translated status for each row", async () => {
    vi.mocked(api.fetchRecentOrders).mockResolvedValue(MOCK_RECENT_ORDERS)
    renderWithQuery(<RecentOrdersTable />)

    // The invoice number renders twice (its own column, and under the name on narrow screens).
    const [invoiceCell] = await screen.findAllByText("INV-1045")
    const row = invoiceCell?.closest("tr") ?? null
    expect(row).not.toBeNull()
    expect(within(row as HTMLElement).getByText("Refunded")).toBeInTheDocument()
    expect(within(row as HTMLElement).getByText("$120")).toBeInTheDocument()
    // Header row + one row per order.
    expect(screen.getAllByRole("row")).toHaveLength(MOCK_RECENT_ORDERS.length + 1)
  })

  it("shows an error with a retry button, and loads the data when retried", async () => {
    vi.mocked(api.fetchTopProducts)
      .mockRejectedValueOnce(new Error("network down"))
      .mockResolvedValue(MOCK_TOP_PRODUCTS)
    const user = userEvent.setup()
    renderWithQuery(<TopProducts />)

    expect(await screen.findByRole("alert")).toHaveTextContent("Could not load this section.")
    await user.click(screen.getByRole("button", { name: "Try again" }))

    expect(await screen.findByText("Wireless Headphones")).toBeInTheDocument()
    expect(screen.getByText("842 units")).toBeInTheDocument()
    expect(screen.queryByRole("alert")).not.toBeInTheDocument()
  })
})
