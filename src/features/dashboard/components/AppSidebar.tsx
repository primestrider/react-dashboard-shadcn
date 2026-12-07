import { Home, LayoutDashboard, type LucideIcon } from "lucide-react"
import { useTranslation } from "react-i18next"
import { NavLink, useLocation } from "react-router"

import {
  Sidebar,
  SidebarContent,
  SidebarFooter,
  SidebarGroup,
  SidebarGroupLabel,
  SidebarHeader,
  SidebarMenu,
  SidebarMenuButton,
  SidebarMenuItem,
  SidebarRail,
} from "@/shared/components/ui/sidebar"
import { UtilsPagePath } from "@/shared/models"

import { DashboardPagePath } from "../models"
import NavUser from "./NavUser"

type NavItem = {
  labelKey: "overview" | "home"
  to: string
  icon: LucideIcon
}

const mainItems: NavItem[] = [
  { labelKey: "overview", to: DashboardPagePath.DASHBOARD, icon: LayoutDashboard },
]

const otherItems: NavItem[] = [{ labelKey: "home", to: UtilsPagePath.LANDING_PAGE, icon: Home }]

/**
 * Renders one group of links in the sidebar. The active route is highlighted, and when the
 * sidebar is collapsed to icons the label is shown as a tooltip instead.
 */
function NavGroup({ label, items }: { label: string; items: NavItem[] }) {
  const { t } = useTranslation()
  const { pathname } = useLocation()

  return (
    <SidebarGroup>
      <SidebarGroupLabel>{label}</SidebarGroupLabel>
      <SidebarMenu>
        {items.map((item) => {
          const title = t(`features.dashboard.nav.${item.labelKey}`)
          return (
            <SidebarMenuItem key={item.to}>
              <SidebarMenuButton asChild isActive={pathname === item.to} tooltip={title}>
                <NavLink to={item.to} end>
                  <item.icon />
                  <span>{title}</span>
                </NavLink>
              </SidebarMenuButton>
            </SidebarMenuItem>
          )
        })}
      </SidebarMenu>
    </SidebarGroup>
  )
}

/** Left navigation for the dashboard: workspace name, page links, and the signed-in user. */
export default function AppSidebar() {
  const { t } = useTranslation()

  return (
    <Sidebar collapsible="icon">
      <SidebarHeader>
        <SidebarMenu>
          <SidebarMenuItem>
            <SidebarMenuButton asChild size="lg" className="hover:bg-transparent">
              <div>
                <div
                  aria-hidden
                  className="flex aspect-square size-8 items-center justify-center rounded-lg bg-sidebar-primary text-xs font-semibold text-sidebar-primary-foreground"
                >
                  RB
                </div>
                <div className="grid flex-1 text-left text-sm leading-tight">
                  <span className="truncate font-semibold">
                    {t("features.dashboard.nav.app_name")}
                  </span>
                  <span className="truncate text-xs text-muted-foreground">
                    {t("features.dashboard.nav.app_plan")}
                  </span>
                </div>
              </div>
            </SidebarMenuButton>
          </SidebarMenuItem>
        </SidebarMenu>
      </SidebarHeader>
      <SidebarContent>
        <NavGroup label={t("features.dashboard.nav.group_main")} items={mainItems} />
        <NavGroup label={t("features.dashboard.nav.group_other")} items={otherItems} />
      </SidebarContent>
      <SidebarFooter>
        <NavUser />
      </SidebarFooter>
      <SidebarRail />
    </Sidebar>
  )
}
