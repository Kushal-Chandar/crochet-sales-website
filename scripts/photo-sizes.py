"""Make the smaller and AVIF copies of every catalogue photo so phones download less.

Run:  uv run --with pillow python scripts/photo-sizes.py

For each public/photos/NAME.webp (the full-size web copy, up to 2000 px on its long side,
shown in the photo viewer) this writes
  NAME.avif                        same size, about half the download of the WebP
  NAME-160 / NAME-480 / NAME-800 / NAME-1200  (.webp and .avif) when the photo is wider than
                                   that, for the cards (160 is for the small thumbnails)
and records every width in src/data/photo-widths.ts for the site to build `srcset` from.
Where the full-size original is in originals/ (same shape and at least as wide), copies are
made from it, which looks a little cleaner than shrinking an already compressed file. When the
web copy is bigger than the original (an upscaled photo), the web copy is used and left as it is. Re-run after adding or
replacing a photo. It also makes the link preview pictures (see share_cards.py).
"""
import pathlib
import re

from PIL import Image

import share_cards

ROOT = pathlib.Path(__file__).resolve().parent.parent
PHOTOS = ROOT / "public" / "photos"
OUT = ROOT / "src" / "data" / "photo-widths.ts"
STEPS = (160, 480, 800, 1200)
VARIANT = re.compile(r"-(160|480|800|1200)\.(webp|avif)$")
WEBP_QUALITY = 80
AVIF_QUALITY = 55


def source(f: pathlib.Path) -> tuple[Image.Image, bool]:
    """The image to make copies from, and whether it is a separate original (not the web copy itself)."""
    web = Image.open(f)
    web.load()
    orig = next(iter((ROOT / "originals").glob(f.stem + ".*")), None)
    if orig:
        o = Image.open(orig)
        if o.width >= web.width and abs(o.width / o.height - web.width / web.height) < 0.01:
            return o.convert("RGB"), True
    return web.convert("RGB"), False


def save(im: Image.Image, stem: str, width: int, keep_webp: bool) -> None:
    h = round(im.height * width / im.width)
    sized = im if im.size == (width, h) else im.resize((width, h), Image.LANCZOS)
    if keep_webp:
        sized.save(PHOTOS / f"{stem}.webp", "WEBP", quality=WEBP_QUALITY, method=6)
    sized.save(PHOTOS / f"{stem}.avif", "AVIF", quality=AVIF_QUALITY, speed=5)


widths: dict[str, list[int]] = {}
for f in sorted(PHOTOS.glob("*.webp")):
    if VARIANT.search(f.name) or f.name.startswith("hero-"):
        continue
    full_w = Image.open(f).width
    im, from_original = source(f)
    have = []
    for step in STEPS:
        if full_w > step * 1.2:  # not worth a copy that is almost the same size
            save(im, f"{f.stem}-{step}", step, True)
            have.append(step)
        else:
            for ext in ("webp", "avif"):
                (PHOTOS / f"{f.stem}-{step}.{ext}").unlink(missing_ok=True)
    # Re-saving the web copy from itself would lose a little quality on every run, so it is
    # only rewritten when a separate original is the source.
    save(im, f.stem, full_w, from_original)
    widths[f.name] = have + [full_w]

body = ",\n".join(f'  "{k}": {v}' for k, v in widths.items())
OUT.write_text("// Made by scripts/photo-sizes.py. Do not edit by hand.\nexport const PHOTO_WIDTHS: Record<string, number[]> = {\n" + body + ",\n}\n")


def total(pattern: str) -> int:
    return sum(p.stat().st_size for p in PHOTOS.glob(pattern) if not p.name.startswith("hero-")) // 1024


print(f"{len(widths)} photos | WebP {total('*.webp')} KB, AVIF {total('*.avif')} KB (all sizes)")
if __name__ == "__main__":
    share_cards.make_all()
