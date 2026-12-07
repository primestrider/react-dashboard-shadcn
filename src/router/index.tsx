import { createBrowserRouter } from "react-router"

import dashboardRoutes from "@/features/dashboard/routes"
import utilRoutes from "@/shared/routes"
import RootErrorBoundary from "@/shared/views/RootErrorBoundary"

const listRoutes = [...dashboardRoutes, ...utilRoutes]

const router = createBrowserRouter(
  [
    {
      // Pathless root route: renders children via its default <Outlet /> and
      // catches errors from every route below it.
      ErrorBoundary: RootErrorBoundary,
      children: listRoutes,
    },
  ],
  {
    basename: import.meta.env.BASE_URL,
  },
)

export default router
