/**
 * Locale-aware number formatting built on `Intl.NumberFormat`.
 * Pass the active i18n language (e.g. `i18n.language`) as `locale`.
 */

/** Formats an amount as currency, without decimals (e.g. `$186,420`). */
export const formatCurrency = (value: number, locale: string, currency = "USD"): string =>
  new Intl.NumberFormat(locale, { style: "currency", currency, maximumFractionDigits: 0 }).format(
    value,
  )

/** Formats a plain count with grouping (e.g. `2,350`). */
export const formatNumber = (value: number, locale: string): string =>
  new Intl.NumberFormat(locale).format(value)

/** Formats a value that is already in percent units (e.g. `3.42` -> `3.42%`). */
export const formatPercent = (value: number, locale: string): string =>
  new Intl.NumberFormat(locale, { style: "percent", maximumFractionDigits: 2 }).format(value / 100)
