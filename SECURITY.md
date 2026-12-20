# Security policy

Kaaru is the catalog at https://kaaru.rakibulism.space, its accounts and API, the MCP server at `/mcp`, and the `kaaru` CLI on npm. If you find a way to break any of them, please tell us privately first.

## Report a vulnerability

- **Best:** [open a private report](https://github.com/rakibulism/kaaru/security/advisories/new) on GitHub. Only the maintainers see it.
- **Or email** kaaru@rakibulism.space with "Security" in the subject.

Please don't open a public issue, discussion or pull request for a vulnerability until it's fixed.

A useful report says what's affected, how to reproduce it step by step, and what someone could do with it. A proof of concept helps; a fix is welcome but not needed.

## What happens next

- We reply within 3 days to say we've got it.
- We confirm the problem and tell you how bad we think it is within 7 days.
- We aim to fix serious problems within 30 days and tell you when the fix is live.
- We credit you in the advisory, unless you'd rather we didn't.

## In scope

- The live site and its sign-in, accounts, profiles, follows and saved parts.
- The API routes under `/api` and the MCP server at `/mcp`.
- The latest release of the `kaaru` CLI and `kaaru mcp`.
- Code a `kaaru add` command writes into a project.
- This repository's GitHub Actions.

## Out of scope

- Denial of service, load or spam testing.
- Social engineering, and anything physical.
- Problems in third-party services we use (GitHub, Vercel, Turso, sign-in providers). Report those to them.
- Missing headers or best practices with no way to exploit them.

## Testing safely

Use your own accounts. Don't read, change or delete other people's data, and stop as soon as you've shown the problem. Testing in good faith under this policy is welcome, and we won't take action against you for it.
