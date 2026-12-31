"""Audit captured W09 samples. Run with the before and after capture directories."""
import csv
import hashlib
import json
import math
import re
import sys
from pathlib import Path
from PIL import Image

dest = Path(__file__).parent
before, after = map(Path, sys.argv[1:])
samples = dest / "samples"
samples.mkdir(exist_ok=True)


def digest(p):
    return hashlib.sha256(p.read_bytes()).hexdigest().upper()


def luminance(rgb):
    c = [v / 255 for v in rgb]
    r, g, b = [v / 12.92 if v <= .04045 else ((v+.055)/1.055)**2.4 for v in c]
    return .2126*r + .7152*g + .0722*b


def contrast(fg, bg):
    a, b = sorted((luminance(fg), luminance(bg)))
    return (b + .05) / (a + .05)


def table(name, rows):
    with (dest / name).open("w", encoding="utf8", newline="") as f:
        writer = csv.DictWriter(f, fieldnames=list(rows[0]), lineterminator="\n")
        writer.writeheader()
        writer.writerows(rows)


ratios, manifest, layout = [], [], []
for phase, folder, expected in [("before", before, 12), ("after", after, 42)]:
    results = json.loads((folder / "measure.json").read_text())
    assert len(results) == expected
    for item in results:
        theme, width, mode = item["theme"], item["width"], item["mode"]
        png = folder / item["name"]
        sample = ""
        if phase == "after" and (width, theme, mode) in [
                (1440,"dark","ready"), (375,"light","ready"), (320,"light","invalid-data")]:
            webp = samples / (f"after_{mode}_{theme}_{width}.webp")
            with Image.open(png) as im:
                im.save(webp, "WEBP", lossless=True, exact=True, method=6)
                with Image.open(webp) as decoded:
                    assert decoded.size == im.size
                    assert decoded.convert("RGBA").tobytes() == im.convert("RGBA").tobytes()
            sample = "samples/" + webp.name
        manifest.append(dict(phase=phase, route="/app/charts/:chartId", state=mode,
                             step=0, theme=theme, width=width, height=item["height"],
                             fixture="chartFull/derived" if mode!="noHouses" else "chartNoHouses",
                             baseSHA="656fa8d44c18280eed8fdc9219954d253f966468",
                             source="HEAD" if phase=="before" else "source.csv",
                             path=folder.name+"/"+png.name, bytes=png.stat().st_size,
                             sha256=digest(png), scrollWidth=item["scroll"], innerWidth=width,
                             sample=sample, sampleSHA256=digest(webp) if sample else "",
                             sampleBytes=webp.stat().st_size if sample else "",
                             pixelCheck="PASS" if sample else ""))
        layout.append({k: item.get(k) for k in (
            "name","theme","width","height","mode","scroll","rows","frameY","wheelY",
            "focus","headingWidth","backHeight","overflow","gradient",
            "titleGap","titleCenterDelta","engineRightGap")})
        if phase == "before":
            continue
        assert item["scroll"] <= width and not item["overflow"] and item["gradient"]
        if mode != "loading":
            assert item["focus"] and item["underline"] == "underline"
        bg = Image.open(folder / ("bg-" + png.name)).convert("RGB")
        colors = item["colors"]
        if item["focus"]:
            colors["focus"] = [item["ring"], *colors["heading"][1:]]
        for key, (fg, px, x, y, w, h) in colors.items():
            # Sample the interior of the rounded link, excluding the outer corners.
            inset = 10 if key == "back" else 0
            area = (math.ceil(x+inset), math.ceil(y), math.floor(x+w-inset), math.floor(y+h))
            assert area[2] <= width and area[3] <= item["height"] and min(area) >= 0
            rgb = tuple(map(int, re.findall(r"\d+", fg)))
            possibles = bg.crop(area).getcolors(1000000)
            worst = min((contrast(rgb, color), color) for _, color in possibles)
            threshold = 3 if key=="focus" or float(px[:-2]) >=24 else 4.5
            ratios.append(dict(file=png.name, key=key, size=px, foreground=fg,
                               background=worst[1], ratio=round(worst[0],3),
                               threshold=threshold, passed=worst[0]>=threshold))
table("manifest.csv",manifest)
table("geometry.csv",layout)
table("contrast.csv",ratios)
for key in sorted({r["key"] for r in ratios}):
    print(key, min(r["ratio"] for r in ratios if r["key"] == key))
print(len(ratios), "measurements",sum(r["passed"] for r in ratios),"passed")
assert all(r["passed"] for r in ratios)
