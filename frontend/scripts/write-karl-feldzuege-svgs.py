from pathlib import Path

root = Path(__file__).resolve().parents[1] / "public" / "articles" / "karl-feldzuege"
root.mkdir(parents=True, exist_ok=True)

files = {
  "hero.svg": """<?xml version="1.0" encoding="UTF-8"?>
<svg xmlns="http://www.w3.org/2000/svg" width="1200" height="675" viewBox="0 0 1200 675" role="img" aria-label="Illustration: Charlemagne conquests from Ebro to Elbe">
  <defs>
    <linearGradient id="sky" x1="0" y1="0" x2="0" y2="1">
      <stop offset="0%" stop-color="#4A5A78"/>
      <stop offset="100%" stop-color="#C4A878"/>
    </linearGradient>
  </defs>
  <rect width="1200" height="675" fill="url(#sky)"/>
  <path d="M0 400 C200 360 400 420 600 380 C800 340 1000 400 1200 370 L1200 520 C1000 540 800 500 600 530 C400 560 200 520 0 540 Z" fill="#5A7A6A"/>
  <path d="M0 520 C300 490 600 560 900 520 C1050 500 1150 540 1200 530 L1200 675 L0 675 Z" fill="#3F5A38"/>
  <circle cx="280" cy="420" r="14" fill="#8A2F2F"/>
  <circle cx="600" cy="400" r="18" fill="#C9A45C"/>
  <circle cx="920" cy="430" r="14" fill="#4F7A3A"/>
  <text x="320" y="130" fill="#F0DCA0" font-family="Georgia, serif" font-size="32" font-weight="700">Ebro bis Elbe</text>
  <rect x="40" y="40" width="300" height="36" rx="6" fill="#2A1E14" opacity=".55"/>
  <text x="52" y="64" fill="#F0DCA0" font-family="Georgia, serif" font-size="18" font-weight="700">Illustration - Feldzuege</text>
</svg>
""",
  "langobarden.svg": """<?xml version="1.0" encoding="UTF-8"?>
<svg xmlns="http://www.w3.org/2000/svg" width="1200" height="675" viewBox="0 0 1200 675" role="img" aria-label="Illustration: Conquest of the Lombard kingdom 774">
  <defs>
    <linearGradient id="bg" x1="0" y1="0" x2="0" y2="1">
      <stop offset="0%" stop-color="#5A6A88"/>
      <stop offset="100%" stop-color="#A89070"/>
    </linearGradient>
  </defs>
  <rect width="1200" height="675" fill="url(#bg)"/>
  <path d="M0 480 C300 450 600 520 900 480 C1050 460 1150 500 1200 490 L1200 675 L0 675 Z" fill="#4A6340"/>
  <rect x="480" y="260" width="240" height="200" fill="#6B5238"/>
  <path d="M460 260 L600 180 L740 260 Z" fill="#4A3828"/>
  <rect x="580" y="360" width="40" height="100" fill="#2A1E14"/>
  <text x="470" y="140" fill="#F0DCA0" font-family="Georgia, serif" font-size="36" font-weight="700">774</text>
  <text x="380" y="185" fill="#E8DCC0" font-family="Georgia, serif" font-size="22">Langobarden - Pavia</text>
  <rect x="40" y="40" width="300" height="36" rx="6" fill="#2A1E14" opacity=".55"/>
  <text x="52" y="64" fill="#F0DCA0" font-family="Georgia, serif" font-size="18" font-weight="700">Illustration - Italien</text>
</svg>
""",
  "roncesvalles.svg": """<?xml version="1.0" encoding="UTF-8"?>
<svg xmlns="http://www.w3.org/2000/svg" width="1200" height="675" viewBox="0 0 1200 675" role="img" aria-label="Illustration: Roncesvalles 778 and Song of Roland">
  <defs>
    <linearGradient id="bg" x1="0" y1="0" x2="0" y2="1">
      <stop offset="0%" stop-color="#3A4A5A"/>
      <stop offset="100%" stop-color="#8A7058"/>
    </linearGradient>
  </defs>
  <rect width="1200" height="675" fill="url(#bg)"/>
  <path d="M0 500 L200 280 L400 450 L600 220 L800 420 L1000 260 L1200 480 L1200 675 L0 675 Z" fill="#4A5A48"/>
  <path d="M0 560 C300 530 600 590 900 550 C1050 530 1150 570 1200 560 L1200 675 L0 675 Z" fill="#2F4030"/>
  <circle cx="620" cy="400" r="16" fill="#8A2F2F"/>
  <circle cx="680" cy="420" r="12" fill="#6B5238"/>
  <text x="400" y="150" fill="#F0DCA0" font-family="Georgia, serif" font-size="34" font-weight="700">Roncesvalles 778</text>
  <text x="430" y="195" fill="#E8DCC0" font-family="Georgia, serif" font-size="20">Rolandslied</text>
  <rect x="40" y="40" width="320" height="36" rx="6" fill="#2A1E14" opacity=".55"/>
  <text x="52" y="64" fill="#F0DCA0" font-family="Georgia, serif" font-size="18" font-weight="700">Illustration - Pyrenaeen</text>
</svg>
""",
}

for name, content in files.items():
  (root / name).write_text(content, encoding="utf-8", newline="\n")
  print("wrote", name)
