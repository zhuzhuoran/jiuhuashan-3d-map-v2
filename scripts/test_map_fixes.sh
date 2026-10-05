#!/bin/sh
set -eu
cd "$(dirname "$0")/.."
node --test scripts/test_map_data.mjs scripts/test_place_search.mjs scripts/test_photo_viewer.mjs
"${PYTHON:-python3}" scripts/test_routes.py
"${PYTHON:-python3}" scripts/r3/photo_thumbs.py --check
sh scripts/build_web.sh --check
