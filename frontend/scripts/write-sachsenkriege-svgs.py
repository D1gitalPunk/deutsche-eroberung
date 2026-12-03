from pathlib import Path

root = Path(__file__).resolve().parents[1] / "public" / "articles" / "sachsenkriege"
root.mkdir(parents=True, exist_ok=True)

files = {
  "hero.svg": """<?xml version="1.0" encoding="UTF-8"?>
<svg xmlns="http://www.w3.org/2000/svg" width="1200" height="675" viewBox="0 0 1200 675" role="img" aria-label="Illustration: Saxon Wars forest and conflict">
  <defs>
    <linearGradient id="sky" x1="0" y1="0" x2="0" y2="1">
      <stop offset="0%" stop-color="#3A4A58"/>
      <stop offset="100%" stop-color="#8A7050"/>
    </linearGradient>
  </defs>
  <rect width="1200" height="675" fill="url(#sky)"/>
  <path d="M0 480 C300 450 600 520 900 480 C1050 460 1150 500 1200 490 L1200 675 L0 675 Z" fill="#2F4030"/>
  <path d="M180 500 L240 220 L300 500 Z" fill="#334433"/>
  <path d="M340 510 L410 180 L480 510 Z" fill="#2F4030"/>
  <path d="M700 505 L770 200 L840 505 Z" fill="#334433"/>
  <path d="M880 515 L940 250 L1000 515 Z" fill="#2F4030"/>
  <circle cx="560" cy="430" r="16" fill="#8A2F2F"/>
  <circle cx="620" cy="450" r="14" fill="#6B5238"/>
  <text x="360" y="130" fill="#F0DCA0" font-family="Georgia, serif" font-size="32" font-weight="700">Sachsenkriege</text>
  <text x="430" y="175" fill="#E8DCC0" font-family="Georgia, serif" font-size="20">772 - 804</text>
  <rect x="40" y="40" width="300" height="36" rx="6" fill="#2A1E14" opacity=".55"/>
  <text x="52" y="64" fill="#F0DCA0" font-family="Georgia, serif" font-size="18" font-weight="700">Illustration - Sachsen</text>
</svg>
""",
  "irminsul.svg": """<?xml version="1.0" encoding="UTF-8"?>
<svg xmlns="http://www.w3.org/2000/svg" width="1200" height="675" viewBox="0 0 1200 675" role="img" aria-label="Illustration: Destruction of the Irminsul 772">
  <defs>
    <linearGradient id="bg" x1="0" y1="0" x2="0" y2="1">
      <stop offset="0%" stop-color="#4A5A6A"/>
      <stop offset="100%" stop-color="#A88860"/>
    </linearGradient>
  </defs>
  <rect width="1200" height="675" fill="url(#bg)"/>
  <path d="M0 520 C300 490 600 550 900 520 C1050 500 1150 540 1200 530 L1200 675 L0 675 Z" fill="#3F5A38"/>
  <rect x="560" y="200" width="40" height="320" fill="#6B5238"/>
  <path d="M480 280 L600 160 L720 280" fill="none" stroke="#C9A45C" stroke-width="16"/>
  <path d="M520 500 L580 340 L640 500" fill="#5C4632" opacity=".8"/>
  <text x="500" y="140" fill="#F0DCA0" font-family="Georgia, serif" font-size="40" font-weight="700">772</text>
  <text x="450" y="185" fill="#E8DCC0" font-family="Georgia, serif" font-size="22">Irminsul</text>
  <rect x="40" y="40" width="280" height="36" rx="6" fill="#2A1E14" opacity=".55"/>
  <text x="52" y="64" fill="#F0DCA0" font-family="Georgia, serif" font-size="18" font-weight="700">Illustration - Heiligtum</text>
</svg>
""",
  "widukind.svg": """<?xml version="1.0" encoding="UTF-8"?>
<svg xmlns="http://www.w3.org/2000/svg" width="1200" height="675" viewBox="0 0 1200 675" role="img" aria-label="Illustration: Widukind baptism 785">
  <defs>
    <linearGradient id="bg" x1="0" y1="0" x2="0" y2="1">
      <stop offset="0%" stop-color="#3A4A68"/>
      <stop offset="100%" stop-color="#8A7058"/>
    </linearGradient>
  </defs>
  <rect width="1200" height="675" fill="url(#bg)"/>
  <ellipse cx="600" cy="520" rx="240" ry="36" fill="#2A1E14" opacity=".35"/>
  <rect x="520" y="300" width="160" height="180" fill="#D9C7A0"/>
  <circle cx="600" cy="280" r="32" fill="#E8DCC0"/>
  <rect x="400" y="320" width="70" height="160" fill="#8A2F2F"/>
  <circle cx="435" cy="290" r="24" fill="#F0DCA0"/>
  <text x="470" y="150" fill="#F0DCA0" font-family="Georgia, serif" font-size="34" font-weight="700">785</text>
  <text x="400" y="195" fill="#E8DCC0" font-family="Georgia, serif" font-size="20">Widukind - Taufe</text>
  <rect x="40" y="40" width="300" height="36" rx="6" fill="#2A1E14" opacity=".55"/>
  <text x="52" y="64" fill="#F0DCA0" font-family="Georgia, serif" font-size="18" font-weight="700">Illustration - Widukind</text>
</svg>
""",
}

for name, content in files.items():
  (root / name).write_text(content, encoding="utf-8", newline="\n")
  print("wrote", name)
