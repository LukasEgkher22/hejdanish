// Runs Vitest from the project folder with an upper-case drive letter.
// On Windows, starting from "c:\Users\…" (Git Bash, some VS Code terminals) makes Vitest load
// itself twice, and every test file then fails with "Vitest failed to find the current suite".
import { execFileSync } from 'node:child_process'
import { join } from 'node:path'
import { fileURLToPath } from 'node:url'

const root = fileURLToPath(new URL('..', import.meta.url)).replace(/^[a-z]:/, (drive) => drive.toUpperCase())
process.chdir(root)

// Built from `root`, so Vitest itself is also loaded from the upper-case path.
const vitest = join(root, 'node_modules', 'vitest', 'vitest.mjs')
try {
  execFileSync(process.execPath, [vitest, 'run', ...process.argv.slice(2)], { stdio: 'inherit' })
} catch (error) {
  process.exit(error.status ?? 1)
}
