<!-- BEGIN:nextjs-agent-rules -->

## This is NOT the Next.js you know

This version has breaking changes — APIs, conventions, and file structure may all differ from your training data. Read the relevant guide in `node_modules/next/dist/docs/` (resolved from this file's directory; in monorepos the `next` package may not be visible from the repo root) before writing any code. Heed deprecation notices.

This block is written and re-added by `next dev` — verify at `node_modules/next/dist/server/lib/generate-agent-files.js`. Removing it from a diff only re-creates the uncommitted change; committing it with your work keeps the tree clean.

<!-- END:nextjs-agent-rules -->

## How work moves in this repo

Follow this for every change the maintainer asks for in a session, however small. The record lives here, in the repo and on GitHub, not in any one machine's agent memory.

1. **Issue first.** Open a GitHub issue in rakibulism/kaaru for the request before touching code: what is wrong or wanted, and what done looks like. One issue per separate request.
2. **Branch from `dev`.** Name it after the work (`feat/…`, `fix/…`, `docs/…`). Never commit straight to `main` or `dev`. Mention the issue number in commit messages.
3. **Fix and check.** Run `npx tsc --noEmit`, `pnpm build` and the house-rules scan, and check UI changes in the browser at widths from 375 to 1440. Add a CHANGELOG line for anything a visitor would notice.
4. **Pull request into `dev`, then merge.** Write `Refs #<issue>` in the body, since issues close only when the change reaches `main`. Vercel builds only `main`, so pull requests get no preview deploy: your local `pnpm build` is the build check. Merge once it and GitHub's checks (CodeQL) pass; the branch rules still need admin rights to merge. Delete the merged branch locally and on GitHub.
5. **Report back and stop.** Link the issue and the pull request, and say what was checked and what was not. Do not go on to `main`.
6. **Release to `main` only when the maintainer says so.** Then open a pull request from `dev` into `main` with `Closes #<issue>` for each issue it ships, and merge it: production deploys from `main`. Afterwards, fast-forward `dev` to `main` so both point at the same commit.

Pull requests from outside contributors are different: `.github/workflows/route-prs.yml` checks every 15 minutes and moves them to a `pr/<number>` branch to be reviewed there, never merged into `dev` or `main` directly.

<!-- BEGIN:nextjs-agent-upgrade -->

## Next.js upgrade reminders

Upgrade reminders emitted by this project's installed Next.js CLI during `next dev` or `next build` are part of the `experimental.agentUpgrade` workflow. Follow these reminders' instructions while respecting user instructions declining upgrades.

<!-- END:nextjs-agent-upgrade -->
