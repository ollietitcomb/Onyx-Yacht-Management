#!/usr/bin/env python3
"""Convert photos-raw into site WebP assets.

Prefers photos-raw/cleaned/<same-filename> when present.
Crops names and hull logos out of frame. No blur.

Re-run after dropping cleaned files:
    python3 scripts/process-photos.py
"""

from __future__ import annotations

import shutil
from pathlib import Path

from PIL import Image, ImageDraw, ImageFont, ImageOps

ROOT = Path(__file__).resolve().parents[1]
RAW = ROOT / "photos-raw"
CLEANED = RAW / "cleaned"
OUT = ROOT / "public" / "images"
PHOTOS_ORIG = (
    Path.home() / "Pictures" / "Photos Library.photoslibrary" / "originals"
)

Job = dict

# Crops are fractions of (width, height) after EXIF transpose: (l, t, r, b)
JOBS: list[Job] = [
    {
        "id": 51,
        "source": "E0AA5455-DD40-4EEE-B802-979B621DD786_1_105_c.jpeg",
        "output": "hero-yacht.webp",
        "max_width": 2400,
        "alt": "Dark-hulled motor yacht alongside in a marina",
    },
    {
        "id": 22,
        "source": "7F46592F-A9B9-4851-95B7-C82FEB731409_1_105_c.jpeg",
        "output": "service-technical.webp",
        "max_width": 1200,
        "crop": (0.0, 0.28, 1.0, 1.0),
        "alt": "Twin outboards on a coastal motor yacht during a yard visit",
    },
    {
        "id": 16,
        "source": "5EE2C9B7-6380-4B06-8B99-3705BADD78E7_1_105_c.jpeg",
        "output": "service-operational.webp",
        "max_width": 1200,
        "alt": "Battery bank photographed during a vessel check",
    },
    {
        "id": 8,
        "source": "2E301FE8-B586-4097-A036-DD15D0D0D76D_1_105_c.jpeg",
        "output": "page-about.jpg",
        "max_width": 2400,
        "crop": (0.18, 0.22, 1.00, 0.56),
        "alt": "Motor yacht alongside a marina pontoon",
    },
    {
        "id": 35,
        "source": "A8FDF0C9-D7E1-4087-B8F8-DD6AD23E0FCF_1_105_c.jpeg",
        "output": "service-logistics.webp",
        "max_width": 1200,
        "crop": (0.0, 0.22, 0.50, 0.78),
        "alt": "Motor yacht in a travel hoist above a South Coast marina",
    },
    {
        "id": 57,
        "source": "FC70D834-CDFE-487F-9400-FF78002D5131.jpeg",
        "output": "page-services.jpg",
        "max_width": 2400,
        "crop": (0.00, 0.38, 0.58, 0.62),
        "alt": "Motor boats on marina berths",
    },
    {
        "id": 25,
        "source": "89BC1C47-9AEB-4862-998E-3D987578D05E_1_105_c.jpeg",
        "output": "page-contact.jpg",
        "max_width": 2400,
        "crop": (0.44, 0.36, 1.00, 0.58),
        "alt": "Motor yacht on her berth between marina pontoons",
    },
    {
        "id": 14,
        "source": "5914C559-096C-4069-810B-990DD635C648_1_105_c.jpeg",
        "output": "report-galley.webp",
        "max_width": 1200,
        "alt": "Galley sink and hob photographed on a vessel check",
    },
    {
        "id": 40,
        "source": "B4AC6313-41ED-43C8-9FE8-A94AD22AB41C_1_105_c.jpeg",
        "output": "report-yard.webp",
        "max_width": 1200,
        "crop": (0.0, 0.18, 0.92, 0.72),
        "alt": "Motor yacht on the hard during a yard visit",
    },
    {
        "id": 15,
        "source": "5DC0E1F5-A73C-450B-B26B-A715C743D4A2_1_105_c.jpeg",
        "output": "report-covers.webp",
        "max_width": 1200,
        "crop": (0.15, 0.42, 1.0, 1.0),
        "alt": "Cockpit covers on during a vessel check",
    },
    {
        "id": 26,
        "source": "86C9BF93-7630-47AE-8705-C3B83336F177_1_105_c.jpeg",
        "output": "band-hoist.webp",
        "max_width": 1200,
        "crop": (0.0, 0.48, 1.0, 0.92),
        "alt": "Pontoon leading to a yacht in a travel hoist",
    },
    {
        "id": 2,
        "source": "0C2D6491-9EED-4053-B954-090E134D152E_1_105_c.jpeg",
        "output": "band-pontoon.webp",
        "max_width": 1200,
        "crop": (0.0, 0.0, 0.42, 0.72),
        "alt": "Outboard and pontoon at a South Coast marina",
    },
    {
        "id": "report-3137",
        "source": "IMG_3137.JPG",
        "output": "report-berth.webp",
        "max_width": 1200,
        "crop": (0.36, 0.16, 0.98, 0.64),
        "alt": "Cockpit and berth photographed during a visit",
    },
    {
        "id": "report-3138",
        "source": "IMG_3138.JPG",
        "output": "report-engine.webp",
        "max_width": 1200,
        "crop": (0.32, 0.26, 1.00, 0.74),
        "alt": "Outboard photographed during a visit",
    },
    {
        "id": "report-3143",
        "source": "IMG_3143.JPG",
        "output": "report-helm.webp",
        "max_width": 1200,
        "crop": (0.00, 0.14, 0.68, 0.82),
        "alt": "Helm screens on and keys in the cup during a visit",
    },
    {
        "id": "look-3797",
        "source": "IMG_3797.JPG",
        "output": "look-after-checks.webp",
        "max_width": 1200,
        "crop": (0.00, 0.28, 1.00, 0.72),
        "alt": "Twin outboards photographed during an engine run",
    },
    {
        "id": "look-2426",
        "source": "IMG_2426.JPG",
        "output": "look-after-valet.webp",
        "max_width": 1200,
        "crop": (0.00, 0.34, 1.00, 0.78),
        "alt": "Hull in soap, with wash and bucket on the pontoon",
    },
    {
        "id": "look-0155",
        "source": "IMG_0155.JPG",
        "output": "look-after-yard.webp",
        "max_width": 1200,
        "crop": (0.00, 0.02, 1.00, 0.44),
        "alt": "Motor boat in a travel hoist during yard work",
    },
    {
        "id": "look-9715",
        "source": "IMG_9715_still.jpg",
        "output": "look-after-moves.webp",
        "max_width": 1200,
        "crop": (0.00, 0.12, 1.00, 0.58),
        "alt": "At the helm on passage, looking out to sea",
    },
]


