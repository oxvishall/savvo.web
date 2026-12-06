#!/usr/bin/env bash
# Renders the share and profile banners from banners/src/banner.html with headless Chrome.
# Usage: banners/render.sh        (macOS; needs Google Chrome)
set -euo pipefail
cd "$(dirname "$0")"
CHROME="${CHROME:-/Applications/Google Chrome.app/Contents/MacOS/Google Chrome}"
PAGE="file://$PWD/src/banner.html"
mkdir -p ../public/banners

shot() { # out width height type
  "$CHROME" --headless=new --disable-gpu --hide-scrollbars --force-device-scale-factor=1 \
    --allow-file-access-from-files --virtual-time-budget=3000 \
    --window-size="$2,$3" --screenshot="$1" "$PAGE?type=$4" >/dev/null 2>&1
  echo "  $1 ($2x$3)"
}

shot ../src/app/opengraph-image.png         1200 630 og
cp ../src/app/opengraph-image.png ../src/app/twitter-image.png
shot ../public/banners/x-header-1500x500.png  1500 500 x
shot ../public/banners/linkedin-1584x396.png  1584 396 linkedin
