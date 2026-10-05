#!/bin/sh
set -eu
cd "$(dirname "$0")/.."
npm install --prefix build/camera-test-tools --no-save --no-package-lock --ignore-scripts playwright@1.56.0 esbuild@0.25.10 jsdom@26.1.0
node build/camera-test-tools/node_modules/playwright/cli.js install chromium
NODE_PATH="$PWD/build/camera-test-tools/node_modules${NODE_PATH:+:$NODE_PATH}" node scripts/test_map_navigation_browser.cjs
