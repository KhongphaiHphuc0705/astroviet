"""Check a restored G-D v2 package against the Git LF manifest and decoded samples."""
import csv
import hashlib
import sys
from pathlib import Path
from zipfile import ZipFile
from io import BytesIO
from PIL import Image

root = Path(__file__).resolve().parent
archive = Path(sys.argv[1])
def digest(data):
    return hashlib.sha256(data).hexdigest().upper()

def check(value, label):
    if not value:
        raise ValueError(label)

sha = digest(archive.read_bytes())
check(sha == '65088506E7E795DBF5BF6DB7524B5043633FA75B03764A8419EE5800B8205E79', 'archive')
with ZipFile(archive) as z:
    manifest = z.read("manifest.csv")
    check(manifest == (root / "manifest.csv").read_text(encoding="utf-8").encode(), "manifest")
    rows = list(csv.DictReader(manifest.decode().splitlines()))
    check(len({r["path"] for r in rows}) == len(rows) == 70, "count")
    check(sorted(z.namelist()) == sorted(["manifest.csv"] + [r["path"] for r in rows]), "entries")
    for row in rows:
        data = z.read(row["path"])
        check(digest(data) == row["sha256"] and len(data) == int(row["bytes"]), row["path"])
        check(int(row["scrollWidth"]) <= int(row["innerWidth"]), "overflow")
    with (root / "samples.csv").open(encoding="utf-8") as f:
        samples = list(csv.DictReader(f))
    check(len(samples) == 5, "samples")
    for row in samples:
        src = z.read(row["png"])
        dst = (root / row["retained_webp"]).read_bytes()
        check(digest(src) == row["png_sha256"] and digest(dst) == row["lossless_sha256"], "sample sha")
        left, right = (Image.open(BytesIO(raw)).convert("RGBA") for raw in (src, dst))
        check(left.size == right.size and left.tobytes() == right.tobytes(), "pixels")
    print(f"PASS {archive.name} ZIP {sha} ({archive.stat().st_size} bytes) manifest {digest(manifest)} "
          f"{len(rows)}/70 PNGs ({sum(int(r['bytes']) for r in rows)} bytes) {len(samples)}/5 RGBA")
