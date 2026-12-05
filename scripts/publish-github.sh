#!/usr/bin/env bash
# Publishes the CLI to GitHub Packages as @rakibulism/kaaru.
# npm itself gets the unscoped `kaaru` from cli/ (cd cli && npm publish).
# GitHub's npm registry only takes packages scoped to the owner, so this copies
# cli/ to a temp folder, renames it, links it to the repo, and publishes there.
# Auth comes from your GitHub CLI login (needs the write:packages scope).
set -euo pipefail

root="$(cd "$(dirname "$0")/.." && pwd)"
work="$(mktemp -d)"
trap 'rm -rf "$work"' EXIT

cp -R "$root/cli/." "$work/"
node -e '
  const fs = require("fs")
  const p = JSON.parse(fs.readFileSync(process.argv[1], "utf8"))
  p.name = "@rakibulism/kaaru"
  p.repository = { type: "git", url: "git+https://github.com/rakibulism/kaaru.git", directory: "cli" }
  p.publishConfig = { registry: "https://npm.pkg.github.com" }
  fs.writeFileSync(process.argv[1], JSON.stringify(p, null, 2) + "\n")
' "$work/package.json"
printf '@rakibulism:registry=https://npm.pkg.github.com\n//npm.pkg.github.com/:_authToken=${NODE_AUTH_TOKEN}\n' > "$work/.npmrc"

cd "$work"
NODE_AUTH_TOKEN="$(gh auth token)" npm publish "$@"
