import type { RouteObject } from "react-router"

import { DashboardPagePath, type DashboardRouteHandle } from "../models"

const dashboardRoutes: RouteObject[] = [
  {
    path: DashboardPagePath.DASHBOARD,
    lazy: async () => ({
      Component: (await import("../layouts/DashboardLayout")).default,
    }),
    children: [
      {
        index: true,
        handle: { titleKey: "overview" } satisfies DashboardRouteHandle,
        lazy: async () => ({
          Component: (await import("../views/DashboardView")).default,
        }),
      },
    ],
  },
]

export default dashboardRoutes
