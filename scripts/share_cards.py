"""Make the wide picture WhatsApp and other apps show when a link to a piece is shared.

Run:  uv run --with pillow python scripts/share_cards.py   (photo-sizes.py also runs it)

For each public/photos/NAME.webp this writes public/photos/share/NAME.jpg, 1200 x 630. The
photos are tall and the preview is wide, so it finds the piece in the photo, frames it, and
carries the plain backdrop on to the sides where the photo isn't wide enough. The piece stays
in the middle, because some apps cut the preview down to a square.
"""
import pathlib
import re
from concurrent.futures import ProcessPoolExecutor

from PIL import Image, ImageChops, ImageDraw, ImageFilter

PHOTOS = pathlib.Path(__file__).resolve().parent.parent / "public" / "photos"
VARIANT = re.compile(r"-(160|480|800|1200)\.webp$")
W, H = 1200, 630


def piece_box(im: Image.Image) -> tuple[float, float, float, float]:
    """Where the piece is, as fractions of the photo: whatever differs from the plain backdrop."""
    w, h = 120, round(120 * im.height / im.width)
    small = im.resize((w, h), Image.BOX)
    # The backdrop, guessed row by row from the left and right edges of the photo.
    edges = Image.new("RGB", (2, h))
    edges.paste(small.crop((1, 0, 4, h)).resize((1, h), Image.BOX), (0, 0))
    edges.paste(small.crop((w - 4, 0, w - 1, h)).resize((1, h), Image.BOX), (1, 0))
    backdrop = edges.filter(ImageFilter.BoxBlur((0, 6))).resize((w, h), Image.BILINEAR)
    r, g, b = ImageChops.difference(small, backdrop).split()
    diff = ImageChops.lighter(ImageChops.lighter(r, g), b)
    mask = diff.point(lambda v: 255 if v > 26 else 0).filter(ImageFilter.MedianFilter(3))
    x0, y0, x1, y1 = mask.getbbox() or (0, 0, w, h)
    return x0 / w, y0 / h, x1 / w, y1 / h


def plain_sides(im: Image.Image) -> bool:
    """False for a photo filled edge to edge, where there is no backdrop to carry outwards."""
    n = im.width // 50
    sides = [im.crop((x, 0, x + n, im.height)).resize((1, 40), Image.BOX).convert("L") for x in (0, im.width - n)]
    return all(hi - lo < 60 for lo, hi in (s.getextrema() for s in sides))


def card(f: pathlib.Path) -> str:
    im = Image.open(f).convert("RGB")
    x0, y0, x1, y1 = piece_box(im)
    bw, bh = (x1 - x0) * im.width, (y1 - y0) * im.height
    # Size of the frame around the piece, in photo pixels, with some room to breathe.
    fh = min(max(bh * 1.14, bw * 1.10 * H / W), im.height)
    if not plain_sides(im):
        fh = im.width * H / W
    scale = H / fh
    photo = im.resize((round(im.width * scale), round(im.height * scale)), Image.LANCZOS)
    left = round(W / 2 - (x0 + x1) / 2 * photo.width)
    top = round(H / 2 - (y0 + y1) / 2 * photo.height)
    top = min(0, max(H - photo.height, top))
    if photo.width >= W:
        left = min(0, max(W - photo.width, left))
    strip = photo.crop((0, -top, photo.width, -top + H))
    # Behind it: the colours at each side of the photo, carried outwards.
    out = Image.new("RGB", (W, H))
    n = max(2, photo.width // 50)
    out.paste(strip.crop((0, 0, n, H)).resize((1, H), Image.BOX).resize((W, H)), (0, 0))
    middle = left + photo.width // 2
    out.paste(strip.crop((photo.width - n, 0, photo.width, H)).resize((1, H), Image.BOX).resize((W, H)), (middle, 0))
    out = out.filter(ImageFilter.GaussianBlur(10))
    # Fade the photo's side edges into it.
    fade = max(8, photo.width // 14)
    mask = Image.new("L", strip.size, 255)
    d = ImageDraw.Draw(mask)
    for i in range(fade):
        v = round(255 * i / fade)
        if left > 0:
            d.line((i, 0, i, H), fill=v)
        if left + photo.width < W:
            d.line((photo.width - 1 - i, 0, photo.width - 1 - i, H), fill=v)
    out.paste(strip, (left, 0), mask)
    out.save(PHOTOS / "share" / f"{f.stem}.jpg", "JPEG", quality=84, optimize=True, progressive=True)
    return f.stem


def make_all() -> None:
    (PHOTOS / "share").mkdir(exist_ok=True)
    files = [f for f in sorted(PHOTOS.glob("*.webp")) if not VARIANT.search(f.name) and not f.name.startswith("hero-")]
    with ProcessPoolExecutor(max_workers=4) as pool:
        done = list(pool.map(card, files))
    size = max((PHOTOS / "share" / f"{s}.jpg").stat().st_size for s in done) // 1024
    print(f"{len(done)} share pictures, the biggest {size} KB")


if __name__ == "__main__":
    make_all()