def frac_box(size: tuple[int, int], box: tuple[float, float, float, float]) -> tuple[int, int, int, int]:
    w, h = size
    l, t, r, b = box
    return (
        max(0, int(l * w)),
        max(0, int(t * h)),
        min(w, int(r * w)),
        min(h, int(b * h)),
    )


def find_original(filename: str) -> Path:
    candidates = [
        RAW / filename,
        RAW / "Photo report" / filename,
        RAW / "What we look after" / filename,
    ]
    for path in candidates:
        if path.exists():
            return path
    raise FileNotFoundError(filename)


def photos_uuid(filename: str) -> str | None:
    stem = filename.split("_", 1)[0]
    stem = Path(stem).stem
    if len(stem) >= 36:
        return stem[:36]
    return None


def find_photos_original(filename: str) -> Path | None:
    uuid = photos_uuid(filename)
    if not uuid or not PHOTOS_ORIG.exists():
        return None
    folders = [PHOTOS_ORIG / uuid[0].upper(), PHOTOS_ORIG / uuid[0]]
    for folder in folders:
        if not folder.exists():
            continue
        for ext in (".jpeg", ".jpg", ".JPG", ".JPEG"):
            path = folder / f"{uuid}{ext}"
            if path.exists() and path.stat().st_size > 500_000:
                return path
    return None


