"""Build an uploadable WeChat Cloud Run source ZIP using only the stdlib."""
import hashlib
import json
import shutil
import zipfile
from datetime import datetime
from pathlib import Path

ROOT = Path(__file__).resolve().parents[1]
REQUIRED = (
    "index.html", "app.bundle.js", "app.js", "style.css", "mobile.css", "sw.js",
    "vendor/build/three.module.js",
    "vendor/examples/jsm/controls/OrbitControls.js",
    "vendor/examples/jsm/renderers/CSS2DRenderer.js",
    "vendor/LICENSE-three.txt", "data/terrain.json", "data/geodata.json",
    *(f"media/juzhilin/jzl-{i}.jpg" for i in range(1, 7)),
)
RAW_DATA = {"site/data/buildings.geojson", "site/data/places.csv", "site/data/provenance.json"}


def main():
    for name in REQUIRED:
        path = ROOT / "site" / name
        if not path.is_file() or not path.stat().st_size:
            raise SystemExit(f"Missing required runtime file: {path}")
    for name in ("terrain", "geodata"):
        json.loads((ROOT / "site" / "data" / f"{name}.json").read_text())

    stamp = datetime.now().strftime("%Y%m%d-%H%M%S-%f")
    output = ROOT / "build" / "wechat-cloud" / stamp
    source = output / "source"
    source.mkdir(parents=True)
    files = [ROOT / "Dockerfile", ROOT / ".dockerignore",
             ROOT / "deploy/wechat-cloud/nginx.conf"]
    files += sorted(p for p in (ROOT / "site").rglob("*")
                    if p.is_file() and p.relative_to(ROOT).as_posix() not in RAW_DATA
                    and not any(part.startswith(".")
                                              for part in p.relative_to(ROOT).parts))
    manifest = {}
    for path in files:
        if path.is_symlink():
            raise SystemExit(f"Symlink cannot be published: {path}")
        relative = path.relative_to(ROOT)
        target = source / relative
        target.parent.mkdir(parents=True, exist_ok=True)
        shutil.copyfile(path, target)
        target.chmod(0o644)
        manifest[relative.as_posix()] = hashlib.sha256(target.read_bytes()).hexdigest()

    archive_path = output / "jiuhuashan-wechat-cloud.zip"
    with zipfile.ZipFile(archive_path, "w", zipfile.ZIP_DEFLATED) as archive:
        for name in manifest:
            archive.write(source / name, name)
    with zipfile.ZipFile(archive_path) as archive:
        assert archive.testzip() is None, "Corrupt deployment ZIP"
        assert set(archive.namelist()) == set(manifest)
        for name, digest in manifest.items():
            assert hashlib.sha256(archive.read(name)).hexdigest() == digest, name

    report = {
        "status": "package_verified_not_deployed", "port": 8080,
        "health_path": "/healthz", "source": str(source),
        "archive": str(archive_path), "files": manifest,
        "archive_sha256": hashlib.sha256(archive_path.read_bytes()).hexdigest(),
        "archive_bytes": archive_path.stat().st_size,
    }
    (output / "manifest.json").write_text(json.dumps(report, ensure_ascii=False, indent=2) + "\n")
    print(json.dumps({key: value for key, value in report.items() if key != "files"},
                     ensure_ascii=False, indent=2))


if __name__ == "__main__":
    main()
