import { RotateCw } from "lucide-react"
import { useTranslation } from "react-i18next"

import { Button } from "@/shared/components/ui/button"

/** Inline error for one dashboard section, with a retry button so the rest of the page stays usable. */
export default function SectionError({ onRetry }: { onRetry: () => void }) {
  const { t } = useTranslation()

  return (
    <div
      role="alert"
      className="flex flex-col items-center justify-center gap-3 py-8 text-center text-sm text-muted-foreground"
    >
      <p>{t("features.dashboard.error.title")}</p>
      <Button variant="outline" size="sm" onClick={onRetry}>
        <RotateCw />
        {t("features.dashboard.error.retry")}
      </Button>
    </div>
  )
}
