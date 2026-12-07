import { ArrowLeft } from "lucide-react"
import { useTranslation } from "react-i18next"
import { Link, useLocation } from "react-router"

import StatusPage from "../components/StatusPage"
import { Button } from "../components/ui/button"
import { UtilsPagePath } from "../models"

/** 404 page for any path no route matches; names the path that was asked for. */
export default function PageNotFound() {
  const { t } = useTranslation()
  const { pathname } = useLocation()

  return (
    <StatusPage
      title={t("utils.not_found.title")}
      message={
        <p>
          {t("utils.not_found.message_prefix")}{" "}
          <code className="rounded bg-muted px-1.5 py-0.5 font-mono text-base break-all text-foreground">
            {pathname}
          </code>
          . {t("utils.not_found.message_suffix")}
        </p>
      }
      actions={
        <Button asChild size="lg">
          <Link to={UtilsPagePath.LANDING_PAGE}>
            <ArrowLeft />
            {t("utils.common.back_home")}
          </Link>
        </Button>
      }
    />
  )
}
