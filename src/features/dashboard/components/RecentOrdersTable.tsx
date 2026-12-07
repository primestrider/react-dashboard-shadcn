import { useQuery } from "@tanstack/react-query"
import { CircleCheck, Clock, type LucideIcon, RotateCcw } from "lucide-react"
import { useTranslation } from "react-i18next"

import { Badge } from "@/shared/components/ui/badge"
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/shared/components/ui/card"
import { Skeleton } from "@/shared/components/ui/skeleton"
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/shared/components/ui/table"
import { formatCurrency } from "@/shared/helpers/number"
import { useDateFormatter } from "@/shared/hooks/useDateFormatter"

import type { OrderStatus } from "../models"
import { dashboardQueries } from "../services/queries"
import SectionError from "./SectionError"

/** Icon and icon color per order status; the translated label carries the meaning, not the color. */
const STATUS_STYLE: Record<OrderStatus, { icon: LucideIcon; className: string }> = {
  paid: { icon: CircleCheck, className: "text-success" },
  pending: { icon: Clock, className: "text-muted-foreground" },
  refunded: { icon: RotateCcw, className: "text-destructive" },
}

/**
 * The latest orders as a table. Narrow screens drop the date column and move the invoice
 * number under the customer name, so the amount column stays visible without scrolling.
 */
export default function RecentOrdersTable() {
  const { t, i18n } = useTranslation()
  const { formatDateTime } = useDateFormatter()
  const { data, isPending, isError, refetch } = useQuery(dashboardQueries.recentOrders())

  return (
    <Card>
      <CardHeader>
        <CardTitle>{t("features.dashboard.orders.title")}</CardTitle>
        <CardDescription>{t("features.dashboard.orders.description")}</CardDescription>
      </CardHeader>
      <CardContent>
        {isPending && (
          <div className="space-y-3">
            {Array.from({ length: 5 }, (_, index) => (
              <Skeleton key={index} className="h-10 w-full" />
            ))}
          </div>
        )}
        {isError && <SectionError onRetry={() => void refetch()} />}
        {data && (
          <Table>
            <TableHeader>
              <TableRow>
                <TableHead className="hidden sm:table-cell">
                  {t("features.dashboard.orders.columns.invoice")}
                </TableHead>
                <TableHead>{t("features.dashboard.orders.columns.customer")}</TableHead>
                <TableHead className="hidden md:table-cell">
                  {t("features.dashboard.orders.columns.date")}
                </TableHead>
                <TableHead>{t("features.dashboard.orders.columns.status")}</TableHead>
                <TableHead className="text-right">
                  {t("features.dashboard.orders.columns.amount")}
                </TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {data.map((order) => {
                const status = STATUS_STYLE[order.status]
                return (
                  <TableRow key={order.id}>
                    <TableCell className="hidden font-medium sm:table-cell">{order.id}</TableCell>
                    <TableCell>
                      <div className="font-medium">{order.customer}</div>
                      <div className="text-xs text-muted-foreground">
                        <span className="sm:hidden">{order.id}</span>
                        <span className="hidden sm:inline">{order.email}</span>
                      </div>
                    </TableCell>
                    <TableCell className="hidden text-muted-foreground md:table-cell">
                      {formatDateTime(order.createdAt)}
                    </TableCell>
                    <TableCell>
                      <Badge variant="outline" className="gap-1.5 font-normal">
                        <status.icon aria-hidden className={status.className} />
                        {t(`features.dashboard.orders.status.${order.status}`)}
                      </Badge>
                    </TableCell>
                    <TableCell className="text-right tabular-nums">
                      {formatCurrency(order.amount, i18n.language)}
                    </TableCell>
                  </TableRow>
                )
              })}
            </TableBody>
          </Table>
        )}
      </CardContent>
    </Card>
  )
}
