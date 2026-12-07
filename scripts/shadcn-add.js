/**
 * Adds shadcn/ui components, then repairs their `cn` import.
 *
 * Usage: npm run ui:add -- dialog sheet
 *
 * The shadcn registry for the "new-york" style currently ships components that import
 * `cn` from a package literally named "cn" (and the CLI installs that unrelated npm package).
 * This wrapper runs the CLI, points those imports at the project's helper
 * (`@/shared/lib/utils`, see components.json) and removes the stray package again.
 */
import { execSync } from "child_process"
import fs from "fs"
import path from "path"

const components = process.argv.slice(2)

if (components.length === 0) {
  console.error("❌ Name at least one component. Example: npm run ui:add -- dialog")
  process.exit(1)
}

// The names go into a shell command, so accept only registry item names (e.g. "toggle-group").
const invalid = components.filter((name) => !/^[a-z0-9-]+$/.test(name))
if (invalid.length > 0) {
  console.error(`❌ Invalid component name(s): ${invalid.join(", ")}`)
  process.exit(1)
}

const UI_DIR = path.resolve("src/shared/components/ui")
const BROKEN_IMPORT = 'import { cn } from "cn"'
const FIXED_IMPORT = 'import { cn } from "@/shared/lib/utils"'
execSync(`npx shadcn@latest add --yes ${components.join(" ")}`, { stdio: "inherit" })

let repaired = 0
for (const file of fs.readdirSync(UI_DIR)) {
  const filePath = path.join(UI_DIR, file)
  const source = fs.readFileSync(filePath, "utf8")
  if (!source.includes(BROKEN_IMPORT)) continue
  fs.writeFileSync(filePath, source.replaceAll(BROKEN_IMPORT, FIXED_IMPORT))
  repaired++
}

const pkg = JSON.parse(fs.readFileSync("package.json", "utf8"))
if (pkg.dependencies?.cn || pkg.devDependencies?.cn) {
  execSync("npm uninstall cn", { stdio: "inherit" })
}

execSync("npx prettier --write src/shared/components/ui", { stdio: "ignore" })
console.log(`✅ Added ${components.join(", ")}; repaired the cn import in ${repaired} file(s).`)
