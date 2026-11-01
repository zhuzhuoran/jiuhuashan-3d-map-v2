"""Package the verified static app as one portable, offline HTML file."""
import json
import re
from pathlib import Path

ROOT = Path(__file__).resolve().parents[1]
SITE = ROOT / 'site'
bundle = (SITE / 'app.bundle.js').read_text()
html = (SITE / 'index.html').read_text()
# The live page starts these fetches in the head. The offline file already carries the data.
html = re.sub(r'\n?<script id="map-data">.*?</script>', '', html, count=1)
data = [json.loads((SITE / 'data' / name).read_text()) for name in ['terrain.json', 'geodata.json']]
exports = {}  # the page no longer offers the GIS/CSV downloads (they list every business; the map names only 居之林)

def safe(value):
    return json.dumps(value, ensure_ascii=False, separators=(',', ':')).replace('<', '\\u003c')

start = html.index('<script type="importmap">')
end = html.index('</script>', start) + len('</script>')
html = html[:start] + html[end:]
html = re.sub(r'<link rel="stylesheet" href="style\.css(?:\?[^"]*)?">', lambda _: '<style>' + (SITE / 'style.css').read_text() + '</style>', html)
html = re.sub(r'<link rel="stylesheet" href="mobile\.css(?:\?[^"]*)?">', lambda _: '<style>' + (SITE / 'mobile.css').read_text() + '</style>', html)
import base64
image_types = {'.jpg': 'image/jpeg', '.png': 'image/png'}
media = {str(f.relative_to(SITE)): 'data:' + image_types[f.suffix] + ';base64,' + base64.b64encode(f.read_bytes()).decode()
         for f in sorted((SITE / 'media').rglob('*')) if f.suffix in image_types
         and 'thumbs' not in f.relative_to(SITE / 'media').parts}  # place-card photos, also available offline; cards use the originals
payload = '<script>window.__JIUHUA_DATA__=' + safe(data) + ';window.__JIUHUA_EXPORTS__=' + safe(exports) + ';window.__JIUHUA_MEDIA__=' + safe(media) + ';</script>'
payload += '<script type="module">' + bundle.replace('</script', '<\\/script') + '</script>'
html, script_count = re.subn(r'<script type="module" src="app\.bundle\.js(?:\?[^\"]*)?"></script>', lambda _: payload, html)
assert script_count == 1, 'Expected one app entry script to embed'
html = html.replace('<title>九华山 · 三维实地导览</title>', '<title>九华山 · 三维实地导览 · 离线版</title>')
notices = (SITE / 'vendor/LICENSE-three.txt').read_text() + '\n\n' + (ROOT / 'scripts/lib/package/LICENSE').read_text()
html = html.replace('<head>', '<head>\n<!-- Third-party notices:\n' + notices + '\n-->')
destination = ROOT / '九华山三维地图-双击打开.html'
destination.write_text(html)
assert 'src="app.bundle.js' not in html and 'href="style.css' not in html and 'href="mobile.css' not in html and 'id="map-data"' not in html
print(f'{destination}\n{destination.stat().st_size:,} bytes; all rendering assets embedded')