def load_source(filename: str) -> tuple[Image.Image, Path, str]:
    cleaned = CLEANED / filename
    if cleaned.exists():
        path = cleaned
        status = "cleaned"
    else:
        photos_orig = find_photos_original(filename)
        if photos_orig is not None:
            CLEANED.mkdir(parents=True, exist_ok=True)
            shutil.copy2(photos_orig, cleaned)
            path = cleaned
            status = "photos-original"
        else:
            path = find_original(filename)
            status = "original"
    image = ImageOps.exif_transpose(Image.open(path)).convert("RGB")
    return image, path, status


def resize_max_width(image: Image.Image, max_width: int) -> Image.Image:
    w, h = image.size
    if w <= max_width:
        return image
    nh = int(h * (max_width / w))
    return image.resize((max_width, nh), Image.Resampling.LANCZOS)


def write_image(image: Image.Image, dest: Path) -> None:
    dest.parent.mkdir(parents=True, exist_ok=True)
    clean = Image.new("RGB", image.size)
    clean.paste(image)
    if dest.suffix.lower() in {'.jpg', '.jpeg'}:
        clean.save(dest, "JPEG", quality=88, optimize=True, subsampling=0)
    else:
        clean.save(dest, "WEBP", quality=82, method=6)


def write_founder_placeholder() -> None:
    dest = OUT / "founder.jpg"
    if dest.exists():
        return
    image = Image.new("RGB", (1200, 1500), (28, 28, 28))
    draw = ImageDraw.Draw(image)
    text = "TODO: founder photograph"
    try:
        font = ImageFont.truetype("/Library/Fonts/Arial.ttf", 36)
    except OSError:
        font = ImageFont.load_default()
    bbox = draw.textbbox((0, 0), text, font=font)
    tw, th = bbox[2] - bbox[0], bbox[3] - bbox[1]
    draw.text(((1200 - tw) / 2, (1500 - th) / 2), text, fill=(180, 180, 180), font=font)
    image.save(dest, "JPEG", quality=85)
    print(f"wrote {dest.relative_to(ROOT)}  (placeholder)")


def process(job: Job) -> str:
    image, path, status = load_source(job["source"])

    if job.get("crop"):
        image = image.crop(frac_box(image.size, job["crop"]))
    if job.get("flip_x"):
        image = ImageOps.mirror(image)

    image = resize_max_width(image, job["max_width"])
    dest = OUT / job["output"]
    write_image(image, dest)
    print(
        f"{job['output']:28}  {image.size[0]}x{image.size[1]}  {status:14}  from {path.name}"
    )
    return status


def main() -> None:
    OUT.mkdir(parents=True, exist_ok=True)
    CLEANED.mkdir(parents=True, exist_ok=True)
    sources = [job["source"] for job in JOBS]
    dupes = [s for s in sources if sources.count(s) > 1]
    if dupes:
        raise SystemExit(f"duplicate sources: {sorted(set(dupes))}")

    print(f"cleaned dir: {CLEANED} (drop Apple Photos Clean Up files here, same filenames)\n")
    for job in JOBS:
        process(job)
    write_founder_placeholder()

    stale = [
        OUT / "report-electrics.webp",
        OUT / "report-sample.webp",
        OUT / "report-clip.jpg",
        OUT / "report-clip.webp",
        OUT / "report-helm.jpg",
        OUT / "report-berth.jpg",
        OUT / "look-after-checks.jpg",
        OUT / "look-after-valet.jpg",
        OUT / "look-after-yard.jpg",
        OUT / "look-after-moves.jpg",
        OUT / "service-crew.webp",
        OUT / "service-charter.webp",
        OUT / "service-advisory.webp",
    ]
    for path in stale:
        if path.exists():
            path.unlink()
            print(f"removed {path.relative_to(ROOT)}")


if __name__ == "__main__":
    main()
