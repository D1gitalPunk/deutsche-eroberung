"""Cut white backgrounds from guide source JPGs into transparent webps."""
from pathlib import Path
from PIL import Image
import sys

ROOT = Path(r"C:\Users\istva\.cursor\projects\c-Users-istva-OneDrive-Desktop-DeutscheEroberun\assets")
OUT = Path(r"C:\Users\istva\OneDrive\Desktop\DeutscheEroberun\frontend\public\guide")
POSES = ["happy", "thinking", "surprised", "celebrating", "sad"]


def cut(src, dest):
    im = Image.open(src).convert("RGBA")
    pixels = im.load()
    width, height = im.size
    for y in range(height):
        for x in range(width):
            r, g, b, _ = pixels[x, y]
            whiteness = min(r, g, b)
            if whiteness >= 248:
                pixels[x, y] = (r, g, b, 0)
                continue
            if whiteness <= 210:
                continue
            alpha = int(255 * (248 - whiteness) / 38)
            alpha = max(0, min(255, alpha))
            if alpha == 0:
                pixels[x, y] = (r, g, b, 0)
                continue
            scale = alpha / 255
            pixels[x, y] = (
                int(max(0, min(255, (r - 255 * (1 - scale)) / scale))),
                int(max(0, min(255, (g - 255 * (1 - scale)) / scale))),
                int(max(0, min(255, (b - 255 * (1 - scale)) / scale))),
                alpha,
            )
    cropped = im.crop(im.getbbox())
    target = 640
    resized = cropped.resize((max(1, int(cropped.width * target / cropped.height)), target), Image.Resampling.LANCZOS)
    dest.parent.mkdir(parents=True, exist_ok=True)
    resized.save(dest, "WEBP", quality=82, method=6)


def process(episode):
    for pose in POSES:
        src = ROOT / f"{episode}-{pose}.jpg"
        if not src.exists():
            raise SystemExit(f"missing {src}")
        cut(src, OUT / episode / f"{pose}.webp")
        print(episode, pose)


if __name__ == "__main__":
    for ep in sys.argv[1:]:
        process(ep)
