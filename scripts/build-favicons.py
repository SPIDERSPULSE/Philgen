"""Build Philgen favicons from the circular PG mark.

The outer canvas stays transparent. The circle behind the silver PG is
filled dark so the mark stays readable on light browser chrome.
"""

from __future__ import annotations

from collections import deque
from io import BytesIO
from pathlib import Path
import struct

import numpy as np
from PIL import Image, ImageDraw, ImageFilter

ROOT = Path(__file__).resolve().parents[1]
SOURCE = Path(
    r"C:\Users\EMPOSOLA LLC\.t3\userdata\attachments\3aaf7813-a896-4c37-b1e9-95f0fa9cb1fe-1cde4585-4a6c-48a6-8ddd-89a53d857f27.jpg"
)
PUBLIC = ROOT / "public"
BRAND = PUBLIC / "brand"

GOLD_HI = (255, 236, 168, 255)
GOLD = (255, 206, 74, 255)
GOLD_DEEP = (214, 148, 36, 255)
INK = (8, 8, 10, 255)


def luminance(rgb: np.ndarray) -> np.ndarray:
    return 0.2126 * rgb[..., 0] + 0.7152 * rgb[..., 1] + 0.0722 * rgb[..., 2]


def flood(mask: np.ndarray, seeds: list[tuple[int, int]]) -> np.ndarray:
    h, w = mask.shape
    seen = np.zeros((h, w), dtype=bool)
    queue: deque[tuple[int, int]] = deque()
    for x, y in seeds:
        if 0 <= x < w and 0 <= y < h and mask[y, x]:
            queue.append((x, y))
            seen[y, x] = True
    while queue:
        x, y = queue.popleft()
        for nx, ny in ((x + 1, y), (x - 1, y), (x, y + 1), (x, y - 1)):
            if 0 <= nx < w and 0 <= ny < h and mask[ny, nx] and not seen[ny, nx]:
                seen[ny, nx] = True
                queue.append((nx, ny))
    return seen


