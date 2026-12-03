from pathlib import Path

root = Path(__file__).resolve().parents[1] / "public" / "articles" / "pippin"
root.mkdir(parents=True, exist_ok=True)

files = {
  "hero.svg": """<?xml version="1.0" encoding="UTF-8"?>
<svg xmlns="http://www.w3.org/2000/svg" width="1200" height="675" viewBox="0 0 1200 675" role="img" aria-label="Illustration: Pippin the Younger becomes king">
  <defs>
    <linearGradient id="sky" x1="0" y1="0" x2="0" y2="1">
      <stop offset="0%" stop-color="#3A4A68"/>
      <stop offset="100%" stop-color="#C4A878"/>
    </linearGradient>
  </defs>
  <rect width="1200" height="675" fill="url(#sky)"/>
  <path d="M0 470 C300 440 600 510 900 470 C1050 450 1150 490 1200 480 L1200 675 L0 675 Z" fill="#3F5A38"/>
  <circle cx="600" cy="320" r="70" fill="#C9A45C"/>
  <rect x="560" y="380" width="80" height="120" fill="#8A2F2F"/>
  <circle cx="450" cy="400" r="20" fill="#E8DCC0"/>
  <circle cx="750" cy="400" r="20" fill="#E8DCC0"/>
  <text x="470" y="140" fill="#F0DCA0" font-family="Georgia, serif" font-size="36" font-weight="700">Pippin 751</text>
  <rect x="40" y="40" width="280" height="36" rx="6" fill="#2A1E14" opacity=".55"/>
  <text x="52" y="64" fill="#F0DCA0" font-family="Georgia, serif" font-size="18" font-weight="700">Illustration - Koenig</text>
</svg>
""",
  "salbung.svg": """<?xml version="1.0" encoding="UTF-8"?>
<svg xmlns="http://www.w3.org/2000/svg" width="1200" height="675" viewBox="0 0 1200 675" role="img" aria-label="Illustration: royal anointing of Pippin">
  <defs>
    <linearGradient id="bg" x1="0" y1="0" x2="0" y2="1">
      <stop offset="0%" stop-color="#4A3A58"/>
      <stop offset="100%" stop-color="#8A7050"/>
    </linearGradient>
  </defs>
  <rect width="1200" height="675" fill="url(#bg)"/>
  <ellipse cx="600" cy="520" rx="260" ry="40" fill="#2A1E14" opacity=".35"/>
  <rect x="520" y="300" width="160" height="180" fill="#D9C7A0"/>
  <circle cx="600" cy="280" r="36" fill="#F0DCA0"/>
  <rect x="420" y="320" width="70" height="160" fill="#4A3828"/>
  <circle cx="455" cy="290" r="24" fill="#E8DCC0"/>
  <path d="M455 320 L455 250" stroke="#C9A45C" stroke-width="8"/>
  <text x="430" y="150" fill="#F0DCA0" font-family="Georgia, serif" font-size="32" font-weight="700">Salbung</text>
  <text x="390" y="195" fill="#E8DCC0" font-family="Georgia, serif" font-size="20">Papst Segen - Dynastiewechsel</text>
  <rect x="40" y="40" width="280" height="36" rx="6" fill="#2A1E14" opacity=".55"/>
  <text x="52" y="64" fill="#F0DCA0" font-family="Georgia, serif" font-size="18" font-weight="700">Illustration - Salbung</text>
</svg>
""",
  "schenkung.svg": """<?xml version="1.0" encoding="UTF-8"?>
<svg xmlns="http://www.w3.org/2000/svg" width="1200" height="675" viewBox="0 0 1200 675" role="img" aria-label="Illustration: Donation of Pippin and Church State">
  <defs>
    <linearGradient id="bg" x1="0" y1="0" x2="0" y2="1">
      <stop offset="0%" stop-color="#5A6A7A"/>
      <stop offset="100%" stop-color="#B89A70"/>
    </linearGradient>
  </defs>
  <rect width="1200" height="675" fill="url(#bg)"/>
  <path d="M0 500 C300 470 600 540 900 500 C1050 480 1150 520 1200 510 L1200 675 L0 675 Z" fill="#3F5A38"/>
  <path d="M200 480 C350 300 500 320 650 280 C800 250 950 320 1050 400 L1000 520 C850 480 700 500 550 520 C400 540 280 520 200 480 Z" fill="#8A2F2F" opacity=".75"/>
  <rect x="520" y="300" width="120" height="90" fill="#D9C7A0"/>
  <path d="M500 300 L580 240 L660 300 Z" fill="#C9A45C"/>
  <text x="320" y="160" fill="#F0DCA0" font-family="Georgia, serif" font-size="30" font-weight="700">Pippinsche Schenkung</text>
  <text x="420" y="205" fill="#E8DCC0" font-family="Georgia, serif" font-size="20">754 / 756 - Kirchenstaat</text>
  <rect x="40" y="40" width="300" height="36" rx="6" fill="#2A1E14" opacity=".55"/>
  <text x="52" y="64" fill="#F0DCA0" font-family="Georgia, serif" font-size="18" font-weight="700">Illustration - Schenkung</text>
</svg>
""",
}

for name, content in files.items():
  (root / name).write_text(content, encoding="utf-8", newline="\n")
  print("wrote", name)
