#!/bin/sh
# Verify a change before it is committed: pick the test suites that cover the files this branch changed, run them
# cheapest first, then serve the site locally, run the deployment smoke test and take desktop and phone screenshots.
#
#   sh scripts/verify.sh                 # changes since origin/main, plus uncommitted and untracked files
#   sh scripts/verify.sh 化城寺 祇园寺    # also screenshot these places' cards (the #地点名 share link)
#   sh scripts/verify.sh --all           # every suite, whatever changed
#   sh scripts/verify.sh --base HEAD~1   # compare with another revision
#   sh scripts/verify.sh --no-screens    # tests only, skip the smoke test and screenshots
#   sh scripts/verify.sh --list          # only print which suites would run
#
# Every suite runs even after one fails, so one run shows every failure. Logs and screenshots go to build/verify/;
# build/verify/summary.txt is the table printed at the end. Exit status is 1 if any suite failed.
set -u
cd "$(dirname "$0")/.."

all=0 screens=1 list=0 base=origin/main
while [ $# -gt 0 ]; do
  case $1 in
    --all) all=1 ;;
    --no-screens) screens=0 ;;
    --list) list=1 ;;
    --base) base=$2; shift ;;
    --*) echo "unknown option $1" >&2; exit 2 ;;
    *) break ;;
  esac
  shift
done
# the remaining arguments ("$@") are place names to screenshot

PYTHON=${PYTHON:-.venv/bin/python}
[ -x "$PYTHON" ] || PYTHON=python3
export PYTHON
out=build/verify
rm -rf "$out"; mkdir -p "$out"

git rev-parse --verify -q "$base" >/dev/null || base=main
changed=$({ git diff --name-only "$base"...HEAD; git diff --name-only HEAD; git ls-files --others --exclude-standard; } 2>/dev/null | sort -u)

# Every suite, cheapest first. The served ones are browser tests without a .sh wrapper: they test the site served below.
served_suites='map_fixes_browser place_search_browser precision_toolbar sticker_ui_browser'
all_suites="temples showcase showcase_props showcase_ambience street_life map_input map_navigation camera_handoff sheet_drag render_performance validate map_fixes deploy ui_browser geolocation_browser map_navigation_browser $served_suites"

