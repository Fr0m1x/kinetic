#!/usr/bin/env bash
set -euo pipefail
for action in checkout setup-node upload-pages-artifact deploy-pages; do
  pin=$(sed -n "s|.*uses: actions/$action@\([a-f0-9]\{40\}\).*|\1|p" .github/workflows/pages.yml)
  test "${#pin}" = 40
  tags=$(git ls-remote --tags "https://github.com/actions/$action.git" 'refs/tags/v*')
  echo "$action@$pin"
  grep -E "^$pin[[:space:]]refs/tags/v[0-9]+\.[0-9]+\.[0-9]+(\^\{\})?$" <<<"$tags"
done
