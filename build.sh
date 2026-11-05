#!/usr/bin/env bash
# Rebuilds dist/ — the only folder that is deployed to Cloudflare Pages.
# Leaves README/DEPLOY/.github out of the public site and stamps a fresh
# cache-busting token into index.html so every deploy is picked up immediately.
#
#   ./build.sh
set -euo pipefail

root="$(cd "$(dirname "${BASH_SOURCE[0]}")" && pwd)"
dist="$root/dist"

rm -rf "$dist"
mkdir -p "$dist"
cp "$root/index.html" "$root/robots.txt" "$root/sitemap.xml" "$root/_headers" "$dist/"
cp -r "$root/css" "$root/js" "$root/assets" "$dist/"

stamp="$(date +%Y%m%d-%H%M)"
sed -i.bak -E "s/(styles\.css|main\.js)\?v=[^\"]*/\1?v=$stamp/g" "$dist/index.html" && rm -f "$dist/index.html.bak"

echo "dist/ rebuilt - $(find "$dist" -type f | wc -l | tr -d ' ') files, $(du -sh "$dist" | cut -f1), version $stamp"
