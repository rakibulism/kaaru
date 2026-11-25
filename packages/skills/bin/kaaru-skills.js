#!/usr/bin/env node
import { addSkill, listSkills } from "../dist/index.js"

const [command, ...names] = process.argv.slice(2)

if (command === "add" && names.length) {
  for (const name of names) console.log(`Added ${name} → ${addSkill(name)}`)
} else if (command === "list") {
  const skills = listSkills()
  console.log(skills.length ? skills.join("\n") : "No skills yet.")
} else {
  console.log("Usage:\n  npx @kaaru/skills list\n  npx @kaaru/skills add <name> [<name>...]")
  process.exit(command ? 1 : 0)
}
