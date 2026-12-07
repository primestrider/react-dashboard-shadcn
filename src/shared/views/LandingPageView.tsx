import { ArrowRight, Check, Copy } from "lucide-react"
import { useState } from "react"
import { useTranslation } from "react-i18next"
import { Link } from "react-router"

import { Button } from "@/shared/components/ui/button"

type Step = { key: "install" | "dev" | "feature"; command: string }

const steps: Step[] = [
  { key: "install", command: "npm install" },
  { key: "dev", command: "npm run dev" },
  { key: "feature", command: "npm run create-feature my-feature" },
]

// shared/ must not import from features/, so the link uses a plain path.
const DASHBOARD_PATH = "/dashboard"

/**
 * Copies one command to the clipboard. The icon turns into a check for two seconds,
 * and a live region announces the copy.
 */
function CopyButton({ command }: { command: string }) {
  const { t } = useTranslation()
  const [copied, setCopied] = useState(false)

  const copy = async () => {
    try {
      await navigator.clipboard.writeText(command)
      setCopied(true)
      setTimeout(() => setCopied(false), 2000)
    } catch {
      // Clipboard access can be denied (permissions, insecure context); the command stays selectable.
    }
  }

  return (
    <>
      <Button
        variant="ghost"
        size="icon"
        className="size-7 shrink-0 text-muted-foreground"
        onClick={() => void copy()}
        aria-label={copied ? t("utils.landing.copied") : t("utils.landing.copy", { command })}
      >
        {copied ? <Check /> : <Copy />}
      </Button>
      <span role="status" className="sr-only">
        {copied ? t("utils.landing.copied") : ""}
      </span>
    </>
  )
}

/** The three commands that take a fresh clone to a new feature, each with a copy button. */
function GetStarted() {
  const { t } = useTranslation()

  return (
    <section
      aria-labelledby="get-started-title"
      className="rounded-xl border bg-card text-card-foreground shadow-xs"
    >
      <h2 id="get-started-title" className="border-b px-5 py-3 text-sm font-medium">
        {t("utils.landing.get_started")}
      </h2>
      <ol className="divide-y">
        {steps.map((step) => (
          <li key={step.key} className="flex items-center gap-3 px-5 py-3">
            <div className="min-w-0 flex-1">
              <p className="text-sm text-muted-foreground">
                {t(`utils.landing.steps.${step.key}`)}
              </p>
              <code className="block truncate font-mono text-sm">{step.command}</code>
            </div>
            <CopyButton command={step.command} />
          </li>
        ))}
      </ol>
    </section>
  )
}

/** Landing page at `/`: what the boilerplate is, a link to the dashboard, and how to start. */
export default function LandingPageView() {
  const { t } = useTranslation()

  return (
    <div className="flex min-h-screen flex-col">
      <main className="mx-auto flex w-full max-w-5xl flex-1 items-center px-6">
        <section className="grid w-full grid-cols-1 items-center gap-12 py-16 md:py-24 lg:grid-cols-[1.15fr_1fr]">
          <div className="flex flex-col items-start gap-6">
            <h1 className="text-5xl font-semibold tracking-tight text-balance sm:text-6xl">
              {t("utils.landing.title")}
            </h1>
            <p className="max-w-md text-lg text-pretty text-muted-foreground">
              {t("utils.landing.description")}
            </p>
            <Button asChild size="lg">
              <Link to={DASHBOARD_PATH}>
                {t("utils.landing.primary_cta")}
                <ArrowRight />
              </Link>
            </Button>
          </div>
          <GetStarted />
        </section>
      </main>

      <footer className="border-t">
        <div className="mx-auto flex w-full max-w-5xl flex-col gap-1 px-6 py-6 text-sm text-muted-foreground sm:flex-row sm:justify-between">
          <span>
            © {new Date().getFullYear()} {t("utils.landing.title")}
          </span>
          <span>{t("utils.landing.stack")}</span>
        </div>
      </footer>
    </div>
  )
}
