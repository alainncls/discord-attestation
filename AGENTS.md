# Agent notes

- Never use production wallet keys, Discord secrets or tokens in tests, fixtures, logs or committed files. Use test values.
- Signing and Discord token exchange stay server-side in packages/functions. Never move them or any secret to the frontend.
- Dependencies: add none unless the task needs one. Prefer the standard library or an installed package.
- Never bump a version, override or catalog entry only to silence an audit. Check that it is still needed and release-aged.
- GitHub Actions stay pinned to a full commit SHA with a version comment.
- README states the pnpm version. Keep it equal to `packageManager` in package.json.
- OAuth preview check: `pnpm verify:oauth-preview` needs an isolated Netlify Deploy Preview and real
  credentials. Never run it without them.
- Run `pnpm lint`, `pnpm typecheck` and `pnpm test` before you finish. Do not commit unless asked.
