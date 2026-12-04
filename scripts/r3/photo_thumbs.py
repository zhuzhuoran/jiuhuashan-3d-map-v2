"""Give every large card photo a small JPEG for the card strip; the original opens in the viewer.

Runs after place_photos.py. The card strip is at most ~400 CSS px wide and always wider than tall
(object-fit: cover, centred), so a centred square crop of a portrait photo shows the same area.
At 720 px across the card still has about two source pixels per CSS pixel. Output is byte-identical
on re-runs with the pinned Pillow in requirements.txt.
"""
import argparse
import io
import json
from pathlib import Path

from PIL import Image

ROOT = Path(__file__).resolve().parents[2]
SITE = ROOT / 'site'
DATA = SITE / 'data/geodata.json'
THUMBS = 'media/thumbs'
MAX_WIDTH = 720
MAX_BYTES = 60_000
QUALITIES = (78, 72, 66, 60, 54)


def card_photos(data):
    for place in data['places']:
        yield from place.get('photos') or []
        yield from (place.get('viewing') or {}).get('photos') or []


def thumb_path(src):
    assert src.startswith('media/') and not src.startswith(THUMBS + '/'), src
    return THUMBS + '/' + str(Path(src[len('media/'):]).with_suffix('.jpg'))


def encode(im, width, qualities):
    if im.width > width:
        im = im.resize((width, max(1, round(im.height * width / im.width))), Image.LANCZOS)
    for quality in qualities:
        out = io.BytesIO()
        im.save(out, 'JPEG', quality=quality, optimize=True, progressive=True)
        if out.tell() <= MAX_BYTES:
            return out.getvalue()
    return None


def render(source, crop):
    with Image.open(source) as im:
        im = im.convert('RGB')
        if crop and im.height > im.width:  # the card only ever shows the centre band of a portrait photo
            top = (im.height - im.width) // 2
            im = im.crop((0, top, im.width, top + im.width))
        content = encode(im, MAX_WIDTH, QUALITIES)
        if content is not None:
            return content
        for width in range(600, 0, -100):
            content = encode(im, width, (56,))
            if content is not None:
                return content
        raise ValueError(f'Could not fit thumbnail under {MAX_BYTES} bytes: {source}')


def apply(data, check):
    wanted = {}
    for photo in card_photos(data):
        source = SITE / photo['src']
        if source.stat().st_size <= MAX_BYTES:
            photo.pop('thumb', None)
            continue
        photo['thumb'] = thumb_path(photo['src'])
        # NoDerivatives licences: only scale down, never crop.
        wanted.setdefault(photo['thumb'], (source, '-ND' not in photo.get('license', '').upper()))
    # The owner's six photos are a built-in album rather than part of the place-photo catalog.
    for name in range(1, 7):
        src = f'media/juzhilin/jzl-{name}.jpg'
        wanted[thumb_path(src)] = (SITE / src, True)
    stale = []
    for rel, (source, crop) in sorted(wanted.items()):
        content, target = render(source, crop), SITE / rel
        assert len(content) < source.stat().st_size, f'Thumbnail is not smaller: {rel}'
        if target.exists() and target.read_bytes() == content:
            continue
        stale.append(rel)
        if not check:
            target.parent.mkdir(parents=True, exist_ok=True)
            target.write_bytes(content)
    orphans = sorted(str(f.relative_to(SITE)) for f in (SITE / THUMBS).rglob('*') if f.is_file()
                     and str(f.relative_to(SITE)) not in wanted) if (SITE / THUMBS).exists() else []
    if not check:
        for rel in orphans:
            (SITE / rel).unlink()
    return wanted, stale, orphans


def main():
    parser = argparse.ArgumentParser(description=__doc__)
    parser.add_argument('--check', action='store_true', help='Verify thumbnails and app data without writing')
    args = parser.parse_args()
    data = json.loads(DATA.read_text())
    before = json.dumps(data, ensure_ascii=False, separators=(',', ':'))
    wanted, stale, orphans = apply(data, args.check)
    after = json.dumps(data, ensure_ascii=False, separators=(',', ':'))
    if args.check:
        assert before == after and not stale and not orphans, \
            f'Run scripts/r3/photo_thumbs.py (stale: {stale}, orphans: {orphans})'
    elif before != after:
        DATA.write_text(after)
    original = sum(s.stat().st_size for s, _ in wanted.values())
    small = sum((SITE / rel).stat().st_size for rel in wanted)
    largest = max((SITE / rel).stat().st_size for rel in wanted)
    print(json.dumps({'thumbnails': len(wanted), 'original_bytes': original, 'thumbnail_bytes': small,
                      'max_thumbnail_bytes': largest,
                      'status': 'passed', 'mode': 'check' if args.check else 'apply'}))


if __name__ == '__main__':
    main()
