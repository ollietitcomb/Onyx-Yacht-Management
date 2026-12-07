#!/usr/bin/env python3
"""Convert photos-raw into site WebP assets.

Prefers photos-raw/cleaned/<same-filename> when present (Apple Photos Clean Up).
Otherwise applies a soft blur over boat names, hull marketing text and builder
logos on the main subject. Equipment labels (Yamaha, Garmin, Raymarine, Yuasa,
Fusion, extinguisher copy) are left alone. Tiny background names are ignored.

Re-run after dropping cleaned files:
    python3 scripts/process-photos.py
"""

from __future__ import annotations

from pathlib import Path

from PIL import Image, ImageDraw, ImageFilter, ImageFont, ImageOps

ROOT = Path(__file__).resolve().parents[1]
RAW = ROOT / "photos-raw"
CLEANED = RAW / "cleaned"
OUT = ROOT / "public" / "images"

# Boxes are fractions of (width, height) after EXIF transpose: (l, t, r, b)
Job = dict

JOBS: list[Job] = [
    {
        "id": 57,
        "source": "FC70D834-CDFE-487F-9400-FF78002D5131.jpeg",
        "output": "hero-yacht.webp",
        "max_width": 2400,
        "crop": (0.0, 0.40, 1.0, 0.82),
        "blurs": [
            {"box": (0.56, 0.66, 0.80, 0.76), "what": "UKKO on bow"},
        ],
        "alt": "Motor yacht on a marina berth in late sun",
    },
    {
        "id": 22,
        "source": "7F46592F-A9B9-4851-95B7-C82FEB731409_1_105_c.jpeg",
        "output": "service-technical.webp",
        "max_width": 1200,
        "blurs": [
            {"box": (0.06, 0.04, 0.40, 0.18), "what": "SAX on neighbouring hull"},
            {"box": (0.42, 0.06, 0.92, 0.22), "what": "SAXDOR on neighbouring hull"},
            {"box": (0.55, 0.00, 0.98, 0.08), "what": "Ophelia of Hythe on transom"},
        ],
        "alt": "Twin outboards on a coastal motor yacht during a yard visit",
    },
    {
        "id": 16,
        "source": "5EE2C9B7-6380-4B06-8B99-3705BADD78E7_1_105_c.jpeg",
        "output": "service-operational.webp",
        "max_width": 1200,
        "blurs": [],
        "alt": "Battery bank photographed during a vessel check",
    },
    {
        "id": 8,
        "source": "2E301FE8-B586-4097-A036-DD15D0D0D76D_1_105_c.jpeg",
        "output": "service-crew.webp",
        "max_width": 1200,
        "blurs": [
            {"box": (0.12, 0.60, 0.42, 0.70), "what": "UKKO on bow"},
            {"box": (0.00, 0.36, 0.18, 0.46), "what": "Portofino on neighbouring hull"},
        ],
        "alt": "Motor yacht alongside a marina pontoon, ready to go",
    },
    {
        "id": 35,
        "source": "A8FDF0C9-D7E1-4087-B8F8-DD6AD23E0FCF_1_105_c.jpeg",
        "output": "service-logistics.webp",
        "max_width": 1200,
        "blurs": [
            {"box": (0.48, 0.46, 0.74, 0.55), "what": "TT Hibernia on bow"},
            {"box": (0.26, 0.08, 0.54, 0.18), "what": "DRY STACK on hoist"},
        ],
        "alt": "Motor yacht in a travel hoist above a South Coast marina",
    },
    {
        "id": 51,
        "source": "E0AA5455-DD40-4EEE-B802-979B621DD786_1_105_c.jpeg",
        "output": "service-charter.webp",
        "max_width": 1200,
        "blurs": [],
        "alt": "Dark-hulled motor yacht alongside in a marina",
    },
    {
        "id": 25,
        "source": "86354A56-5EF3-479E-90A2-E52B518A16F0_1_105_c.jpeg",
        "output": "service-advisory.webp",
        "max_width": 1200,
        "blurs": [
            {"box": (0.18, 0.54, 0.50, 0.63), "what": "Qudos II on transom"},
        ],
        "alt": "Motor yacht on her berth between marina pontoons",
    },
    {
        "id": 14,
        "source": "5914C559-096C-4069-810B-990DD635C648_1_105_c.jpeg",
        "output": "report-galley.webp",
        "max_width": 1200,
        "blurs": [],
        "alt": "Galley sink and hob photographed on a vessel check",
    },
    {
        "id": 16,
        "source": "5EE2C9B7-6380-4B06-8B99-3705BADD78E7_1_105_c.jpeg",
        "output": "report-electrics.webp",
        "max_width": 1200,
        "blurs": [],
        "alt": "12V batteries photographed during a vessel check",
    },
    {
        "id": 58,
        "source": "FE6BF301-E710-45C4-B0EE-A596890F1047_4_5005_c.jpeg",
        "output": "report-sample.webp",
        "max_width": 1200,
        "blurs": [],
        "alt": "Fluid sample taken during a vessel check on the pontoon",
    },
    {
        "id": 26,
        "source": "86C9BF93-7630-47AE-8705-C3B83336F177_1_105_c.jpeg",
        "output": "band-hoist.webp",
        "max_width": 1200,
        "crop": (0.0, 0.08, 1.0, 0.72),
        "blurs": [
            {"box": (0.38, 0.24, 0.54, 0.32), "what": "DRY STACK on hoist"},
            {"box": (0.50, 0.40, 0.68, 0.50), "what": "TT Hibernia on bow"},
        ],
        "alt": "Pontoon leading to a yacht in a travel hoist",
    },
    {
        "id": 2,
        "source": "0C2D6491-9EED-4053-B954-090E134D152E_1_105_c.jpeg",
        "output": "band-pontoon.webp",
        "max_width": 1200,
        "blurs": [
            {"box": (0.38, 0.52, 0.82, 0.66), "what": "AXOPAR on hull"},
            {"box": (0.16, 0.26, 0.42, 0.38), "what": "QUARKEN on neighbouring hull"},
        ],
        "alt": "Day boat alongside a wooden marina pontoon",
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


def load_source(filename: str) -> tuple[Image.Image, Path, bool]:
    cleaned = CLEANED / filename
    original = RAW / filename
    path = cleaned if cleaned.exists() else original
    if not path.exists():
        raise FileNotFoundError(path)
    image = ImageOps.exif_transpose(Image.open(path)).convert("RGB")
    return image, path, cleaned.exists()


def blur_region(image: Image.Image, box: tuple[int, int, int, int], radius: int = 22) -> None:
    l, t, r, b = box
    if r - l < 4 or b - t < 4:
        return
    region = image.crop((l, t, r, b)).filter(ImageFilter.GaussianBlur(radius=radius))
    image.paste(region, (l, t))


def resize_max_width(image: Image.Image, max_width: int) -> Image.Image:
    w, h = image.size
    if w <= max_width:
        return image
    nh = int(h * (max_width / w))
    return image.resize((max_width, nh), Image.Resampling.LANCZOS)


def write_webp(image: Image.Image, dest: Path) -> None:
    dest.parent.mkdir(parents=True, exist_ok=True)
    # Strip EXIF/GPS by saving a new image with no exif payload.
    clean = Image.new("RGB", image.size)
    clean.paste(image)
    clean.save(dest, "WEBP", quality=82, method=6, exact=True)


def write_founder_placeholder() -> None:
    dest = OUT / "founder.jpg"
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
    image, path, from_cleaned = load_source(job["source"])

    used_blur = False
    if from_cleaned:
        status = "cleaned"
    else:
        status = "original"
        for blur in job.get("blurs", []):
            blur_region(image, frac_box(image.size, blur["box"]))
            used_blur = True
        if used_blur:
            status = "blur-fallback"

    if job.get("crop"):
        image = image.crop(frac_box(image.size, job["crop"]))

    image = resize_max_width(image, job["max_width"])
    dest = OUT / job["output"]
    write_webp(image, dest)
    print(
        f"{job['output']:28}  {image.size[0]}x{image.size[1]}  {status:14}  from {path.name}"
    )
    return status


def main() -> None:
    OUT.mkdir(parents=True, exist_ok=True)
    CLEANED.mkdir(parents=True, exist_ok=True)
    print(f"cleaned dir: {CLEANED} (drop Apple Photos Clean Up files here, same filenames)\n")
    fallbacks: list[str] = []
    for job in JOBS:
        status = process(job)
        if status == "blur-fallback":
            fallbacks.append(f"{job['output']} ({', '.join(b['what'] for b in job['blurs'])})")
    write_founder_placeholder()
    print("\nBlur fallback still in use:")
    if fallbacks:
        for item in fallbacks:
            print(f"  - {item}")
    else:
        print("  none")


if __name__ == "__main__":
    main()
