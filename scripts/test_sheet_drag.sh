#!/bin/sh
set -eu
cd "$(dirname "$0")/.."
npm install --prefix build/gesture-test-tools --no-save --no-package-lock --ignore-scripts jsdom@26.1.0
npm exec --yes --package=esbuild@0.25.10 -- esbuild scripts/test_sheet_drag.mjs --bundle --platform=node --format=esm --external:jsdom --outfile=build/gesture-test-tools/sheet-drag.test.mjs
node --test build/gesture-test-tools/sheet-drag.test.mjs