def extract_mark(source: Path) -> Image.Image:
    rgb = np.asarray(Image.open(source).convert("RGB"), dtype=np.float32)
    lum = luminance(rgb)
    chroma = rgb.max(axis=2) - rgb.min(axis=2)
    dark = lum < 28
    h, w = lum.shape
    outside = flood(dark, [(0, 0), (w - 1, 0), (0, h - 1), (w - 1, h - 1)])
    inside = flood(dark, [(w // 2, h - 40), (w // 2, 40), (40, h // 2), (w - 40, h // 2)])
    background = outside | inside

    yy, xx = np.mgrid[0:h, 0:w]
    dist = np.sqrt((xx - (w / 2)) ** 2 + (yy - (h / 2)) ** 2)
    ring = (dist >= 220) & (dist <= 242) & (chroma < 40) & (lum > 35)

    alpha = np.clip((lum - 18) * (255 / 36), 0, 255)
    alpha[background] = 0
    alpha[ring] = 0
    keep = (~background) & (~ring) & (lum >= 28)
    alpha[keep] = np.maximum(alpha[keep], 255)

    rgba = np.dstack([rgb, alpha]).astype(np.uint8)
    mark = Image.fromarray(rgba, "RGBA")
    bbox = mark.getbbox()
    if not bbox:
        raise RuntimeError("Could not extract the PG mark from the source image.")
    return mark.crop(bbox)


def ring_thickness(size: int) -> int:
    if size <= 16:
        return 2
    if size <= 32:
        return 3
    if size <= 48:
        return 3
    return max(4, round(size * 0.055))


def gold_ring(size: int, thickness: int) -> tuple[Image.Image, list[int]]:
    canvas = Image.new("RGBA", (size, size), (0, 0, 0, 0))
    inset = max(1, thickness // 2 + 1)
    box = [inset, inset, size - 1 - inset, size - 1 - inset]

    glow = Image.new("RGBA", (size, size), (0, 0, 0, 0))
    glow_draw = ImageDraw.Draw(glow)
    glow_draw.ellipse(box, outline=(255, 214, 92, 110), width=thickness + max(1, size // 64))
    glow = glow.filter(ImageFilter.GaussianBlur(radius=max(0.6, size / 180)))
    canvas = Image.alpha_composite(canvas, glow)

    overlay = Image.new("RGBA", (size, size), (0, 0, 0, 0))
    draw = ImageDraw.Draw(overlay)
    draw.ellipse(box, outline=GOLD_DEEP, width=thickness)
    inner = max(1, thickness - max(1, thickness // 3))
    draw.ellipse(box, outline=GOLD, width=inner)
    hi = max(1, thickness // 3)
    draw.arc(box, start=200, end=340, fill=GOLD_HI, width=hi)
    return Image.alpha_composite(canvas, overlay), box


def fill_disc(size: int, box: list[int], thickness: int) -> Image.Image:
    canvas = Image.new("RGBA", (size, size), (0, 0, 0, 0))
    inset = max(1, thickness - 1)
    disc = [box[0] + inset, box[1] + inset, box[2] - inset, box[3] - inset]
    ImageDraw.Draw(canvas).ellipse(disc, fill=INK)
    return canvas


def compose(mark: Image.Image, size: int) -> Image.Image:
    thickness = ring_thickness(size)
    ring, box = gold_ring(size, thickness)
    canvas = fill_disc(size, box, thickness)
    if size <= 16:
        pad = thickness + 3
    elif size <= 32:
        pad = thickness + 2
    else:
        pad = thickness + max(3, round(size * 0.07))
    target = max(8, size - pad * 2)
    fitted = mark.copy()
    fitted.thumbnail((target, target), Image.Resampling.LANCZOS)
    if size <= 48:
        arr = np.array(fitted).astype(np.float32)
        boost = 1.28 if size <= 16 else 1.12
        arr[..., :3] = np.clip(arr[..., :3] * boost, 0, 255)
        arr[..., 3] = np.clip(arr[..., 3] * 1.22, 0, 255)
        fitted = Image.fromarray(arr.astype(np.uint8), "RGBA")
        if size <= 16:
            fitted = fitted.filter(ImageFilter.UnsharpMask(radius=1, percent=180, threshold=1))
    x = (size - fitted.width) // 2
    y = (size - fitted.height) // 2 + (0 if size <= 32 else max(0, size // 56))
    canvas.alpha_composite(fitted, (x, y))
    canvas.alpha_composite(ring)
    return canvas


def save_png(image: Image.Image, path: Path) -> None:
    path.parent.mkdir(parents=True, exist_ok=True)
    image.save(path, format="PNG", optimize=True)
    print(f"wrote {path.relative_to(ROOT)} {image.size}")


def png_bytes(image: Image.Image) -> bytes:
    buf = BytesIO()
    image.save(buf, format="PNG", optimize=True)
    return buf.getvalue()


def save_ico(mark: Image.Image, path: Path) -> None:
    sizes = (16, 32, 48)
    frames = [png_bytes(compose(mark, size)) for size in sizes]
    offset = 6 + 16 * len(frames)
    entries = bytearray()
    payload = bytearray()
    for size, data in zip(sizes, frames, strict=True):
        entries += struct.pack(
            "<BBBBHHII",
            size if size < 256 else 0,
            size if size < 256 else 0,
            0,
            0,
            1,
            32,
            len(data),
            offset,
        )
        payload += data
        offset += len(data)
    path.write_bytes(struct.pack("<HHH", 0, 1, len(frames)) + entries + payload)

    data = path.read_bytes()
    _, _, count = struct.unpack_from("<HHH", data, 0)
    for i in range(count):
        w, h, *_rest, size, offset = struct.unpack_from("<BBBBHHII", data, 6 + i * 16)
        print(f"  ico frame {i} {w or 256}x{h or 256} bytes={size} off={offset}")
    print(f"wrote {path.relative_to(ROOT)} frames={count}")
    if count < 3:
        raise RuntimeError(f"favicon.ico should contain 16/32/48 frames, found {count}")


def main() -> None:
    mark = extract_mark(SOURCE)
    save_png(compose(mark, 512), BRAND / "icon-512.png")
    save_png(compose(mark, 192), BRAND / "icon-192.png")
    save_png(compose(mark, 180), PUBLIC / "apple-touch-icon.png")
    save_png(compose(mark, 48), PUBLIC / "favicon.png")
    save_png(compose(mark, 48), PUBLIC / "img" / "favicon.png")
    save_ico(mark, PUBLIC / "favicon.ico")


if __name__ == "__main__":
    main()
