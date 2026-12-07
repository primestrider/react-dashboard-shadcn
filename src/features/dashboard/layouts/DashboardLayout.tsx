import { useTranslation } from "react-i18next"
import { Outlet, useMatches } from "react-router"

import { Badge } from "@/shared/components/ui/badge"
import { Separator } from "@/shared/components/ui/separator"
import { SidebarInset, SidebarProvider, SidebarTrigger } from "@/shared/components/ui/sidebar"

import AppSidebar from "../components/AppSidebar"
import type { DashboardRouteHandle } from "../models"

/**
 * Shell for every dashboard page: collapsible sidebar on the left, a sticky header with the
 * sidebar toggle and the page title (from the matched route's `handle`), and the page below.
 */
export default function DashboardLayout() {
  const { t } = useTranslation()
  const handle = useMatches().at(-1)?.handle as DashboardRouteHandle | undefined

  return (
    <SidebarProvider>
      <AppSidebar />
      <SidebarInset>
        <header className="sticky top-0 z-10 flex h-14 shrink-0 items-center gap-3 border-b bg-background/95 px-4 backdrop-blur md:px-6">
          <SidebarTrigger
            className="-ml-1.5"
            aria-label={t("features.dashboard.header.toggle_sidebar")}
          />
          <Separator orientation="vertical" className="data-[orientation=vertical]:h-4" />
          {handle && (
            <h1 className="text-base font-semibold">
              {t(`features.dashboard.nav.${handle.titleKey}`)}
            </h1>
          )}
          <Badge variant="outline" className="ml-auto font-normal text-muted-foreground">
            {t("features.dashboard.demo_data")}
          </Badge>
        </header>
        <Outlet />
      </SidebarInset>
    </SidebarProvider>
  )
}
