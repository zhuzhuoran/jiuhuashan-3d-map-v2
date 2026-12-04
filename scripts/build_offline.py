"""Package the verified static app as one portable, offline HTML file."""
import base64
import json
import re
import shutil
import subprocess
import tempfile
from pathlib import Path

try:
    from PIL import Image, ImageOps
except ImportError:
    Image = ImageOps = None

ROOT = Path(__file__).resolve().parents[1]
SITE = ROOT / 'site'
SIPS = Path('/usr/bin/sips')
CJPEG = shutil.which('cjpeg')
MAX_HTML_BYTES = 10_000_000
image_types = {'.jpg': 'image/jpeg', '.jpeg': 'image/jpeg', '.png': 'image/png', '.webp': 'image/webp'}


def is_lodging(relative):
    return len(relative.parts) > 1 and relative.parts[1] == 'juzhilin'


def encode_with_sips(path, target, fmt, size, quality):
    props = subprocess.check_output(
        [str(SIPS), '-g', 'pixelWidth', '-g', 'pixelHeight', '-g', 'hasAlpha',
         '-g', 'orientation', str(path)], text=True,
    )
    dimensions = re.findall(r'^\s*pixel(?:Width|Height): (\d+)$', props, re.M)
    resize = ['-Z', str(size)] if max(map(int, dimensions), default=0) > size else []
    if fmt == 'png' and 'hasAlpha: no' in props:
        fmt = 'jpeg'
    # Use an optimized JPEG encoder when available. For rotated images, sips'
    # JPEG output retains the source orientation metadata.
    if fmt == 'jpeg' and CJPEG and re.search(r'^\s*orientation: (?:1|<nil>)$', props, re.M):
        try:
            png = target.with_suffix('.png')
            subprocess.run([str(SIPS), *resize, '-s', 'format', 'png', str(path), '--out', str(png)],
                           check=True, capture_output=True)
            encoded = subprocess.check_output(
                [CJPEG, '-quality', str(quality), '-optimize', '-progressive', str(png)],
            )
            if encoded:
                return 'image/jpeg', encoded
        except (OSError, subprocess.CalledProcessError):
            pass

    options = ['-s', 'formatOptions', str(quality)] if fmt == 'jpeg' else []
    subprocess.run([str(SIPS), *resize, '-s', 'format', fmt, *options, str(path), '--out', str(target)],
                   check=True, capture_output=True)
    return f'image/{fmt}', target.read_bytes()


def offline_image(path, target, relative, photo_limit):
    original = path.read_bytes()
    suffix = path.suffix.lower()
    mime = image_types[suffix]
    fmt = mime.split('/')[1]
    size = 1024 if suffix == '.png' or is_lodging(relative) else photo_limit
    quality = 76 if suffix == '.png' else 74 if is_lodging(relative) else 68
    candidates = [(mime, original)]
    target.parent.mkdir(parents=True, exist_ok=True)
    if Image is not None:
        try:
            with Image.open(path) as source:
                if getattr(source, 'is_animated', False):
                    return mime, original
                if fmt == 'png' and 'A' not in source.getbands() and 'transparency' not in source.info:
                    fmt = 'jpeg'
                image = ImageOps.exif_transpose(source)
                image.thumbnail((size, size), getattr(Image, 'Resampling', Image).LANCZOS)
                if fmt == 'jpeg':
                    image = image.convert('RGB')
                options = {'optimize': True}
                if fmt == 'jpeg':
                    options.update(quality=quality, progressive=True)
                elif fmt == 'webp':
                    options = {'quality': quality}
                image.save(target, format=fmt.upper(), **options)
            result = target.read_bytes()
            candidates.append((f'image/{fmt}', result))
            return min(candidates, key=lambda candidate: len(candidate[1]))
        except (OSError, ValueError):
            pass

    # sips reads WebP but does not always encode it.
    if SIPS.is_file() and mime != 'image/webp':
        try:
            mime_out, result = encode_with_sips(path, target, mime.split('/')[1], size, quality)
            if result:
                candidates.append((mime_out, result))
        except (OSError, subprocess.CalledProcessError):
            pass
    return min(candidates, key=lambda candidate: len(candidate[1]))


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
# Every local stylesheet the page links (style, mobile, sticker…) is inlined; a missed one would leave its layer unstyled.
html = re.sub(r'<link rel="stylesheet" href="([\w-]+\.css)(?:\?[^"]*)?">', lambda m: '<style>' + (SITE / m[1]).read_text() + '</style>', html)
html = html.replace('<title>九华山 · 三维实地导览</title>', '<title>九华山 · 三维实地导览 · 离线版</title>')
notices = (SITE / 'vendor/LICENSE-three.txt').read_text() + '\n\n' + (ROOT / 'scripts/lib/package/LICENSE').read_text()
html = html.replace('<head>', '<head>\n<!-- Third-party notices:\n' + notices + '\n-->')

media_marker = '__EMBEDDED_IMAGE_MAP__'
payload = '<script>window.__JIUHUA_DATA__=' + safe(data) + ';window.__JIUHUA_EXPORTS__=' + safe(exports) + ';window.__JIUHUA_MEDIA__=' + media_marker + ';</script>'
payload += '<script type="module">' + bundle.replace('</script', '<\\/script') + '</script>'
html, script_count = re.subn(r'<script type="module" src="app\.bundle\.js(?:\?[^\"]*)?"></script>', lambda _: payload, html)
assert script_count == 1, 'Expected one app entry script to embed'
media_budget = MAX_HTML_BYTES - len(html.encode('utf-8')) + len(media_marker)

assets = [path.relative_to(SITE) for path in sorted((SITE / 'media').rglob('*'))
          if path.is_file() and path.suffix.lower() in image_types and 'thumbs' not in path.relative_to(SITE).parts]
media = {}
with tempfile.TemporaryDirectory(prefix='jiuhua-offline-') as tmp:
    # Keep the lodging photos and PNGs at their own caps while fitting the budget.
    for limit in (960, 800, 720, 640):
        for relative in assets:
            key = relative.as_posix()
            suffix = relative.suffix.lower()
            if key in media and (is_lodging(relative) or suffix == '.png'):
                continue
            mime, image = offline_image(SITE / relative, Path(tmp) / relative, relative, limit)
            media[key] = f'data:{mime};base64,{base64.b64encode(image).decode()}'
        embedded = safe(media)
        if len(embedded.encode('utf-8')) <= media_budget:
            break

html = html.replace(media_marker, embedded, 1)
destination = ROOT / '九华山三维地图-双击打开.html'
encoded = html.encode('utf-8')
if len(encoded) > MAX_HTML_BYTES:
    raise SystemExit(f'Offline HTML would be {len(encoded):,} bytes at photo_limit={limit}px '
                     f'(budget {MAX_HTML_BYTES:,}); use Pillow or an optimized JPEG encoder')
assert 'src="app.bundle.js' not in html and not re.search(r'<link rel="stylesheet" href="[\w-]+\.css', html) and 'id="map-data"' not in html
destination.write_bytes(encoded)
print(f'{destination}\n{len(encoded):,} bytes; photo_limit={limit}px; all rendering assets embedded')
