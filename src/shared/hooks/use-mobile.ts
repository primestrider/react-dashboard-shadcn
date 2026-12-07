import { useSyncExternalStore } from "react"

const MOBILE_BREAKPOINT = 768
const MOBILE_QUERY = `(max-width: ${MOBILE_BREAKPOINT - 1}px)`

/** Subscribes to viewport changes across the mobile breakpoint. */
const subscribe = (onChange: () => void): (() => void) => {
  const mql = window.matchMedia(MOBILE_QUERY)
  mql.addEventListener("change", onChange)
  return () => mql.removeEventListener("change", onChange)
}

const getSnapshot = (): boolean => window.matchMedia(MOBILE_QUERY).matches

/**
 * Whether the viewport is narrower than the mobile breakpoint (768px).
 * Used by the sidebar to switch to its off-canvas sheet on small screens.
 */
export function useIsMobile(): boolean {
  return useSyncExternalStore(subscribe, getSnapshot, () => false)
}
