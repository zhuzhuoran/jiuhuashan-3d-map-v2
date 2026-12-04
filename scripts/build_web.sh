#!/bin/sh
# Bundle site/app.js with every module it imports, Three.js included, into one minified site/app.bundle.js.
# Stamp the data URLs before bundling, then stamp the HTML URLs and service worker manifest.
# --check rebuilds into build/ and fails if any generated entry or URL is stale.
set -eu
cd "$(dirname "$0")/.."
out=site/app.bundle.js
[ "${1:-}" = --check ] && out=build/app.bundle.check.js
mkdir -p build
python3 - "${1:-}" <<'EOF'
import hashlib, re, sys
from pathlib import Path

site = Path('site')
app = site / 'app.js'
source = app.read_text()

def stamp_data(_match):
    urls = []
    for name in ('data/terrain.json', 'data/geodata.json'):
        sha = hashlib.sha256((site / name).read_bytes()).hexdigest()[:12]
        urls.append(f"'{name}?v={sha}'")
    return 'const DATA_FILES=[' + ','.join(urls) + '];'

updated, count = re.subn(r'const DATA_FILES=\[[^\n]*?\];', stamp_data, source)
if count != 1:
    raise SystemExit('Expected one DATA_FILES array in site/app.js')
if updated != source:
    if sys.argv[1] == '--check':
        raise SystemExit('site/app.js data hashes are stale: run sh scripts/build_web.sh')
    app.write_text(updated)
EOF
npm exec --yes --package=esbuild@0.25.10 -- esbuild site/app.js --bundle --format=esm --minify --target=es2022 \
  --alias:three=./site/vendor/build/three.module.js --alias:three/addons=./site/vendor/examples/jsm \
  --log-level=warning --outfile="$out"
tag="<script type=\"module\" src=\"app.bundle.js?v=$(shasum -a 256 "$out" | cut -c1-12)\"></script>"
python3 - "$tag" "${1:-}" <<'EOF'
import hashlib, json, re, sys
from pathlib import Path
tag, mode = sys.argv[1], sys.argv[2]
app = Path('site/app.js').read_text()
found = re.search(r'const DATA_FILES=\[(.*?)\];', app)
if not found:
    raise SystemExit('site/app.js is missing const DATA_FILES=[...]')
urls = re.findall(r"'([^']+)'", found.group(1))
if len(urls) != 2:
    raise SystemExit('DATA_FILES must list exactly the terrain and geodata URLs')
assets = [re.search(r'src="([^"]+)"', tag).group(1)]
prefetch = (
    '<script id="map-data">if(location.protocol!=="file:")'
    'window.__JIUHUA_PREFETCH__=Promise.all(' + json.dumps(urls, separators=(',', ':')) +
    '.map(function(u){return fetch(u).then(function(r){if(!r.ok)throw new Error(u);return r.json();});}));'
    '</script>'
)
page = Path('site/index.html')
html = updated = page.read_text()
entries = [
    (r'<script id="map-data">.*?</script>', prefetch),
    (r'<script type="module" src="app(?:\.bundle)?\.js(?:\?[^"]*)?"></script>', tag),
]
for name in ('style.css', 'mobile.css', 'sticker.css'):
    sha = hashlib.sha256((page.parent / name).read_bytes()).hexdigest()[:12]
    assets.append(f'{name}?v={sha}')
    entries.append((rf'<link rel="stylesheet" href="{re.escape(name)}(?:\?[^"]*)?">', f'<link rel="stylesheet" href="{assets[-1]}">'))
for pattern, replacement in entries:
    updated, count = re.subn(pattern, lambda _: replacement, updated)
    if count != 1:
        raise SystemExit(f'Expected one entry matching {pattern} in index.html')
if updated != html:
    if mode == '--check':
        raise SystemExit('index.html asset URLs are stale: run sh scripts/build_web.sh')
    page.write_text(updated)

version = hashlib.sha256(updated.encode('utf-8')).hexdigest()[:12]
core = ['./', './index.html', *('./' + url for url in assets + urls)]
worker = page.parent / 'sw.js'
source = stamped = worker.read_text()
for constant, value in (('CACHE_VERSION', repr('jiuhua-' + version)), ('CORE_ASSETS', repr(core))):
    stamped, count = re.subn(rf'^const {constant} = .*;$', lambda _: f'const {constant} = {value};', stamped, flags=re.M)
    if count != 1:
        raise SystemExit(f'Expected one {constant} in site/sw.js')
if stamped != source:
    if mode == '--check':
        raise SystemExit('site/sw.js manifest is stale: run sh scripts/build_web.sh')
    worker.write_text(stamped)
EOF
if [ "${1:-}" = --check ]; then
  cmp -s "$out" site/app.bundle.js || { echo 'site/app.bundle.js is out of date: run sh scripts/build_web.sh' >&2; exit 1; }
  echo 'app.bundle.js, index.html and sw.js are current'
else
  echo "$out $(wc -c < "$out" | tr -d ' ') bytes"
fi
