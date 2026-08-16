"""Extract the black Zia mark from the beige logo card, dropping the dark frame."""

from collections import deque
from pathlib import Path

import numpy as np
from PIL import Image

ROOT = Path(__file__).resolve().parents[1]
SRC = ROOT / "public" / "brand" / "logo.png"
OUT = ROOT / "public" / "brand" / "logo-mark.png"
FAV = ROOT / "public" / "brand" / "favicon.png"

img = Image.open(SRC).convert("RGBA")
data = np.array(img).astype(np.float32)
r, g, b = data[:, :, 0], data[:, :, 1], data[:, :, 2]
lum = 0.299 * r + 0.587 * g + 0.114 * b

# Inner parchment card (not the dark outer frame).
parchment = lum > 150
ys, xs = np.where(parchment)
top, bottom = int(ys.min()), int(ys.max())
left, right = int(xs.min()), int(xs.max())
pad = 8
top = max(0, top - pad)
left = max(0, left - pad)
bottom = min(data.shape[0] - 1, bottom + pad)
right = min(data.shape[1] - 1, right + pad)

crop = data[top : bottom + 1, left : right + 1]
crop_lum = lum[top : bottom + 1, left : right + 1]

# Ink vs parchment: parchment sits around 210–226; logo ink is near black.
ink = np.clip((155 - crop_lum) / 55, 0, 1)
# Kill leftover frame pixels that are not parchment and not ink.
keep = (crop_lum > 150) | (ink > 0.18)
alpha = (ink * 255 * keep).astype(np.uint8)

# Outer dark frame leaked into the crop — clear anything connected to the border.
h, w = alpha.shape
frame = (crop_lum < 90) & (alpha > 0)
visited = np.zeros((h, w), dtype=bool)
q = deque()
for x in range(w):
    for y in (0, h - 1):
        if frame[y, x]:
            q.append((y, x))
            visited[y, x] = True
for y in range(h):
    for x in (0, w - 1):
        if frame[y, x] and not visited[y, x]:
            q.append((y, x))
            visited[y, x] = True
while q:
    y, x = q.popleft()
    alpha[y, x] = 0
    for ny, nx in ((y - 1, x), (y + 1, x), (y, x - 1), (y, x + 1)):
        if 0 <= ny < h and 0 <= nx < w and not visited[ny, nx] and frame[ny, nx]:
            visited[ny, nx] = True
            q.append((ny, nx))

out = np.zeros((*crop.shape[:2], 4), dtype=np.uint8)
out[:, :, 0] = 42
out[:, :, 1] = 36
out[:, :, 2] = 32
out[:, :, 3] = alpha

rgba = Image.fromarray(out, "RGBA")
bbox = rgba.getbbox()
if bbox:
    extra = 12
    rgba = rgba.crop(
        (
            max(0, bbox[0] - extra),
            max(0, bbox[1] - extra),
            min(rgba.width, bbox[2] + extra),
            min(rgba.height, bbox[3] + extra),
        )
    )

rgba.save(OUT, "PNG")
square = Image.new("RGBA", (256, 256), (0, 0, 0, 0))
fitted = rgba.copy()
fitted.thumbnail((240, 240), Image.Resampling.LANCZOS)
ox = (256 - fitted.width) // 2
oy = (256 - fitted.height) // 2
square.paste(fitted, (ox, oy), fitted)
square.save(FAV, "PNG")
print("wrote", OUT, rgba.size, "alpha mean", float(np.array(rgba)[:, :, 3].mean()))

# Full circular emblem for the header (hijab + script Zia + wreath only).
EMBLEM = ROOT / "public" / "brand" / "logo-emblem.png"
CIRCLE = ROOT / "public" / "brand" / "logo-circle.png"
mark = np.array(rgba)
alpha = mark[:, :, 3]
circle_img = rgba.crop((184, 121, 518, 462))
pad = 40
side = max(circle_img.size) + pad * 2
emblem = Image.new("RGBA", (side, side), (0, 0, 0, 0))
emblem.paste(
    circle_img,
    ((side - circle_img.size[0]) // 2, (side - circle_img.size[1]) // 2),
    circle_img,
)
emblem.save(EMBLEM, "PNG")
emblem.save(CIRCLE, "PNG")
print("wrote", EMBLEM, emblem.size)

