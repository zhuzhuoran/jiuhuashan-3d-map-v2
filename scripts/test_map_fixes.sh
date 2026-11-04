#!/bin/sh
set -eu
cd "$(dirname "$0")/.."
# the photo viewer test needs a DOM: jsdom is installed and bundled the way the other DOM tests do it
npm install --prefix build/gesture-test-tools --no-save --no-package-lock --ignore-scripts jsdom@26.1.0
npm exec --yes --package=esbuild@0.25.10 -- esbuild scripts/test_photo_viewer.mjs --bundle --platform=node --format=esm --external:jsdom --outfile=build/gesture-test-tools/photo-viewer.test.mjs --log-level=error
node --test scripts/test_map_data.mjs scripts/test_place_search.mjs build/gesture-test-tools/photo-viewer.test.mjs
"${PYTHON:-python3}" scripts/test_routes.py
"${PYTHON:-python3}" scripts/r3/photo_thumbs.py --check
sh scripts/build_web.sh --check
