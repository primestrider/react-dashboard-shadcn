import { useQuery } from "@tanstack/react-query"
import { useTranslation } from "react-i18next"

import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/shared/components/ui/card"
import { Progress } from "@/shared/components/ui/progress"
import { Skeleton } from "@/shared/components/ui/skeleton"

import { dashboardQueries } from "../services/queries"
import SectionError from "./SectionError"

/**
 * Best sellers as a ranked list. Each bar is scaled to the top product so the
 * differences between rows are easy to compare; the unit count is always written out.
 */
export default function TopProducts() {
  const { t } = useTranslation()
  const { data, isPending, isError, refetch } = useQuery(dashboardQueries.topProducts())

  const maxUnits = Math.max(1, ...(data ?? []).map((product) => product.unitsSold))

  return (
    <Card>
      <CardHeader>
        <CardTitle>{t("features.dashboard.top_products.title")}</CardTitle>
        <CardDescription>{t("features.dashboard.top_products.description")}</CardDescription>
      </CardHeader>
      <CardContent>
        {isPending && (
          <div className="space-y-5">
            {Array.from({ length: 5 }, (_, index) => (
              <div key={index} className="space-y-2">
                <Skeleton className="h-4 w-3/4" />
                <Skeleton className="h-2 w-full" />
              </div>
            ))}
          </div>
        )}
        {isError && <SectionError onRetry={() => void refetch()} />}
        {data && (
          <ol className="space-y-5">
            {data.map((product, index) => (
              <li key={product.name} className="space-y-2">
                <div className="flex items-baseline gap-3 text-sm">
                  <span aria-hidden className="w-3 shrink-0 text-muted-foreground tabular-nums">
                    {index + 1}
                  </span>
                  <span className="min-w-0 flex-1 truncate font-medium">{product.name}</span>
                  <span className="shrink-0 text-muted-foreground tabular-nums">
                    {t("features.dashboard.top_products.units", { count: product.unitsSold })}
                  </span>
                </div>
                <Progress
                  value={(product.unitsSold / maxUnits) * 100}
                  aria-label={product.name}
                  className="ml-6 h-1.5 w-auto bg-muted [&>[data-slot=progress-indicator]]:bg-chart-1"
                />
              </li>
            ))}
          </ol>
        )}
      </CardContent>
    </Card>
  )
}
