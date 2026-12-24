import { keepPreviousData, useQuery } from "@tanstack/react-query"
import { useState } from "react"
import { useTranslation } from "react-i18next"
import { Area, AreaChart, CartesianGrid, XAxis, YAxis } from "recharts"

import {
  Card,
  CardAction,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/shared/components/ui/card"
import {
  type ChartConfig,
  ChartContainer,
  ChartTooltip,
  ChartTooltipContent,
} from "@/shared/components/ui/chart"
import { Skeleton } from "@/shared/components/ui/skeleton"
import { ToggleGroup, ToggleGroupItem } from "@/shared/components/ui/toggle-group"
import { formatCurrency } from "@/shared/helpers/number"
import { useDateFormatter } from "@/shared/hooks/useDateFormatter"

import type { RevenueRange } from "../models"
import { dashboardQueries } from "../services/queries"
import SectionError from "./SectionError"

const RANGES: RevenueRange[] = ["7d", "30d", "90d"]

const isRevenueRange = (value: string): value is RevenueRange =>
  (RANGES as string[]).includes(value)

const CHART_HEIGHT = "h-[260px]"

/** Skip the line's entry animation for people who ask the OS for less motion. */
const prefersReducedMotion = () => window.matchMedia("(prefers-reduced-motion: reduce)").matches

/**
 * Daily revenue as a single-series area chart, headed by the total for the chosen range.
 * Hovering shows the exact day and amount; switching ranges keeps the old line until the
 * new data arrives instead of flashing a skeleton.
 */
export default function RevenueChart() {
  const { t, i18n } = useTranslation()
  const { formatDate } = useDateFormatter()
  const [range, setRange] = useState<RevenueRange>("30d")

  const { data, isPending, isError, refetch } = useQuery({
    ...dashboardQueries.revenue(range),
    placeholderData: keepPreviousData,
  })

  const chartConfig = {
    revenue: { label: t("features.dashboard.revenue.series"), color: "var(--chart-1)" },
  } satisfies ChartConfig

  const formatMoney = (value: number) => formatCurrency(value, i18n.language)
  const total = data?.reduce((sum, point) => sum + point.revenue, 0)

  return (
    <Card>
      <CardHeader>
        <CardTitle>{t("features.dashboard.revenue.title")}</CardTitle>
        <div className="flex flex-col gap-0.5">
          {total === undefined ? (
            <Skeleton className="h-8 w-36" />
          ) : (
            <p className="text-3xl font-semibold tracking-tight tabular-nums">
              {formatMoney(total)}
            </p>
          )}
          <CardDescription>{t(`features.dashboard.revenue.range_${range}`)}</CardDescription>
        </div>
        <CardAction>
          {/* Selecting the active item again would clear the value; ignore that so a range is always set. */}
          <ToggleGroup
            type="single"
            variant="outline"
            size="sm"
            value={range}
            onValueChange={(value) => {
              if (isRevenueRange(value)) setRange(value)
            }}
            aria-label={t("features.dashboard.revenue.range_label")}
          >
            {RANGES.map((option) => (
              <ToggleGroupItem
                key={option}
                value={option}
                aria-label={t(`features.dashboard.revenue.range_${option}`)}
                className="px-3 tabular-nums"
              >
                {t(`features.dashboard.revenue.range_short_${option}`)}
              </ToggleGroupItem>
            ))}
          </ToggleGroup>
        </CardAction>
      </CardHeader>
      <CardContent>
        {isPending && <Skeleton className={`${CHART_HEIGHT} w-full`} />}
        {isError && <SectionError onRetry={() => void refetch()} />}
        {data && (
          <ChartContainer config={chartConfig} className={`${CHART_HEIGHT} w-full`}>
            <AreaChart data={data} margin={{ left: 4, right: 12, top: 8 }}>
              <CartesianGrid vertical={false} />
              <XAxis
                dataKey="date"
                tickLine={false}
                axisLine={false}
                tickMargin={8}
                minTickGap={32}
                tickFormatter={(value: string) => formatDate(value, "d MMM")}
              />
              <YAxis
                tickLine={false}
                axisLine={false}
                tickMargin={8}
                width={64}
                tickFormatter={(value: number) => formatMoney(value)}
              />
              <ChartTooltip
                cursor={{ strokeDasharray: "4 4" }}
                content={
                  <ChartTooltipContent
                    indicator="dot"
                    labelFormatter={(value) =>
                      typeof value === "string" ? formatDate(value, "EEEE, d MMM yyyy") : value
                    }
                    formatter={(value, _name, item) => (
                      <div className="flex w-full items-center justify-between gap-4">
                        <span className="flex items-center gap-1.5 text-muted-foreground">
                          <span
                            className="h-3 w-1 rounded-full"
                            style={{ backgroundColor: item.color }}
                            aria-hidden
                          />
                          {chartConfig.revenue.label}
                        </span>
                        <span className="font-mono font-medium text-foreground tabular-nums">
                          {formatMoney(Number(value))}
                        </span>
                      </div>
                    )}
                  />
                }
              />
              <Area
                dataKey="revenue"
                type="monotone"
                stroke="var(--color-revenue)"
                strokeWidth={2}
                fill="var(--color-revenue)"
                fillOpacity={0.12}
                activeDot={{ r: 4 }}
                isAnimationActive={!prefersReducedMotion()}
              />
            </AreaChart>
          </ChartContainer>
        )}
      </CardContent>
    </Card>
  )
}
