import { RotateCw } from "lucide-react"
import { useTranslation } from "react-i18next"
import { Link, isRouteErrorResponse, useRouteError } from "react-router"

import StatusPage from "../components/StatusPage"
import { Button } from "../components/ui/button"
import { UtilsPagePath } from "../models"

/**
 * Root route error boundary.
 *
 * Catches anything thrown while loading or rendering a route: component errors,
 * failed lazy chunks (e.g. after a new deploy), and `throw data(...)` responses.
 * Add an `ErrorBoundary` to a nested route to contain errors to that area instead.
 *
 * @see https://reactrouter.com/how-to/error-boundary
 */
export default function RootErrorBoundary() {
  const error = useRouteError()
  const { t } = useTranslation()

  let title = t("utils.error_boundary.title")
  let message = t("utils.error_boundary.message")

  if (isRouteErrorResponse(error)) {
    title = `${error.status} ${error.statusText}`.trim()
    message = typeof error.data === "string" ? error.data : message
  } else if (import.meta.env.DEV && error instanceof Error) {
    message = error.message
  }

  if (import.meta.env.DEV) console.error(error)

  return (
    <StatusPage
      role="alert"
      title={title}
      message={<p>{message}</p>}
      actions={
        <>
          <Button size="lg" onClick={() => window.location.reload()}>
            <RotateCw />
            {t("utils.common.reload")}
          </Button>
          <Button asChild size="lg" variant="outline">
            <Link to={UtilsPagePath.LANDING_PAGE} reloadDocument>
              {t("utils.common.back_home")}
            </Link>
          </Button>
        </>
      }
    />
  )
}
