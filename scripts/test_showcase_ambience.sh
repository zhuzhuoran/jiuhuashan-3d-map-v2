#!/bin/sh
set -eu
cd "$(dirname "$0")/.."
npm install --prefix build/camera-test-tools --no-save --no-package-lock --ignore-scripts jsdom@26.1.0 esbuild@0.25.10
build/camera-test-tools/node_modules/.bin/esbuild scripts/test_showcase_ambience.mjs --bundle --platform=node --format=esm \
  --alias:three=./site/vendor/build/three.module.js --alias:three/addons=./site/vendor/examples/jsm \
  --outfile=build/camera-test-tools/showcase_ambience.test.mjs --log-level=error
node --test build/camera-test-tools/showcase_ambience.test.mjs
