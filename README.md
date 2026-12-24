# Otohime

The observatory at `/` links to `/work`, `/projects`, `/notes` and `/games`. Each exhibit has its own root layout. The primary pages share the header and search in `app/(site)`.

The public game progress archive at `/games` has one Better Auth owner. Progress, Atelier Scores and Public Verdicts are public. Notes and Next steps in The Witcher 3 and Tears of the Kingdom are owner-only and included in owner backups.

Use Node 22 and PostgreSQL. Run `npm ci`, configure `DATABASE_URL`, `BETTER_AUTH_URL` and `BETTER_AUTH_SECRET`, then run `npm run db:migrate` and `npm run dev:next`. The default development port is 4000. New signups have no editing permission. Only the existing owner role can write.

The build records its commit in `<meta name="build-sha">`. After a database check, `/api/health` answers `{ok: true, sha}`. Run lint, typecheck, npm test, and npm run build before deploying. Run `npm run test:e2e` against a built local server and disposable local database only, with `BASE_URL` and `DATABASE_URL` set. Use the same `http://localhost:PORT` for `BASE_URL` and `BETTER_AUTH_URL` so browser writes pass the origin check. CI migrates the preview branch and the production direct connection before deployment.

Register a typed Game module in lib/games/registry.ts. Each tracked entry needs a stable ID within that game. Built-in tracker types supply bounds and progress counts. Canvas imports retain individual Gwent copy IDs. The 180 distinct names include seven neutral special and weather cards. Merge keeps higher numeric progress and incoming nonempty text. Replace affects only the imported games or Witcher tracker.

Run `bash scripts/setup-owner-git.sh --check` before committing. Production verifies commit authorship.
