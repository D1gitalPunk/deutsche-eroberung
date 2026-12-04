"""Append LEVEL_ART imports/entries for episode ids that have webp files but are missing from index.js."""
from pathlib import Path
import re

index = Path("src/assets/levels/index.js")
levels = Path("src/assets/levels")
text = index.read_text(encoding="utf-8")
needed = []
for season in [7, 8, 9, 11]:
  for n in range(1, 7):
    eid = f"e{season:02d}-{n}"
    if not (levels / f"{eid}-desktop.webp").exists():
      continue
    if f'"{eid}"' in text:
      continue
    needed.append(eid)

print("need wire", needed)
if not needed:
  raise SystemExit(0)

imports = []
maps = []
for eid in needed:
  m = re.match(r"e(\d+)-(\d+)", eid)
  season, ep = int(m.group(1)), int(m.group(2))
  tag = f"e{season}{ep}" if season >= 10 else f"e0{season}{ep}"
  imports.extend([
    f'import phone{tag} from "./{eid}-phone.webp";',
    f'import phone{tag}Lqip from "./{eid}-phone-lqip.jpg";',
    f'import desktop{tag} from "./{eid}-desktop.webp";',
    f'import desktop{tag}Lqip from "./{eid}-desktop-lqip.jpg";',
  ])
  maps.append(
    f'  "{eid}": {{ phone: phone{tag}, phoneLqip: phone{tag}Lqip, desktop: desktop{tag}, desktopLqip: desktop{tag}Lqip }},'
  )

marker = 'import phoneq101 from "./q10-1-phone.webp";'
if marker not in text:
  raise SystemExit("import marker missing")
text = text.replace(marker, "\n".join(imports) + "\n" + marker)
map_marker = '  "q10-1":'
if map_marker not in text:
  raise SystemExit("map marker missing")
text = text.replace(map_marker, "\n".join(maps) + "\n" + map_marker)
index.write_text(text, encoding="utf-8")
print("wired", len(needed))
