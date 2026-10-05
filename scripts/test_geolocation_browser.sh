#!/bin/sh
set -eu
cd "$(dirname "$0")/.."
npm install --prefix build/gps-test-tools --no-save --no-package-lock --ignore-scripts playwright@1.56.0 esbuild@0.25.10 jsdom@26.1.0
if [ -z "${CHROMIUM_PATH:-}" ]; then
  node build/gps-test-tools/node_modules/playwright/cli.js install chromium
fi
NODE_PATH="$PWD/build/gps-test-tools/node_modules${NODE_PATH:+:$NODE_PATH}" node scripts/test_geolocation_browser.cjs
