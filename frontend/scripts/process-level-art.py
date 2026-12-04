"""Convert generated level paintings into phone/desktop webp + lqip."""
from pathlib import Path
from PIL import Image
import sys

ASSETS = Path(r"C:\Users\istva\.cursor\projects\c-Users-istva-OneDrive-Desktop-DeutscheEroberun\assets")
OUT = Path(r"C:\Users\istva\OneDrive\Desktop\DeutscheEroberun\frontend\src\assets\levels")


def save_set(episode, desk_src, phone_src=None):
    desk = Image.open(desk_src).convert("RGB")
    desk = desk.resize((1280, 720), Image.Resampling.LANCZOS)
    desk_path = OUT / f"{episode}-desktop.webp"
    desk.save(desk_path, "WEBP", quality=82, method=6)
    lq = desk.resize((24, 14), Image.Resampling.BOX)
    lq.save(OUT / f"{episode}-desktop-lqip.jpg", "JPEG", quality=40)

    if phone_src and Path(phone_src).exists():
        phone = Image.open(phone_src).convert("RGB")
    else:
        # crop center vertical from desktop
        target_ratio = 720 / 1280
        w, h = desk.size
        new_w = int(h * target_ratio)
        left = (w - new_w) // 2
        phone = desk.crop((left, 0, left + new_w, h))
    phone = phone.resize((720, 1280), Image.Resampling.LANCZOS)
    phone.save(OUT / f"{episode}-phone.webp", "WEBP", quality=82, method=6)
    plq = phone.resize((24, 43), Image.Resampling.BOX)
    plq.save(OUT / f"{episode}-phone-lqip.jpg", "JPEG", quality=40)
    print(episode, "ok")


if __name__ == "__main__":
    for ep in sys.argv[1:]:
        desk = ASSETS / f"{ep}-desktop.jpg"
        phone = ASSETS / f"{ep}-phone.jpg"
        if not desk.exists():
            desk = ASSETS / f"{ep}.jpg"
        if not desk.exists():
            raise SystemExit(f"missing desktop for {ep}")
        save_set(ep, desk, phone if phone.exists() else None)
