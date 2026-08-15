"""Place kids portraits on the exact Zia site cream (#f6f1ea)."""

from pathlib import Path

import numpy as np
from PIL import Image, ImageFilter

CREAM = (246, 241, 234)  # --background #f6f1ea
ROOT = Path(__file__).resolve().parents[1]
EDITORIAL = ROOT / "public" / "images" / "editorial"


def sample_corners(rgb: np.ndarray, inset: int = 18, box: int = 28) -> np.ndarray:
    h, w, _ = rgb.shape
    patches = [
        rgb[inset : inset + box, inset : inset + box],
        rgb[inset : inset + box, w - inset - box : w - inset],
        rgb[h - inset - box : h - inset, inset : inset + box],
        rgb[h - inset - box : h - inset, w - inset - box : w - inset],
    ]
    return np.median(np.concatenate([p.reshape(-1, 3) for p in patches], axis=0), axis=0)


def replace_backdrop(src: Path, dest: Path, protect_green: bool = False) -> None:
    img = Image.open(src).convert("RGB")
    rgb = np.array(img).astype(np.float32)
    bg = sample_corners(rgb)
    dist = np.sqrt(((rgb - bg) ** 2).sum(axis=2))

    # Soft matte: similar-to-backdrop pixels become cream.
    # Tight for organza (flat studio). Looser for makhana walls.
    fade_start, fade_end = (18.0, 46.0) if protect_green else (14.0, 38.0)
    matte = np.clip((dist - fade_start) / (fade_end - fade_start), 0, 1)

    if protect_green:
        # Keep sage hijab / skirt even if they sit near beige luminance.
        g = rgb[:, :, 1]
        r = rgb[:, :, 0]
        b = rgb[:, :, 2]
        greenish = (g > r + 6) & (g > b + 4)
        matte = np.maximum(matte, greenish.astype(np.float32))

    matte3 = matte[:, :, None]
    cream = np.array(CREAM, dtype=np.float32)
    out = rgb * matte3 + cream * (1 - matte3)
    Image.fromarray(out.astype(np.uint8), "RGB").save(dest, "PNG", optimize=True)
    print("wrote", dest.name, "bg~", tuple(int(x) for x in bg))


def rembg_on_cream(src: Path, dest: Path) -> bool:
    try:
        from rembg import remove
    except Exception as exc:  # noqa: BLE001
        print("rembg unavailable:", exc)
        return False

    raw = src.read_bytes()
    cut = remove(raw)
    subject = Image.open(__import__("io").BytesIO(cut)).convert("RGBA")
    canvas = Image.new("RGB", subject.size, CREAM)
    canvas.paste(subject, mask=subject.split()[-1])
    # Soft edge blend so cutouts don't look stamped.
    edge = subject.split()[-1].filter(ImageFilter.GaussianBlur(0.8))
    blended = Image.composite(subject.convert("RGB"), canvas, edge)
    blended.save(dest, "PNG", optimize=True)
    print("wrote rembg", dest.name)
    return True


def main() -> None:
    organza = EDITORIAL / "hero-kids-organza-source.png"
    makhana = EDITORIAL / "hero-kids-makhana-source.png"
    if not rembg_on_cream(organza, EDITORIAL / "hero-kids-organza.png"):
        replace_backdrop(organza, EDITORIAL / "hero-kids-organza.png", protect_green=True)
    if not rembg_on_cream(makhana, EDITORIAL / "hero-kids-makhana.png"):
        replace_backdrop(makhana, EDITORIAL / "hero-kids-makhana.png")


if __name__ == "__main__":
    main()
