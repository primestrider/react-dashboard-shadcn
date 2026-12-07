import { ArrowDownRight, ArrowUpRight } from "lucide-react"
import { useTranslation } from "react-i18next"

import { formatCurrency, formatNumber, formatPercent } from "@/shared/helpers/number"
import { cn } from "@/shared/lib/utils"

import type { DashboardStat } from "../models"

/**
 * One cell of the KPI strip: label, headline value, and the change against the previous period.
 * The change is shown with a sign, an arrow and a color, and read out in words to screen readers.
 */
export default function StatCard({ stat }: { stat: DashboardStat }) {
  const { t, i18n } = useTranslation()
  const locale = i18n.language

  const formatters = { currency: formatCurrency, number: formatNumber, percent: formatPercent }
  const value = formatters[stat.format](stat.value, locale)

  const isIncrease = stat.changePercent >= 0
  const TrendIcon = isIncrease ? ArrowUpRight : ArrowDownRight
  const change = formatPercent(Math.abs(stat.changePercent), locale)

  return (
    <div className="flex flex-col gap-1 bg-card p-4 sm:p-5">
      <p className="text-sm text-muted-foreground">{t(`features.dashboard.stats.${stat.key}`)}</p>
      <p className="text-2xl font-semibold tracking-tight tabular-nums sm:text-3xl">{value}</p>
      <p className="mt-1 flex flex-wrap items-center gap-x-1.5 text-sm">
        <span
          aria-hidden
          className={cn(
            "inline-flex items-center gap-0.5 font-medium tabular-nums",
            isIncrease ? "text-success" : "text-destructive",
          )}
        >
          <TrendIcon className="size-4" />
          {isIncrease ? "+" : "−"}
          {change}
        </span>
        <span className="sr-only">
          {t(
            isIncrease ? "features.dashboard.stats.increase" : "features.dashboard.stats.decrease",
            { value: change },
          )}
        </span>
        <span className="text-muted-foreground">
          {t("features.dashboard.stats.vs_last_period")}
        </span>
      </p>
    </div>
  )
}
