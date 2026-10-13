"""Package and validate static releases; compatible with server Python 3.6."""
import argparse
import gzip
import hashlib
import json
from pathlib import Path, PurePosixPath
import re
import tarfile

MAX_BYTES = 512 * 1024 * 1024
MAX_FILES = 10000
MARKER = '__deployment.json'


def revision(value):
    if not re.fullmatch(r'[0-9a-f]{40}', value):
        raise ValueError('Expected a full lowercase Git commit SHA')
    return value


def safe_name(value):
    p = PurePosixPath(value)
    if not value or p.is_absolute() or str(p) != value or any(x in ('.', '..') or x.startswith('.') for x in p.parts):
        raise ValueError('Unsafe archive path: ' + value)
    return p


def package(site, sha, output):
    revision(sha)
    site = Path(site)
    manifest = {'revision': sha, 'files': {}}
    files = []
    for p in sorted(site.rglob('*')):
        if p.is_symlink():
            raise ValueError('Symlinks are forbidden')
        if not p.is_file():
            continue
        rel = p.relative_to(site).as_posix()
        if any(x.startswith('.') for x in PurePosixPath(rel).parts):
            raise ValueError('Hidden files are forbidden in the public site')
        safe_name(rel)
        if rel == MARKER:
            raise ValueError('Reserved deployment marker')
        manifest['files'][rel] = hashlib.sha256(p.read_bytes()).hexdigest()
        files.append((p, rel))
    if not {'index.html', 'app.bundle.js'}.issubset(manifest['files']):
        raise ValueError('Missing application entry files')
    if len(files) > MAX_FILES or sum(p.stat().st_size for p, _ in files) > MAX_BYTES:
        raise ValueError('Release is too large')
    import io
    data = json.dumps(manifest, sort_keys=True).encode('utf-8')
    with tarfile.open(str(output), 'w:gz', format=tarfile.USTAR_FORMAT) as tar:
        for p, rel in files:
            tar.add(str(p), arcname='site/' + rel, recursive=False)
        info = tarfile.TarInfo('release.json')
        info.size = len(data)
        info.mode = 0o644
        tar.addfile(info, io.BytesIO(data))
    return manifest


def extract_verified(archive, destination, sha):
    revision(sha)
    destination = Path(destination)
    destination.mkdir(mode=0o700)
    seen, actual = set(), {}
    manifest = None
    # Parse fixed-size USTAR headers only. Never invoke tarfile's PAX/GNU/sparse
    # processors, which can allocate metadata before application limits apply.
    with gzip.open(str(archive), 'rb') as raw:
        consumed = [0]
        def bounded_read(size):
            if size < 0 or size > 1024 * 1024:
                raise ValueError('Unbounded decompression read')
            data = raw.read(size)
            consumed[0] += len(data)
            if consumed[0] > MAX_BYTES:
                raise ValueError('Decompressed archive limit exceeded')
            return data
        while True:
            header = bounded_read(512)
            if len(header) != 512:
                raise ValueError('Missing/truncated archive terminator')
            if header == b'\0' * 512:
                while True:
                    padding = bounded_read(1024 * 1024)
                    if not padding:
                        break
                    if padding.strip(b'\0'):
                        raise ValueError('Nonzero trailing archive data')
                break
            try:
                member = tarfile.TarInfo.frombuf(header, 'utf-8', 'strict')
            except (tarfile.HeaderError, UnicodeError) as exc:
                raise ValueError('Invalid USTAR header') from exc
            if member.type not in (tarfile.REGTYPE, tarfile.AREGTYPE) or member.linkname:
                raise ValueError('Extended metadata, links and sparse entries are forbidden')
            name = member.name
            p = safe_name(name)
            if name in seen:
                raise ValueError('Duplicate archive entry')
            seen.add(name)
            if len(seen) > MAX_FILES + 1 or member.size < 0 or member.size > MAX_BYTES - consumed[0]:
                raise ValueError('Archive limits exceeded')
            if name != 'release.json' and (len(p.parts) < 2 or p.parts[0] != 'site' or p.parts[1:] == (MARKER,)):
                raise ValueError('Only static site files are allowed')
            if name == 'release.json' and member.size > 2 * 1024 * 1024:
                raise ValueError('Manifest too large')
            target = destination / name
            target.parent.mkdir(parents=True, exist_ok=True)
            digest = hashlib.sha256()
            left = member.size
            with target.open('xb') as out:
                while left:
                    data = bounded_read(min(left, 1024 * 1024))
                    if not data:
                        raise ValueError('Truncated file body')
                    left -= len(data)
                    digest.update(data)
                    out.write(data)
            target.chmod(0o644)
            pad_size = (-member.size) % 512
            if len(bounded_read(pad_size)) != pad_size:
                raise ValueError('Truncated file padding')
            if name == 'release.json':
                manifest = json.loads(target.read_text())
            else:
                actual[p.relative_to('site').as_posix()] = digest.hexdigest()
    if not isinstance(manifest, dict) or manifest.get('revision') != sha or manifest.get('files') != actual:
        raise ValueError('Manifest/revision/file hash mismatch')
    if not {'index.html', 'app.bundle.js'}.issubset(actual):
        raise ValueError('Missing application entry files')
    (destination / 'release.json').write_text(json.dumps(manifest, sort_keys=True))
    return manifest


def parse_command(command):
    match = re.fullmatch(r'deploy ([0-9a-f]{40}) ([0-9a-f]{64})', command)
    if match is None:
        raise ValueError('Only the fixed deploy operation is allowed')
    return match.group(1), match.group(2)


def activate(backend):
    """Validate off-line first; restore the prior container if activation fails."""
    try:
        backend.prepare()
        try:
            backend.switch()
            backend.verify_live()
        except Exception:
            backend.rollback()
            raise
    finally:
        backend.cleanup_candidate()


if __name__ == '__main__':
    parser = argparse.ArgumentParser()
    parser.add_argument('--site', default='site')
    parser.add_argument('--revision', required=True)
    parser.add_argument('--output', required=True)
    args = parser.parse_args()
    package(Path(args.site), args.revision, Path(args.output))
