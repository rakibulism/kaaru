#!/bin/zsh
# Resolve the current merge: keep both sides in CHANGELOG, regenerate generated files.
set -e
cd ~/Downloads/dev/kaaru
left=$(git diff --name-only --diff-filter=U)
for f in ${(f)left}; do
  case "$f" in
    CHANGELOG.md) sed -i '' '/^<<<<<<< /d; /^=======$/d; /^>>>>>>> /d' CHANGELOG.md ;;
    lib/announce.generated.json|lib/registry.generated.ts|public/registry.json|public/llms.txt|public/r/*) git checkout --theirs -- "$f" ;;
    *) echo "UNHANDLED $f"; exit 1 ;;
  esac
done
pnpm -s registry >/dev/null
node scripts/build-announce.mjs >/dev/null
git add -A
if grep -rl '^<<<<<<< \|^>>>>>>> ' CHANGELOG.md lib public/registry.json public/llms.txt >/dev/null 2>&1; then echo "MARKERS LEFT"; exit 1; fi
git commit -q --no-edit
echo "resolved: $left"
