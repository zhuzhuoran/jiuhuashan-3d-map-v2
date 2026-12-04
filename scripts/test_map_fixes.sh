#!/bin/sh
set -eu
cd "$(dirname "$0")/.."
# the photo viewer test needs a DOM: jsdom is installed and bundled the way the other DOM tests do it
npm install --prefix build/gesture-test-tools --no-save --no-package-lock --ignore-scripts jsdom@26.1.0
npm exec --yes --package=esbuild@0.25.10 -- esbuild \
  photo-viewer.test=scripts/test_photo_viewer.mjs photo-viewer-phase3.test=scripts/test_photo_viewer_phase3.mjs \
  --bundle --platform=node --format=esm --external:jsdom --outdir=build/gesture-test-tools --out-extension:.js=.mjs --log-level=error
node --test scripts/test_map_data.mjs scripts/test_place_search.mjs scripts/test_speech.mjs \
  build/gesture-test-tools/photo-viewer.test.mjs build/gesture-test-tools/photo-viewer-phase3.test.mjs
"${PYTHON:-python3}" scripts/test_routes.py
"${PYTHON:-python3}" scripts/r3/photo_thumbs.py --check
sh scripts/build_web.sh --check
