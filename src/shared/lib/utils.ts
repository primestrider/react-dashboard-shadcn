import { type ClassValue, clsx } from "clsx"
import { twMerge } from "tailwind-merge"

/**
 * Joins class names and resolves Tailwind conflicts so the last utility wins
 * (e.g. `cn("p-2", isLarge && "p-4")` gives `"p-4"` when `isLarge` is true).
 * Used by every shadcn/ui component in `@/shared/components/ui`.
 */
export function cn(...inputs: ClassValue[]): string {
  return twMerge(clsx(inputs))
}
