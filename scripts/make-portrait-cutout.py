"""Remove the studio background from the original portrait.

Only the alpha channel is generated. Colour pixels come straight from the
source photo, so the face, glasses, beard, shirt and blazer are untouched.

Usage:
    python scripts/make-portrait-cutout.py [--preview path/to/preview.png]

Requires: rembg, pillow, numpy (pymatting is pulled in by rembg).
The first run downloads the segmentation model to the user cache (~/.u2net).
"""

from __future__ import annotations

import argparse
from pathlib import Path

import numpy as np
from PIL import Image, ImageFilter
from rembg import new_session, remove

ROOT = Path(__file__).resolve().parent.parent
SOURCE = ROOT / "scripts" / "assets" / "salman-original.jpg"
OUTPUT = ROOT / "public" / "images" / "salman-portrait.webp"

# Dark hero background, used only for the optional preview composite.
PREVIEW_BG = (24, 24, 30)


def build_alpha(source: Image.Image, model: str) -> np.ndarray:
    """Return a uint8 alpha matte the same size as the source image.

    A wide matting band (erode 16) lets the matte resolve wispy hair where the
    studio backdrop shows through. The matte is then pulled in by one pixel and
    softened so the light backdrop does not leave a fringe on dark pages.
    """
    session = new_session(model)
    matted = remove(
        source,
        session=session,
        alpha_matting=True,
        alpha_matting_foreground_threshold=240,
        alpha_matting_background_threshold=15,
        alpha_matting_erode_size=16,
    )
    alpha = matted.convert("RGBA").split()[3]
    alpha = alpha.filter(ImageFilter.MinFilter(3)).filter(ImageFilter.GaussianBlur(0.7))
    return np.asarray(alpha)


def main() -> None:
    parser = argparse.ArgumentParser(description=__doc__)
    parser.add_argument("--model", default="u2net")
    parser.add_argument("--preview", type=Path, default=None)
    parser.add_argument("--quality", type=int, default=92)
    args = parser.parse_args()

    source = Image.open(SOURCE).convert("RGB")
    alpha = build_alpha(source, args.model)

    rgba = np.dstack([np.asarray(source), alpha])
    cutout = Image.fromarray(rgba, mode="RGBA")

    OUTPUT.parent.mkdir(parents=True, exist_ok=True)
    cutout.save(OUTPUT, format="WEBP", quality=args.quality, method=6, exact=True)
    print(f"wrote {OUTPUT.relative_to(ROOT)} ({cutout.width}x{cutout.height})")

    if args.preview:
        backdrop = Image.new("RGB", cutout.size, PREVIEW_BG)
        backdrop.paste(cutout, mask=cutout.split()[3])
        args.preview.parent.mkdir(parents=True, exist_ok=True)
        backdrop.save(args.preview)
        print(f"wrote preview {args.preview}")


if __name__ == "__main__":
    main()
