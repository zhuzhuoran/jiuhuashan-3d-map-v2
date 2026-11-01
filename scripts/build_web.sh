#!/bin/sh
# Bundle site/app.js with every module it imports, Three.js included, into one minified site/app.bundle.js.
# index.html loads the bundle stamped with its own hash, so a deployment never mixes old and new scripts.
# The same run copies DATA_FILES from app.js into #map-data, which starts those fetches while the bundle downloads.
# Run after changing any site/*.js; --check rebuilds into build/ and fails if the bundle, the stamp, or that list is stale.
set -eu
cd "$(dirname "$0")/.."
out=site/app.bundle.js
[ "${1:-}" = --check ] && out=build/app.bundle.check.js
mkdir -p build
npm exec --yes --package=esbuild@0.25.10 -- esbuild site/app.js --bundle --format=esm --minify --target=es2022 \
  --alias:three=./site/vendor/build/three.module.js --alias:three/addons=./site/vendor/examples/jsm \
  --log-level=warning --outfile="$out"
tag="<script type=\"module\" src=\"app.bundle.js?v=$(shasum -a 256 "$out" | cut -c1-12)\"></script>"
python3 - "$tag" "${1:-}" <<'EOF'
import re, sys
from pathlib import Path
tag, mode = sys.argv[1], sys.argv[2]
app = Path('site/app.js').read_text()
found = re.search(r'const DATA_FILES=\[(.*?)\];', app)
if not found:
    raise SystemExit('site/app.js is missing const DATA_FILES=[...]')
urls = re.findall(r"'([^']+)'", found.group(1))
if len(urls) < 2:
    raise SystemExit('DATA_FILES must list the terrain and geodata URLs')
listed = ','.join('"' + u.replace('\\', '\\\\').replace('"', '\\"') + '"' for u in urls)
prefetch = (
    '<script id="map-data">if(location.protocol!=="file:")'
    'window.__JIUHUA_PREFETCH__=Promise.all([' + listed + ']'
    '.map(function(u){return fetch(u).then(function(r){if(!r.ok)throw new Error(u);return r.json();});}));'
    '</script>'
)
page = Path('site/index.html')
html = page.read_text()
if mode == '--check':
    if prefetch not in html:
        raise SystemExit('index.html data prefetch is stale: run sh scripts/build_web.sh')
    if tag not in html:
        raise SystemExit('index.html does not load the current bundle: run sh scripts/build_web.sh')
else:
    html2, n = re.subn(r'<script id="map-data">.*?</script>', lambda _: prefetch, html, count=1)
    assert n == 1, 'Expected one map-data script in index.html'
    html2, n = re.subn(r'<script type="module" src="app(?:\.bundle)?\.js(?:\?[^"]*)?"></script>', lambda _: tag, html2, count=1)
    assert n == 1, 'Expected one app entry script in index.html'
    if html2 != html:
        page.write_text(html2)
EOF
if [ "${1:-}" = --check ]; then
  cmp -s "$out" site/app.bundle.js || { echo 'site/app.bundle.js is out of date: run sh scripts/build_web.sh' >&2; exit 1; }
  echo 'app.bundle.js is current'
else
  echo "$out $(wc -c < "$out" | tr -d ' ') bytes"
fi
