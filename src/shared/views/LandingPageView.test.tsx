import { render, screen } from "@testing-library/react"
import userEvent from "@testing-library/user-event"
import { MemoryRouter } from "react-router"
import { beforeAll, describe, expect, it, vi } from "vitest"

import { i18n } from "@/plugins/language"

import LandingPageView from "./LandingPageView"

/** Renders the landing page inside a router so its links resolve. */
function renderLanding() {
  render(
    <MemoryRouter>
      <LandingPageView />
    </MemoryRouter>,
  )
}

describe("LandingPageView", () => {
  beforeAll(async () => {
    await i18n.changeLanguage("en")
  })

  it("links to the dashboard", () => {
    renderLanding()

    expect(screen.getByRole("link", { name: "Open dashboard" })).toHaveAttribute(
      "href",
      "/dashboard",
    )
  })

  it("copies a setup command and confirms it", async () => {
    const user = userEvent.setup()
    const writeText = vi.spyOn(navigator.clipboard, "writeText").mockResolvedValue()
    renderLanding()

    await user.click(screen.getByRole("button", { name: "Copy npm run create-feature my-feature" }))

    expect(writeText).toHaveBeenCalledWith("npm run create-feature my-feature")
    expect(await screen.findByRole("button", { name: "Copied" })).toBeInTheDocument()
  })
})
