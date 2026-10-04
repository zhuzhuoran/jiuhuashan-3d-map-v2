#!/bin/sh
set -eu
cd "$(dirname "$0")/.."
node --test scripts/test_map_data.mjs scripts/test_place_search.mjs
"${PYTHON:-python3}" scripts/test_routes.py
"${PYTHON:-python3}" scripts/test_source_enrichment.py
"${PYTHON:-python3}" scripts/r3/place_details.py --check
"${PYTHON:-python3}" scripts/r3/source_enrichment.py --check
"${PYTHON:-python3}" scripts/r3/place_photos.py --check
"${PYTHON:-python3}" scripts/r3/photo_thumbs.py --check
sh scripts/build_web.sh --check
