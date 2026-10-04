#!/bin/sh
# Bundle site/app.js with every module it imports, Three.js included, into one minified site/app.bundle.js.
# index.html loads the bundle stamped with its own hash, so a deployment never mixes old and new scripts.
# Run after changing any site/*.js; --check rebuilds into build/ and fails if the bundle or the stamp is stale.
set -eu
cd "$(dirname "$0")/.."
out=site/app.bundle.js
[ "${1:-}" = --check ] && out=build/app.bundle.check.js
mkdir -p build
npm exec --yes --package=esbuild@0.25.10 -- esbuild site/app.js --bundle --format=esm --minify --target=es2022 \
  --alias:three=./site/vendor/build/three.module.js --alias:three/addons=./site/vendor/examples/jsm \
  --log-level=warning --outfile="$out"
tag="<script type=\"module\" src=\"app.bundle.js?v=$(shasum -a 256 "$out" | cut -c1-12)\"></script>"
if [ "${1:-}" = --check ]; then
  cmp -s "$out" site/app.bundle.js || { echo 'site/app.bundle.js is out of date: run sh scripts/build_web.sh' >&2; exit 1; }
  grep -qF "$tag" site/index.html || { echo 'index.html does not load the current bundle: run sh scripts/build_web.sh' >&2; exit 1; }
  echo 'app.bundle.js is current'
else
  python3 - "$tag" <<'EOF'
import re, sys
from pathlib import Path
page = Path('site/index.html')
html, n = re.subn(r'<script type="module" src="app(?:\.bundle)?\.js(?:\?[^"]*)?"></script>', lambda _: sys.argv[1], page.read_text())
assert n == 1, 'Expected one app entry script in index.html'
page.write_text(html)
EOF
  echo "$out $(wc -c < "$out" | tr -d ' ') bytes"
fi
