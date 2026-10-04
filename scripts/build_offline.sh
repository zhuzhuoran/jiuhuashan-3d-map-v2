#!/bin/sh
set -eu
cd "$(dirname "$0")/.."
sh scripts/build_web.sh
python3 scripts/build_offline.py
