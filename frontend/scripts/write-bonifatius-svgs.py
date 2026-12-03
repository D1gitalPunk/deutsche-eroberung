from pathlib import Path

root = Path(__file__).resolve().parents[1] / "public" / "articles" / "bonifatius"
root.mkdir(parents=True, exist_ok=True)

files = {
  "hero.svg": """<?xml version="1.0" encoding="UTF-8"?>
<svg xmlns="http://www.w3.org/2000/svg" width="1200" height="675" viewBox="0 0 1200 675" role="img" aria-label="Illustration: Bonifatius mission in Hessen and Thuringia">
  <defs>
    <linearGradient id="sky" x1="0" y1="0" x2="0" y2="1">
      <stop offset="0%" stop-color="#4A6A58"/>
      <stop offset="100%" stop-color="#C4B08A"/>
    </linearGradient>
  </defs>
  <rect width="1200" height="675" fill="url(#sky)"/>
  <path d="M0 460 C300 430 600 500 900 460 C1050 440 1150 480 1200 470 L1200 675 L0 675 Z" fill="#3F5A38"/>
  <path d="M280 480 L340 220 L400 480 Z" fill="#2F4030"/>
  <path d="M520 490 L590 180 L660 490 Z" fill="#334433"/>
  <path d="M760 485 L820 240 L880 485 Z" fill="#2F4030"/>
  <circle cx="600" cy="420" r="22" fill="#E8DCC0"/>
  <rect x="585" y="440" width="30" height="70" fill="#6B5238"/>
  <text x="420" y="120" fill="#F0DCA0" font-family="Georgia, serif" font-size="34" font-weight="700">Bonifatius</text>
  <rect x="40" y="40" width="300" height="36" rx="6" fill="#2A1E14" opacity=".55"/>
  <text x="52" y="64" fill="#F0DCA0" font-family="Georgia, serif" font-size="18" font-weight="700">Illustration - Mission</text>
</svg>
""",
  "geismar.svg": """<?xml version="1.0" encoding="UTF-8"?>
<svg xmlns="http://www.w3.org/2000/svg" width="1200" height="675" viewBox="0 0 1200 675" role="img" aria-label="Illustration: Donar oak felled at Geismar 723">
  <defs>
    <linearGradient id="bg" x1="0" y1="0" x2="0" y2="1">
      <stop offset="0%" stop-color="#3A4A58"/>
      <stop offset="100%" stop-color="#8A7050"/>
    </linearGradient>
  </defs>
  <rect width="1200" height="675" fill="url(#bg)"/>
  <path d="M0 500 C300 470 600 540 900 500 C1050 480 1150 520 1200 510 L1200 675 L0 675 Z" fill="#2F4030"/>
  <path d="M520 500 L600 160 L680 500 Z" fill="#4A3828"/>
  <path d="M560 280 L640 500" stroke="#6B5238" stroke-width="18"/>
  <path d="M480 520 L540 360 L600 520" fill="#5C4632" opacity=".85"/>
  <text x="480" y="140" fill="#F0DCA0" font-family="Georgia, serif" font-size="36" font-weight="700">723</text>
  <text x="400" y="185" fill="#E8DCC0" font-family="Georgia, serif" font-size="22">Geismar - Donareiche</text>
  <rect x="40" y="40" width="280" height="36" rx="6" fill="#2A1E14" opacity=".55"/>
  <text x="52" y="64" fill="#F0DCA0" font-family="Georgia, serif" font-size="18" font-weight="700">Illustration - Geismar</text>
</svg>
""",
  "fulda.svg": """<?xml version="1.0" encoding="UTF-8"?>
<svg xmlns="http://www.w3.org/2000/svg" width="1200" height="675" viewBox="0 0 1200 675" role="img" aria-label="Illustration: Fulda monastery founded 744">
  <defs>
    <linearGradient id="bg" x1="0" y1="0" x2="0" y2="1">
      <stop offset="0%" stop-color="#5A6A7A"/>
      <stop offset="100%" stop-color="#B89A70"/>
    </linearGradient>
  </defs>
  <rect width="1200" height="675" fill="url(#bg)"/>
  <path d="M0 480 C300 450 600 520 900 480 C1050 460 1150 500 1200 490 L1200 675 L0 675 Z" fill="#3F5A38"/>
  <rect x="420" y="260" width="360" height="220" fill="#D9C7A0"/>
  <path d="M400 260 L600 160 L800 260 Z" fill="#C9A45C"/>
  <rect x="570" y="360" width="60" height="120" fill="#4A3828"/>
  <rect x="480" y="300" width="50" height="50" fill="#4A6A88"/>
  <rect x="670" y="300" width="50" height="50" fill="#4A6A88"/>
  <text x="500" y="130" fill="#F0DCA0" font-family="Georgia, serif" font-size="34" font-weight="700">Fulda 744</text>
  <rect x="40" y="40" width="260" height="36" rx="6" fill="#2A1E14" opacity=".55"/>
  <text x="52" y="64" fill="#F0DCA0" font-family="Georgia, serif" font-size="18" font-weight="700">Illustration - Fulda</text>
</svg>
""",
}

for name, content in files.items():
  (root / name).write_text(content, encoding="utf-8", newline="\n")
  print("wrote", name)
