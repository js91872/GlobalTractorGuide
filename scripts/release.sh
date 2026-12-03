#!/usr/bin/env bash
set -euo pipefail

root="${GTG_ROOT:-/var/www/globaltractorguide}"
port="${GTG_PORT:-3176}"
action="${1:?Usage: release.sh deploy GIT_REF or release.sh rollback RELEASE_ID}"
argument="${2:?Expected a Git ref or release ID}"
app=globaltractorguide
mkdir -p "$root/releases"
exec 9>"$root/release.lock"
flock -n 9

restart() {
  local release="$1"
  local indexing=disabled
  if [[ -f "$release/.release-indexing" ]]; then
    read -r indexing < "$release/.release-indexing"
  fi
  pm2 delete "$app" >/dev/null 2>&1 || true
  GTG_INDEXING="$indexing" pm2 start "$release/node_modules/next/dist/bin/next" --name "$app" --cwd "$release" -- start -H 127.0.0.1 -p "$port" || return
  curl --noproxy 127.0.0.1 --fail --silent --show-error --retry 10 --retry-connrefused --max-time 5 "http://127.0.0.1:$port/" >/dev/null
}

case "$action" in
  deploy)
    commit=$(git rev-parse --verify --end-of-options "$argument^{commit}")
    release=$(mktemp -d "$root/releases/$commit.XXXXXXXX")
    git archive "$commit" | tar -x -C "$release"
    printf '%s\n' "${GTG_INDEXING:-disabled}" > "$release/.release-indexing"
    (cd "$release" && npm ci && npm run lint && npm test && npm run build && npm run typecheck)
    ;;
  rollback)
    [[ "$argument" =~ ^[a-f0-9]{40}\.[[:alnum:]]{8}$ ]]
    release="$root/releases/$argument"
    [[ -f "$release/.next/BUILD_ID" ]]
    ;;
  *) printf 'Unknown action: %s\n' "$action" >&2; exit 2 ;;
esac

previous=$(readlink "$root/current" || true)
if ! restart "$release"; then
  if [[ -n "$previous" ]]; then
    restart "$previous" || printf 'Previous release could not start\n' >&2
  else
    pm2 delete "$app" >/dev/null 2>&1 || true
  fi
  exit 1
fi

ln -sfn "$release" "$root/current.next"
mv -Tf "$root/current.next" "$root/current"
pm2 save