suites=''
want() { for s in "$@"; do case " $suites " in *" $s "*) ;; *) suites="$suites $s" ;; esac; done; }
site=0
for f in $changed; do
  case $f in site/*) site=1 ;; esac
  case $f in
    site/temples/*|site/showcase/*) want temples showcase showcase_props showcase_ambience ;;
    site/street-life.js) want street_life ;;
    site/map-input.js) want map_input map_navigation ;;
    site/map-navigation.js|site/camera-flight.js) want map_navigation camera_handoff map_navigation_browser ;;
    site/routes.js|site/walk.js|scripts/r3/routes.py) want camera_handoff map_fixes map_fixes_browser ;;
    site/sheet-drag.js) want sheet_drag ui_browser ;;
    site/photo-viewer.js|site/media/*|scripts/r3/photo_thumbs.py) want map_fixes ui_browser map_fixes_browser ;;
    site/geolocation.js|site/amap.js) want geolocation_browser ;;
    site/render-performance.js) want render_performance ;;
    site/place-search.js) want ui_browser place_search_browser ;;
    site/sticker.css) want ui_browser sticker_ui_browser precision_toolbar ;;
    site/*.css|site/dom.js) want ui_browser sticker_ui_browser ;;
    site/index.html)
      # build_web.sh restamps the bundle version and the data prefetch on every JS change; only other edits count
      git diff "$base" -- site/index.html | grep '^[-+][^-+]' | grep -qvE 'app\.bundle\.js\?v=|id="map-data"' &&
        want ui_browser sticker_ui_browser ;;
    site/data/*|scripts/r3/*|scripts/validate.py) want validate map_fixes temples showcase ;;
    site/app.js) want map_fixes temples ui_browser ;;
    site/app.bundle.js|site/vendor/*) ;;  # covered by the bundle check and the smoke test
    site/*) want map_fixes ui_browser ;;  # any other page module: the broad data and UI checks
    deploy/*) want deploy ;;
  esac
  # a changed test runs itself (test_toolbar_browser.cjs is out of date and is not run)
  case $f in scripts/test_*)
    s=${f#scripts/test_}; s=${s%.*}
    case " $served_suites " in *" $s "*) want "$s" ;; esac
    [ -f "scripts/test_$s.sh" ] && want "$s"
    case $s in map_data|routes|photo_viewer) want map_fixes ;; esac ;;
  esac
done
[ $all = 1 ] && { suites=$all_suites; site=1; }
[ $# -gt 0 ] && site=1

{
  echo "Base: $base"
  echo "Changed files:"; printf '%s\n' $changed | sed 's/^/  /'
  echo "Suites picked:${suites:- (none beyond the always-run checks)}"
  echo
} | tee "$out/summary.txt"
[ $list = 1 ] && exit 0

failed=0
run() {
  name=$1; shift
  start=$(date +%s)
  if "$@" >"$out/$name.log" 2>&1; then status=PASS; else status=FAIL; failed=$((failed + 1)); fi
  printf '%-22s %s %5ss  %s\n' "$name" "$status" "$(($(date +%s) - start))" "$out/$name.log" | tee -a "$out/summary.txt"
}
# Serve site/ once, for the browser suites without a wrapper, the smoke test and the screenshots.
server=''
serve() {
  [ -n "$server" ] && return
  tools=build/browser-test-tools
  npm install --prefix $tools --no-save --no-package-lock --ignore-scripts playwright@1.56.0 >"$out/tools.log" 2>&1
  [ -n "${CHROMIUM_PATH:-}" ] || node $tools/node_modules/playwright/cli.js install chromium >>"$out/tools.log" 2>&1
  port=${VERIFY_PORT:-8779}
  python3 -m http.server "$port" --bind 127.0.0.1 --directory site >"$out/server.log" 2>&1 &
  server=$!
  trap 'kill $server 2>/dev/null' EXIT
  i=0; until curl -fsS "http://127.0.0.1:$port/" -o /dev/null 2>/dev/null || [ $i -ge 20 ]; do i=$((i + 1)); sleep 1; done
  export NODE_PATH="$PWD/$tools/node_modules" BASE_URL="http://127.0.0.1:$port/" PREVIEW_URL="http://127.0.0.1:$port/"
}
suite() {
  case $1 in
    # validate.py rewrites research/validation.json; keep its report in build/verify/ and leave the tracked file as it was
    validate)
      cp research/validation.json "$out/validation.before.json"
      run validate "$PYTHON" scripts/validate.py
      cp research/validation.json "$out/validation.json"
      cp "$out/validation.before.json" research/validation.json ;;
    map_fixes) run map_fixes sh scripts/test_map_fixes.sh ;;
    deploy) run deploy python3 -m unittest discover -s deploy/aliyun -p 'test_*.py' ;;
    map_fixes_browser|place_search_browser|precision_toolbar|sticker_ui_browser) serve; run "$1" node "scripts/test_$1.cjs" ;;
    *) run "$1" sh "scripts/test_$1.sh" ;;
  esac
}

# always: the bundle the page loads matches the sources, and the logic tests CI runs on every pull request
run bundle sh scripts/build_web.sh --check
run core node --test scripts/test_geolocation.mjs scripts/test_place_search.mjs scripts/test_amap.mjs
# in the fixed order of all_suites: fast logic tests before the browser ones
for s in $all_suites; do case " $suites " in *" $s "*) suite "$s" ;; esac; done

if [ $screens = 1 ] && [ $site = 1 ]; then
  serve
  run smoke node deploy/aliyun/smoke.cjs
  run screens node scripts/verify_screens.cjs "$@"
  sed -n 's/^screenshot: /  /p' "$out/screens.log" | tee -a "$out/summary.txt"
fi

echo | tee -a "$out/summary.txt"
if [ $failed -gt 0 ]; then
  echo "$failed suite(s) failed. Read the FAIL logs above; browser suites also leave screenshots in build/." | tee -a "$out/summary.txt"
  exit 1
fi
echo "All picked suites passed." | tee -a "$out/summary.txt"
