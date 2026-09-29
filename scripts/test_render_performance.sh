#!/bin/sh
set -eu
cd "$(dirname "$0")/.."
mkdir -p build/render-test-tools
npm exec --yes --package=esbuild@0.25.10 -- esbuild scripts/test_render_performance.mjs --bundle --platform=node --format=esm --alias:three=./site/vendor/build/three.module.js --outfile=build/render-test-tools/render-performance.test.mjs
node --test build/render-test-tools/render-performance.test.mjs
