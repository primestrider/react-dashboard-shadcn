import RecentOrdersTable from "../components/RecentOrdersTable"
import RevenueChart from "../components/RevenueChart"
import StatCards from "../components/StatCards"
import TopProducts from "../components/TopProducts"

/**
 * Dashboard overview page: the KPI strip first, then the revenue trend with best sellers
 * beside it, then recent orders. Each section loads and fails on its own.
 */
export default function DashboardView() {
  return (
    <div className="flex min-w-0 flex-1 flex-col gap-4 p-4 md:gap-6 md:p-6">
      <StatCards />

      <div className="grid grid-cols-1 gap-4 md:gap-6 xl:grid-cols-3">
        <div className="min-w-0 xl:col-span-2">
          <RevenueChart />
        </div>
        <TopProducts />
      </div>

      <RecentOrdersTable />
    </div>
  )
}
