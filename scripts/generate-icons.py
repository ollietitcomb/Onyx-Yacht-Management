#!/usr/bin/env python3
"""Build favicon and manifest icons from the ONYX logomark sources.

C (solid O)  -> favicon.ico at 16 and 32
A (beveled O) -> apple-touch 180, icon-192, icon-512
"""

from __future__ import annotations

from pathlib import Path

from PIL import Image, ImageOps

ROOT = Path(__file__).resolve().parents[1]
APP = ROOT / "app"
PUBLIC = ROOT / "public"

TIF_A = Path(
    "/Users/ollietitcomb/Desktop/ONYX/ALL/Photos and Artwork/"
    "ONYX_Black on White/ONYX_Logomark_CMYK.tif"
)
PNG_C = Path(
    "/Users/ollietitcomb/Desktop/ONYX/ALL/Photos and Artwork/"
    "logo variations/ONYX_Logomark_CMYK_BLACK_THICK.png"
)

WHITE = (255, 255, 255)
INK = (17, 17, 17)


def fit_square(im: Image.Image, size: int, pad_frac: float, bg: tuple[int, int, int] = WHITE) -> Image.Image:
    if im.mode != "RGB":
        im = im.convert("RGB")
    grey = im.convert("L")
    mask = ImageOps.invert(grey).point(lambda p: 255 if p > 12 else 0)
    bbox = mask.getbbox()
    if bbox:
        im = im.crop(bbox)
    w, h = im.size
    inner = max(1, int(size * (1 - 2 * pad_frac)))
    scale = inner / max(w, h)
    nw, nh = max(1, int(w * scale)), max(1, int(h * scale))
    resized = im.resize((nw, nh), Image.Resampling.LANCZOS)
    canvas = Image.new("RGB", (size, size), bg)
    canvas.paste(resized, ((size - nw) // 2, (size - nh) // 2))
    return canvas


def crop_beveled_o() -> Image.Image:
    tif = Image.open(TIF_A).convert("RGB")
    w, h = tif.size
    # Tuned crop of the O from ONYX_Black on White (high-res TIF).
    return tif.crop((int(0.145 * w), int(0.215 * h), int(0.350 * w), int(0.645 * h)))


def crop_solid_o() -> Image.Image:
    png = Image.open(PNG_C).convert("RGBA")
    pw, ph = png.size
    region = png.crop((0, 0, int(pw * 0.32), int(ph * 0.78)))
    base = Image.new("RGBA", region.size, (*WHITE, 255))
    comp = Image.alpha_composite(base, region).convert("RGB")
    grey = comp.convert("L")
    rw, rh = comp.size
    gap_x = rw
    for x in range(int(rw * 0.45), rw):
        col = [grey.getpixel((x, y)) for y in range(0, rh, 3)]
        if sum(col) / len(col) > 248:
            gap_x = x
            break
    cut = comp.crop((0, 0, gap_x, rh))
    return cut


def flatten_ink(im: Image.Image) -> Image.Image:
    """Snap near-black mark pixels to site ink on white."""
    grey = im.convert("L")
    out = Image.new("RGB", im.size, WHITE)
    ink = Image.new("RGB", im.size, INK)
    mask = grey.point(lambda p: 0 if p > 230 else 255)
    out.paste(ink, mask=mask)
    return out


def main() -> None:
    if not TIF_A.exists():
        raise FileNotFoundError(TIF_A)
    if not PNG_C.exists():
        raise FileNotFoundError(PNG_C)

    APP.mkdir(parents=True, exist_ok=True)
    PUBLIC.mkdir(parents=True, exist_ok=True)

    solid = flatten_ink(crop_solid_o())
    beveled = crop_beveled_o()

    fav32 = fit_square(solid, 32, 0.12)
    ico_path = APP / "favicon.ico"
    fav32.save(ico_path, format="ICO", sizes=[(16, 16), (32, 32)])
    print(f"wrote {ico_path.relative_to(ROOT)}  16+32  (solid O)")

    apple = fit_square(beveled, 180, 0.16)
    apple_path = APP / "apple-icon.png"
    apple.save(apple_path, "PNG", optimize=True)
    print(f"wrote {apple_path.relative_to(ROOT)}  180x180  (beveled O)")

    for size, name in ((192, "icon-192.png"), (512, "icon-512.png")):
        dest = PUBLIC / name
        fit_square(beveled, size, 0.16).save(dest, "PNG", optimize=True)
        print(f"wrote {dest.relative_to(ROOT)}  {size}x{size}  (beveled O)")


if __name__ == "__main__":
    main()
