import type { ReactNode } from "react"

/**
 * Full-page layout for status screens (404, unexpected error). Matches the landing page:
 * left-aligned in the same 5xl column, vertically centered, token colors only.
 */
export default function StatusPage({
  title,
  message,
  actions,
  role,
}: {
  title: string
  message: ReactNode
  /** Buttons or links; the first one should be the main way out. */
  actions: ReactNode
  /** Pass "alert" for errors so screen readers announce them. */
  role?: "alert"
}) {
  return (
    <main className="mx-auto flex min-h-screen w-full max-w-5xl items-center px-6 py-16">
      <div role={role} className="flex max-w-xl flex-col items-start gap-5">
        <h1 className="text-4xl font-semibold tracking-tight text-balance sm:text-5xl">{title}</h1>
        <div className="text-lg text-pretty text-muted-foreground">{message}</div>
        <div className="flex flex-wrap gap-3 pt-1">{actions}</div>
      </div>
    </main>
  )
}
