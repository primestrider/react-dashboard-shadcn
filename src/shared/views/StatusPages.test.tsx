import { render, screen } from "@testing-library/react"
import { RouterProvider, createMemoryRouter, data } from "react-router"
import { beforeAll, describe, expect, it, vi } from "vitest"

import { i18n } from "@/plugins/language"

import PageNotFound from "./PageNotFound"
import RootErrorBoundary from "./RootErrorBoundary"

/** Renders a memory router whose only route throws `thrown`, caught by RootErrorBoundary. */
function renderThrowing(thrown: unknown) {
  const router = createMemoryRouter([
    {
      path: "/",
      ErrorBoundary: RootErrorBoundary,
      loader: () => {
        throw thrown
      },
      Component: () => null,
    },
  ])
  render(<RouterProvider router={router} />)
}

describe("status pages", () => {
  beforeAll(async () => {
    await i18n.changeLanguage("en")
  })

  it("404 names the missing path and links home", () => {
    const router = createMemoryRouter([{ path: "*", Component: PageNotFound }], {
      initialEntries: ["/no/such/page"],
    })
    render(<RouterProvider router={router} />)

    expect(screen.getByRole("heading", { level: 1, name: "Page not found" })).toBeInTheDocument()
    expect(screen.getByText("/no/such/page")).toBeInTheDocument()
    expect(screen.getByRole("link", { name: "Back to home" })).toHaveAttribute("href", "/")
  })

  it("shows the status of a thrown route response", async () => {
    vi.spyOn(console, "error").mockImplementation(() => {})
    renderThrowing(data("Order 42 does not exist", { status: 404, statusText: "Not Found" }))

    expect(await screen.findByRole("alert")).toHaveTextContent("Order 42 does not exist")
    expect(screen.getByRole("heading", { level: 1, name: "404 Not Found" })).toBeInTheDocument()
    expect(screen.getByRole("button", { name: "Reload" })).toBeInTheDocument()
  })

  it("falls back to the generic title for unexpected errors", async () => {
    vi.spyOn(console, "error").mockImplementation(() => {})
    renderThrowing(new Error("boom"))

    expect(
      await screen.findByRole("heading", { level: 1, name: "Something went wrong" }),
    ).toBeInTheDocument()
  })
})
