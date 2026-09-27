#!/bin/sh
set -eu
cd "$(dirname "$0")/.."
npm exec --yes --package=esbuild@0.25.10 -- esbuild site/app.js --bundle --format=esm --minify --target=es2022 --alias:three=./site/vendor/build/three.module.js --alias:three/addons=./site/vendor/examples/jsm --outfile=build/app.bundle.js
python3 scripts/build_offline.py
