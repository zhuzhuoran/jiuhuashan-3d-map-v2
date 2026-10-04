#!/bin/sh
set -eu
cd "$(dirname "$0")/.."
node --test scripts/test_map_data.mjs
"${PYTHON:-python3}" scripts/test_routes.py
