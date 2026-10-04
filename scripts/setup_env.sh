#!/bin/sh
# Prepare the data-building and browser-test tools used by this repository.
set -eu
cd "$(dirname "$0")/.."

for tool in python3 node npm shasum; do
  command -v "$tool" >/dev/null 2>&1 || {
    echo "Missing required command: $tool" >&2
    exit 1
  }
done

python3 -m venv .venv
.venv/bin/python -m pip install -r requirements.txt
.venv/bin/python -m pip check

npm install --prefix build/gesture-test-tools --no-save --no-package-lock --ignore-scripts jsdom@26.1.0
npm install --prefix build/browser-test-tools --no-save --no-package-lock --ignore-scripts playwright@1.56.0
npm exec --yes --package=esbuild@0.25.10 -- esbuild --version

browser=${CHROMIUM_PATH:-}
if [ -n "$browser" ]; then
  [ -x "$browser" ] || { echo "CHROMIUM_PATH is not executable: $browser" >&2; exit 1; }
else
  for candidate in /usr/bin/chromium /usr/bin/chromium-browser /usr/bin/google-chrome '/Applications/Google Chrome.app/Contents/MacOS/Google Chrome'; do
    if [ -x "$candidate" ]; then
      browser=$candidate
      break
    fi
  done
fi
if [ -z "$browser" ]; then
  node build/browser-test-tools/node_modules/playwright/cli.js install chromium
  browser=$(NODE_PATH="$PWD/build/browser-test-tools/node_modules" node -e 'process.stdout.write(require("playwright").chromium.executablePath())')
fi

echo "Environment ready. Activate Python with: . .venv/bin/activate"
echo "Browser tests can use CHROMIUM_PATH=$browser"
echo "Preview: python3 -m http.server 8769 --bind 127.0.0.1 --directory site"
