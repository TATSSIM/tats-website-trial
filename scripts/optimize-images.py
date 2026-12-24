"""Make phone/tablet/desktop WebP copies of every photo in public/images.

Run after adding or replacing a photo:  python scripts/optimize-images.py
lib/imageLoader.ts picks the right copy. Photos wider than 1920px are also
shrunk in place (which strips camera and location data).
"""
import json
from pathlib import Path
from PIL import Image, ImageOps

ROOT = Path(__file__).resolve().parent.parent
SRC, OUT = ROOT / "public/images", ROOT / "public/images/opt"
WIDTHS = (640, 1280, 1920)
SKIP = ("og-logo",)

OUT.mkdir(exist_ok=True)
names = []
for f in sorted([*SRC.glob("*.jpg"), *SRC.glob("team/*.jpg"), *SRC.glob("blog/*.jpg")]):
    if f.stem in SKIP or f.stem.endswith("-poster"):
        continue
    names.append("/" + f.relative_to(ROOT / "public").as_posix())
    outs = [OUT / f"{f.stem}-{w}.webp" for w in WIDTHS]
    if all(o.exists() and o.stat().st_mtime >= f.stat().st_mtime for o in outs):
        continue  # unchanged since the last run
    im = ImageOps.exif_transpose(Image.open(f)).convert("RGB")
    if im.width > 1920:
        im = im.resize((1920, round(im.height * 1920 / im.width)), Image.LANCZOS)
        im.save(f, quality=84, optimize=True, progressive=True)
    for w in WIDTHS:
        r = im if im.width <= w else im.resize((w, round(im.height * w / im.width)), Image.LANCZOS)
        r.save(OUT / f"{f.stem}-{w}.webp", quality=76, method=5)
(ROOT / "lib/optimized-images.json").write_text(json.dumps(names, indent=1) + "\n")
print(len(names), "photos")
