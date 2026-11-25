import { cpSync, existsSync, readdirSync } from "node:fs"
import { dirname, join, resolve } from "node:path"
import { fileURLToPath } from "node:url"

// Skills ship in the package's skills/ folder, one folder per skill.
const skillsDir = join(dirname(fileURLToPath(import.meta.url)), "..", "skills")

export function listSkills(): string[] {
  if (!existsSync(skillsDir)) return []
  return readdirSync(skillsDir, { withFileTypes: true })
    .filter((d) => d.isDirectory())
    .map((d) => d.name)
}

export function addSkill(name: string, projectDir = process.cwd()): string {
  const from = join(skillsDir, name)
  if (!existsSync(join(from, "SKILL.md"))) {
    throw new Error(`No skill named "${name}". Available: ${listSkills().join(", ") || "none yet"}`)
  }
  const to = resolve(projectDir, ".claude", "skills", name)
  cpSync(from, to, { recursive: true })
  return to
}
