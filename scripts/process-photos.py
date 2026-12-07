#!/usr/bin/env python3
"""Convert photos-raw into site WebP assets.

Prefers photos-raw/cleaned/<same-filename> when present.
Crops names and hull logos out of frame. No blur.

Re-run after dropping cleaned files:
    python3 scripts/process-photos.py
"""

from __future__ import annotations

from pathlib import Path

from PIL import Image, ImageDraw, ImageFont, ImageOps

ROOT = Path(__file__).resolve().parents[1]
RAW = ROOT / "photos-raw"
CLEANED = RAW / "cleaned"
OUT = ROOT / "public" / "images"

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
        "output": "service-crew.webp",
        "max_width": 1200,
        "crop": (0.20, 0.22, 1.0, 0.56),
        "alt": "Motor yacht alongside a marina pontoon, ready to go",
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
        "output": "service-charter.webp",
        "max_width": 1200,
        "crop": (0.02, 0.34, 0.58, 0.70),
        "alt": "Motor yacht on a marina berth, ready between trips",
    },
    {
        "id": 25,
        "source": "86354A56-5EF3-479E-90A2-E52B518A16F0_1_105_c.jpeg",
        "output": "service-advisory.webp",
        "max_width": 1200,
        "crop": (0.42, 0.22, 1.0, 0.78),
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
        "id": 42,
        "source": "B98A8E5F-76C7-4E7F-A691-5C19B8C09D5B_1_105_c.jpeg",
        "output": "report-clip.jpg",
        "max_width": 1200,
        "crop": (0.28, 0.22, 0.88, 0.58),
        "alt": "Cover clip photographed on a vessel check",
    },
    {
        "id": 48,
        "source": "D544EE92-341C-4C41-B657-A7C092171EF1_1_105_c.jpeg",
        "output": "report-helm.jpg",
        "max_width": 1200,
        "crop": (0.0, 0.22, 1.0, 0.56),
        "alt": "View forward from the helm during a visit",
    },
    {
        "id": 45,
        "source": "C9783D0C-FDF7-4C64-A4E0-86331C7B113E_1_105_c.jpeg",
        "output": "report-berth.jpg",
        "max_width": 1200,
        "crop": (0.0, 0.22, 1.0, 0.70),
        "alt": "Bow, lines and fenders photographed on a visit",
    },
    {
        "id": 11,
        "source": "4EE5E335-E242-43CA-B16B-77ED29843D43_1_105_c.jpeg",
        "output": "look-after-checks.jpg",
        "max_width": 1200,
        "crop": (0.02, 0.14, 0.95, 0.50),
        "alt": "Outboard photographed during a boat check",
    },
    {
        "id": 58,
        "source": "FE6BF301-E710-45C4-B0EE-A596890F1047_4_5005_c.jpeg",
        "output": "look-after-valet.jpg",
        "max_width": 1200,
        "crop": (0.0, 0.22, 1.0, 0.70),
        "alt": "Wash-down kit on the pontoon",
    },
    {
        "id": 18,
        "source": "6424481C-1357-4A7A-AE27-1DD2C1B390D8_1_105_c.jpeg",
        "output": "look-after-yard.jpg",
        "max_width": 1200,
        "crop": (0.40, 0.46, 1.0, 0.86),
        "alt": "Motor yachts on the hard during yard work",
    },
    {
        "id": 6,
        "source": "233BFF35-C707-40E6-8A76-CE4EE52F05F8_1_105_c.jpeg",
        "output": "look-after-moves.jpg",
        "max_width": 1200,
        "crop": (0.0, 0.28, 1.0, 0.75),
        "alt": "Motor boat alongside, ready to move",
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
        clean.save(dest, "JPEG", quality=85, optimize=True)
    else:
        clean.save(dest, "WEBP", quality=82, method=6, exact=True)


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
    image, path, from_cleaned = load_source(job["source"])
    status = "cleaned" if from_cleaned else "original"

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
        OUT / "report-clip.webp",
        OUT / "report-helm.webp",
        OUT / "report-berth.webp",
        OUT / "look-after-checks.webp",
        OUT / "look-after-valet.webp",
        OUT / "look-after-yard.webp",
        OUT / "look-after-moves.webp",
    ]
    for path in stale:
        if path.exists():
            path.unlink()
            print(f"removed {path.relative_to(ROOT)}")


if __name__ == "__main__":
    main()
