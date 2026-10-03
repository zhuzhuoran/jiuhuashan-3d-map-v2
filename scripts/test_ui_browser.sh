#!/bin/sh
set -eu
cd "$(dirname "$0")/.."
npm install --prefix build/browser-test-tools --no-save --no-package-lock --ignore-scripts playwright@1.56.0
if [ -z "${CHROMIUM_PATH:-}" ] && [ ! -x /usr/bin/chromium ]; then
  node build/browser-test-tools/node_modules/playwright/cli.js install chromium
fi
NODE_PATH="$PWD/build/browser-test-tools/node_modules${NODE_PATH:+:$NODE_PATH}" node scripts/test_ui_browser.cjs
