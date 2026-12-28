#!/usr/bin/env bash
# Linux x86_64, CPython 3.12. Keep third-party binaries outside the project tree.
set -euo pipefail
cd "$(dirname "$0")"
PREFIX="${RUNNER_TEMP:-${XDG_CACHE_HOME:-$HOME/.cache}}/kinetic-r01-scanners"
mkdir -p "$PREFIX"/{bin,downloads}
[[ "$(uname -sm)" == "Linux x86_64" ]]
python3 -c 'import sys; assert sys.version_info[:2] == (3,12)'
python3 -m pip --isolated install --target "$PREFIX/python" --upgrade --only-binary=:all: --require-hashes --no-deps --disable-pip-version-check --no-cache-dir -r requirements.lock
fetch_verified() {
  local url="$1" hash="$2" name="$3" dest="$PREFIX/downloads/$3"
  if [[ ! -f "$dest" ]] || ! printf '%s  %s\n' "$hash" "$dest" | sha256sum --check --status; then
    local tmp; tmp="$(mktemp "$PREFIX/downloads/.fetch.XXXXXX")"
    if ! curl --proto '=https' --proto-redir '=https' --tlsv1.2 --fail --location --silent --show-error --retry 2 --connect-timeout 20 --max-time 300 --output "$tmp" "$url"; then rm -f -- "$tmp"; return 1; fi
    if ! printf '%s  %s\n' "$hash" "$tmp" | sha256sum --check --status; then rm -f -- "$tmp"; echo "SHA256 mismatch: $name" >&2; return 1; fi
    mv -- "$tmp" "$dest"
  fi
  printf '%s  %s\n' "$hash" "$dest" | sha256sum --check
}
fetch_verified 'https://github.com/gitleaks/gitleaks/releases/download/v8.30.1/gitleaks_8.30.1_linux_x64.tar.gz' '551f6fc83ea457d62a0d98237cbad105af8d557003051f41f3e7ca7b3f2470eb' 'gitleaks_8.30.1_linux_x64.tar.gz'
tar -xzf "$PREFIX/downloads/gitleaks_8.30.1_linux_x64.tar.gz" --no-same-owner --no-same-permissions -C "$PREFIX/bin" gitleaks
fetch_verified 'https://github.com/google/osv-scanner/releases/download/v2.8.1/osv-scanner_linux_amd64' '57f5f728d1d2e5fe74c38e9e900d3ce707316b206360cfc3a798eb997d183b1f' 'osv-scanner_linux_amd64'
install -m 755 "$PREFIX/downloads/osv-scanner_linux_amd64" "$PREFIX/bin/osv-scanner"
