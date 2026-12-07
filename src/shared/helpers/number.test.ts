import { describe, expect, it } from "vitest"

import { formatCurrency, formatNumber, formatPercent } from "./number"

describe("number helpers", () => {
  it("formats currency without decimals in the given locale", () => {
    expect(formatCurrency(186_420, "en")).toBe("$186,420")
    // The space after "US$" differs between ICU versions, so only the parts that matter are checked.
    expect(formatCurrency(186_420, "id")).toMatch(/^US\$\s?186\.420$/)
  })

  it("groups thousands by locale", () => {
    expect(formatNumber(2_350, "en")).toBe("2,350")
    expect(formatNumber(2_350, "id")).toBe("2.350")
  })

  it("treats the input as percent units", () => {
    expect(formatPercent(3.42, "en")).toBe("3.42%")
    expect(formatPercent(-2.3, "en")).toBe("-2.3%")
  })
})
