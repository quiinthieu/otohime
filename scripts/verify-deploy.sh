#!/usr/bin/env bash
# Public, read-only smoke checks for the site and game archive.
set -euo pipefail
base="${1:-${BASE_URL:?}}"
expected="${2:-${EXPECT_SHA:?}}"
get() {
  echo "Checking $1" >&2
  if [[ "${VERCEL_SMOKE:-}" == 1 ]]; then
    npx --yes --package=vercel@64.7.0 --package=@types/estree@1.0.9 -- vercel curl "$base$1" --yes -- --fail --silent --show-error --location
  else
    curl --retry 3 --retry-all-errors -fsSL --max-time 30 "$base$1"
  fi
}
get /api/health | node -e 'const h=JSON.parse(require("fs").readFileSync(0)); if(!h.ok || h.sha!==process.argv[1]) process.exit(1)' "$expected"
get /api/games/progress | node -e 'const p=JSON.parse(require("fs").readFileSync(0));for(const game of ["botw","oot","witcher-3","totk"])if(!p[game]||["Notes","Next steps"].some(k=>k in p[game]))process.exit(1)'
for path in / /work /projects /notes /notes/{backfills-are-a-feature,on-twos,the-contract-caught-it} \
  /shore /capsule /orrery /elements /vinyl /rotor /planisphere /barometer /articles /structures /design-system /zine /ryugu \
  /games /games/{botw,oot,witcher-3,totk} /sign-in /account; do
  case "$path" in
    /) marker="Otohime Observatory" ;;
    /games) marker="Earned Highlights" ;;
    /games/botw) marker="Hyrule Cookbook" ;;
    /games/totk) marker="Three-Layer Exploration Ledger" ;;
    /games/oot) marker="Gold Skulltula Reward Ladder" ;;
    /games/witcher-3) marker="Gwent Cabinet" ;;
    /account|/sign-in) marker='data-google-sign-in=' ;;
    *) marker='name="build-sha"' ;;
  esac
  get "$path" | grep -F "$marker" >/dev/null
done
echo "Site smoke checks passed for $expected"
