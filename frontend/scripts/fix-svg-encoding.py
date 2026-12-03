from pathlib import Path
import re

root = Path(__file__).resolve().parents[1] / "public" / "articles"
fixed = []

for path in root.rglob("*.svg"):
  raw = path.read_bytes()
  try:
    raw.decode("utf-8")
    continue
  except UnicodeDecodeError:
    pass

  text = None
  for enc in ("cp1252", "latin-1"):
    try:
      text = raw.decode(enc)
      break
    except UnicodeDecodeError:
      continue

  if text is None:
    print("FAIL", path)
    continue

  stripped = text.lstrip()
  if stripped.startswith("<?xml"):
    text = re.sub(
      r"^<\?xml[^?]*\?>",
      '<?xml version="1.0" encoding="UTF-8"?>',
      stripped,
      count=1,
    )
  else:
    text = '<?xml version="1.0" encoding="UTF-8"?>\n' + text

  path.write_text(text, encoding="utf-8", newline="\n")
  fixed.append(str(path.relative_to(root)))

print("fixed", len(fixed))
for item in fixed:
  print(item)

bad = 0
for path in root.rglob("*.svg"):
  try:
    path.read_bytes().decode("utf-8")
  except UnicodeDecodeError:
    bad += 1
    print("still bad", path)

print("remaining bad", bad)
