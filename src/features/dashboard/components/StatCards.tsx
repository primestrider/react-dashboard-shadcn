import { useQuery } from "@tanstack/react-query"
import type { ReactNode } from "react"
import { useTranslation } from "react-i18next"

import { Skeleton } from "@/shared/components/ui/skeleton"

import { dashboardQueries } from "../services/queries"
import SectionError from "./SectionError"
import StatCard from "./StatCard"

/**
 * One bordered surface split into cells by 1px hairlines: the gap shows the border color
 * behind the cells, so the dividers stay right at every column count.
 */
function StatStrip({ children, busy = false }: { children: ReactNode; busy?: boolean }) {
  const { t } = useTranslation()

  return (
    <section
      aria-label={t("features.dashboard.stats.title")}
      aria-busy={busy}
      className="grid grid-cols-2 gap-px overflow-hidden rounded-xl border bg-border shadow-xs xl:grid-cols-4"
    >
      {children}
    </section>
  )
}

/** KPI strip; shows same-size skeleton cells while loading so the layout does not jump. */
export default function StatCards() {
  const { data, isPending, isError, refetch } = useQuery(dashboardQueries.stats())

  if (isPending) {
    return (
      <StatStrip busy>
        {Array.from({ length: 4 }, (_, index) => (
          <div key={index} className="flex flex-col gap-2.5 bg-card p-4 sm:p-5">
            <Skeleton className="h-4 w-24" />
            <Skeleton className="h-8 w-32" />
            <Skeleton className="h-4 w-36" />
          </div>
        ))}
      </StatStrip>
    )
  }

  if (isError) {
    return (
      <div className="rounded-xl border bg-card">
        <SectionError onRetry={() => void refetch()} />
      </div>
    )
  }

  return (
    <StatStrip>
      {data.map((stat) => (
        <StatCard key={stat.key} stat={stat} />
      ))}
    </StatStrip>
  )
}
