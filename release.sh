#!/bin/sh
# Run before every commit that changes header.js / home.js / home3d.js / images: bumps the release id.
printf '{"v":"%s"}\n' "$(date -u +%Y%m%d%H%M%S)" > "$(dirname "$0")/version.json"
