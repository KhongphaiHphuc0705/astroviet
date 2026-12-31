"""Run on a verified fresh extract. Pillow is only needed for the WebP comparison."""
import csv
import hashlib
import sys
from io import BytesIO
from pathlib import Path

import PIL
from PIL import Image, features

here = Path(__file__).resolve().parent
root = Path(sys.argv[1])
with (here / "manifest.csv").open(encoding="utf-8") as stream:
    index = {Path(row["path"]).name: row for row in csv.DictReader(stream)}

# Four views x two themes x three widths. Only retain two new representative files.
views = ("profiles_data_0", "new_ready_1", "edit_ready_2", "charts_data_0")
keep = {"charts_data_0_light_1440", "charts_data_0_dark_320"}
samples = here / "samples"
samples.mkdir(exist_ok=True)
totals = [0, 0, 0]
records = []
for view in views:
    for theme in ("light", "dark"):
        for width in (1440, 375, 320):
            key = f"{view}_{theme}_{width}"
            stem = "m4b_after_" + key
            row = index[stem + ".png"]
            data = (root / row["path"]).read_bytes()
            if hashlib.sha256(data).hexdigest().upper() != row["sha256"]:
                raise ValueError(row["path"])
            image = Image.open(BytesIO(data)).convert("RGBA")
            exact, lossy = BytesIO(), BytesIO()
            image.save(exact, "WEBP", lossless=True, method=6, exact=True)
            image.save(lossy, "WEBP", quality=80, method=6)
            webp = exact.getvalue()
            decoded = Image.open(BytesIO(webp)).convert("RGBA")
            if decoded.size != image.size or decoded.tobytes() != image.tobytes():
                raise ValueError("RGBA mismatch " + key)
            sizes = [len(data), len(webp), len(lossy.getvalue())]
            totals = [a + b for a, b in zip(totals, sizes)]
            dest = ""
            if key in keep:
                dest = "samples/" + stem + ".webp"
                target = here / dest
                if target.exists() and target.read_bytes() != webp:
                    raise ValueError(f"Refusing to replace {dest}")
                if not target.exists():
                    target.write_bytes(webp)
            records.append([row["path"], row["sha256"], dest,
                            hashlib.sha256(webp).hexdigest().upper(), *sizes, "PASS"])

with (here / "samples.csv").open("w", newline="", encoding="utf-8") as out:
    writer = csv.writer(out, lineterminator="\n")
    writer.writerow(["png", "png_sha256", "retained_webp", "lossless_sha256",
                     "png_bytes", "lossless_bytes", "q80_bytes", "decoded_rgba"])
    writer.writerows(records)
print("PRELIMINARY", PIL.__version__, "libwebp", features.version("webp"))
print(len(records), "RGBA matched", totals, "lossless and q80 relative to PNG",
      [round(size / totals[0], 4) for size in totals[1:]])
