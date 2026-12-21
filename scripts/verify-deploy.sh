#!/usr/bin/env bash
# Public, read-only smoke checks for a built archive.
set -euo pipefail
base="${1:-${BASE_URL:?}}"
expected="${2:-${EXPECT_SHA:?}}"
get() { curl --retry 3 --retry-all-errors -fsS --max-time 30 "$base$1"; }
get /api/health | node -e 'const h=JSON.parse(require("fs").readFileSync(0)); if(!h.ok || h.sha!==process.argv[1]) process.exit(1)' "$expected"
get /api/games/progress | node -e 'const p=JSON.parse(require("fs").readFileSync(0));for(const game of ["botw","oot","witcher-3"])if(!p[game])process.exit(1)'
for path in / /games/botw /games/oot /games/witcher-3; do
  get "$path" | grep -F 'Public Read-Only' >/dev/null
done
