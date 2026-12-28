#!/usr/bin/env bash
set -euo pipefail
cd "$(dirname "$0")/.."
prefix="${RUNNER_TEMP:-${XDG_CACHE_HOME:-$HOME/.cache}}/kinetic-r01-scanners"
export PATH="$prefix/bin:$prefix/python/bin:$PATH" PYTHONPATH="$prefix/python"
export XDG_CACHE_HOME="$prefix/cache" XDG_CONFIG_HOME="$prefix/config"
export SEMGREP_SETTINGS_FILE="$prefix/config/semgrep.yml" SEMGREP_SEND_METRICS=off
mkdir -p "$prefix/cache" "$prefix/config"
case "${1:-}" in
  semgrep)
    semgrep scan --config quality/semgrep/web-baseline.yml --metrics off --disable-version-check --error src build.mjs quality/*.mjs ;;
  gitleaks)
    gitleaks dir --redact=100 --no-banner .
    gitleaks git --log-opts="--all" --redact=100 --no-banner . ;;
  osv)
    osv-scanner scan source --offline --download-offline-databases --lockfile=package-lock.json ;;
  *) echo "Use semgrep, gitleaks or osv"; exit 2 ;;
esac
