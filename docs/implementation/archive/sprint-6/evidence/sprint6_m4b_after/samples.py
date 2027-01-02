"""Generate lossless WebP representative samples for G-D / M4b after and verify RGBA parity."""
import csv
import hashlib
from io import BytesIO
from pathlib import Path

import PIL
from PIL import Image, features

here = Path(__file__).resolve().parent
originals = here / "originals"
samples_dir = here / "samples"
samples_dir.mkdir(exist_ok=True)

keep = {
    "m4b_after_settings_default_0_dark_1440.png",
    "m4b_after_kb_default_0_dark_1440.png",
    "m4b_after_article_ready_0_light_1440.png",
    "m4b_after_privacy_default_0_dark_1440.png",
    "m4b_after_404_default_0_dark_1440.png",
}

with (here / "manifest.csv").open(encoding="utf-8") as stream:
    rows = list(csv.DictReader(stream))

records = []
for row in rows:
    name = Path(row["path"]).name
    if name not in keep:
        continue
    png_path = originals / name
    data = png_path.read_bytes()
    if hashlib.sha256(data).hexdigest().upper() != row["sha256"]:
        raise ValueError(f"SHA256 mismatch for {name}")
    image = Image.open(BytesIO(data)).convert("RGBA")
    buf = BytesIO()
    image.save(buf, "WEBP", lossless=True, method=6, exact=True)
    webp = buf.getvalue()
    decoded = Image.open(BytesIO(webp)).convert("RGBA")
    if decoded.size != image.size or decoded.tobytes() != image.tobytes():
        raise ValueError(f"RGBA mismatch for {name}")
    dest = "samples/" + Path(name).stem + ".webp"
    (here / dest).write_bytes(webp)
    records.append([
        row["path"],
        row["sha256"],
        dest,
        hashlib.sha256(webp).hexdigest().upper(),
        len(data),
        len(webp),
        "PASS",
    ])

with (here / "samples.csv").open("w", newline="", encoding="utf-8") as out:
    writer = csv.writer(out, lineterminator="\n")
    writer.writerow(["png", "png_sha256", "retained_webp", "lossless_sha256", "png_bytes", "lossless_bytes", "decoded_rgba"])
    writer.writerows(records)

print("PIL", PIL.__version__, "libwebp", features.version("webp"), "verified", len(records), "RGBA exact samples")
