from collections import deque
from pathlib import Path
from PIL import Image

dst = Path(__file__).resolve().parents[1] / "src" / "assets" / "wappen"


def is_bg(pixel, threshold=30):
    r, g, b, a = pixel
    return a > 0 and r < threshold and g < threshold and b < threshold


def clear_black_backdrop(path, threshold=30):
    im = Image.open(path).convert("RGBA")
    pixels = im.load()
    w, h = im.size
    corners = [(0, 0), (w - 1, 0), (0, h - 1), (w - 1, h - 1)]
    if sum(1 for x, y in corners if is_bg(pixels[x, y], threshold)) < 2:
        print(f"skip (no black bg): {path.name}")
        return

    visited = [[False] * w for _ in range(h)]
    q = deque()
    for x, y in corners:
        if is_bg(pixels[x, y], threshold):
            q.append((x, y))
            visited[y][x] = True

    # also seed from edges that are black
    for x in range(w):
        for y in (0, h - 1):
            if not visited[y][x] and is_bg(pixels[x, y], threshold):
                q.append((x, y))
                visited[y][x] = True
    for y in range(h):
        for x in (0, w - 1):
            if not visited[y][x] and is_bg(pixels[x, y], threshold):
                q.append((x, y))
                visited[y][x] = True

    cleared = 0
    while q:
        x, y = q.popleft()
        pixels[x, y] = (0, 0, 0, 0)
        cleared += 1
        for nx, ny in ((x - 1, y), (x + 1, y), (x, y - 1), (x, y + 1)):
            if 0 <= nx < w and 0 <= ny < h and not visited[ny][nx] and is_bg(pixels[nx, ny], threshold):
                visited[ny][nx] = True
                q.append((nx, ny))

    im.save(path)
    print(f"cleared bg: {path.name} ({cleared} px)")


for p in sorted(dst.glob("*.png")):
    clear_black_backdrop(p)
