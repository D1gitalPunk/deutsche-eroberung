from pathlib import Path

root = Path(__file__).resolve().parents[1] / "public" / "articles" / "hausmeier"
root.mkdir(parents=True, exist_ok=True)

files = {
  "hero.svg": """<?xml version="1.0" encoding="UTF-8"?>
<svg xmlns="http://www.w3.org/2000/svg" width="1200" height="675" viewBox="0 0 1200 675" role="img" aria-label="Illustration: Hausmeier and Karl Martell">
  <defs>
    <linearGradient id="sky" x1="0" y1="0" x2="0" y2="1">
      <stop offset="0%" stop-color="#4A5A6A"/>
      <stop offset="100%" stop-color="#B89A70"/>
    </linearGradient>
  </defs>
  <rect width="1200" height="675" fill="url(#sky)"/>
  <path d="M0 420 C300 390 600 460 900 420 C1050 400 1150 440 1200 430 L1200 675 L0 675 Z" fill="#3F5A38"/>
  <rect x="520" y="240" width="160" height="200" fill="#6B5238"/>
  <path d="M500 240 L600 170 L700 240 Z" fill="#4A3828"/>
  <circle cx="380" cy="400" r="28" fill="#8A2F2F"/>
  <circle cx="820" cy="410" r="24" fill="#C9A45C"/>
  <rect x="760" y="300" width="18" height="120" fill="#2A1E14"/>
  <path d="M740 300 L769 250 L798 300 Z" fill="#8A6A3C"/>
  <text x="430" y="120" fill="#F0DCA0" font-family="Georgia, serif" font-size="34" font-weight="700">Hausmeier</text>
  <rect x="40" y="40" width="280" height="36" rx="6" fill="#2A1E14" opacity=".55"/>
  <text x="52" y="64" fill="#F0DCA0" font-family="Georgia, serif" font-size="18" font-weight="700">Illustration - Martell</text>
</svg>
""",
  "poitiers.svg": """<?xml version="1.0" encoding="UTF-8"?>
<svg xmlns="http://www.w3.org/2000/svg" width="1200" height="675" viewBox="0 0 1200 675" role="img" aria-label="Illustration: Battle of Tours and Poitiers 732">
  <defs>
    <linearGradient id="bg" x1="0" y1="0" x2="0" y2="1">
      <stop offset="0%" stop-color="#6A7A88"/>
      <stop offset="100%" stop-color="#A88860"/>
    </linearGradient>
  </defs>
  <rect width="1200" height="675" fill="url(#bg)"/>
  <path d="M0 450 C300 420 600 490 900 450 C1050 430 1150 470 1200 460 L1200 675 L0 675 Z" fill="#4A6340"/>
  <circle cx="360" cy="400" r="16" fill="#6B5238"/>
  <circle cx="420" cy="420" r="14" fill="#5C4632"/>
  <circle cx="480" cy="395" r="15" fill="#6B5238"/>
  <circle cx="760" cy="405" r="16" fill="#8A2F2F"/>
  <circle cx="820" cy="390" r="14" fill="#6B3A2A"/>
  <circle cx="880" cy="415" r="15" fill="#8A2F2F"/>
  <text x="380" y="200" fill="#F0DCA0" font-family="Georgia, serif" font-size="40" font-weight="700">732</text>
  <text x="300" y="250" fill="#E8DCC0" font-family="Georgia, serif" font-size="22">Tours / Poitiers</text>
  <rect x="40" y="40" width="300" height="36" rx="6" fill="#2A1E14" opacity=".55"/>
  <text x="52" y="64" fill="#F0DCA0" font-family="Georgia, serif" font-size="18" font-weight="700">Illustration - 732</text>
</svg>
""",
  "hammer.svg": """<?xml version="1.0" encoding="UTF-8"?>
<svg xmlns="http://www.w3.org/2000/svg" width="1200" height="675" viewBox="0 0 1200 675" role="img" aria-label="Illustration: Charles Martel the Hammer">
  <defs>
    <linearGradient id="bg" x1="0" y1="0" x2="0" y2="1">
      <stop offset="0%" stop-color="#3A4A5A"/>
      <stop offset="100%" stop-color="#8A7050"/>
    </linearGradient>
  </defs>
  <rect width="1200" height="675" fill="url(#bg)"/>
  <rect x="560" y="280" width="40" height="260" fill="#5C4632"/>
  <rect x="480" y="220" width="200" height="80" rx="10" fill="#C9A45C"/>
  <text x="420" y="160" fill="#F0DCA0" font-family="Georgia, serif" font-size="36" font-weight="700">martellus</text>
  <text x="450" y="200" fill="#E8DCC0" font-family="Georgia, serif" font-size="20">the Hammer</text>
  <rect x="40" y="40" width="280" height="36" rx="6" fill="#2A1E14" opacity=".55"/>
  <text x="52" y="64" fill="#F0DCA0" font-family="Georgia, serif" font-size="18" font-weight="700">Illustration - Beiname</text>
</svg>
""",
}

for name, content in files.items():
  (root / name).write_text(content, encoding="utf-8", newline="\n")
  print("wrote", name)
