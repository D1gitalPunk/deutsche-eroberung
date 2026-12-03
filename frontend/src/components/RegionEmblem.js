import { memo } from "react";

/**
 * Gamified heraldic badges for the 16 Länder.
 * Original game SVGs based on official Landeswappen charges
 * (Wikipedia: Flaggen und Wappen der Länder der Bundesrepublik Deutschland).
 * Not copies of protected official seals.
 */

const Shield = ({ children, field = "#F6ECD2", stroke = "#2A1E14" }) => (
  <>
    <path d="M20 2 L36 8 V22 C36 34 28 42 20 46 C12 42 4 34 4 22 V8 Z" fill={field} stroke={stroke} strokeWidth="1.6" />
    {children}
  </>
);

const BLAZONS = {
  "baden-wuerttemberg": "In Gold drei schreitende schwarze Löwen (Staufer).",
  bayern: "Die weiß-blauen Rauten (Kleines Staatswappen).",
  berlin: "In Silber ein aufgerichteter schwarzer Bär.",
  brandenburg: "In Silber ein roter Adler.",
  bremen: "In Rot ein silberner Petrusschlüssel.",
  hamburg: "In Rot eine silberne Burg mit drei Türmen und offenem Tor.",
  hessen: "In Blau ein rot-weiß gestreifter, golden bewehrter Löwe (Bunter Löwe).",
  "mecklenburg-vorpommern": "Schwarzer Stierkopf mit goldener Krone (Mecklenburg) — Leitfigur des Landeswappens.",
  niedersachsen: "In Rot das weiße Sachsenross.",
  "nordrhein-westfalen": "Rheinstrom (grün) · Westfalenpferd (weiß auf rot) · Lippische Rose.",
  "rheinland-pfalz": "Trierer Kreuz · Mainzer Rad · Pfälzer Löwe.",
  saarland: "Geviert: Saarbrücker Löwe, Trierer Kreuz, Adler, Löwe — historisches Landeswappen.",
  sachsen: "Von Schwarz und Gold geteilt, darüber der grüne Rautenkranz.",
  "sachsen-anhalt": "Anhaltischer Bär auf gezinnten Mauern (Leitfigur des Landeswappens).",
  "schleswig-holstein": "Schleswigsche Löwen (blau auf Gold) und holsteinisches Nesselblatt (silbern auf Rot).",
  thueringen: "In Blau ein rot-weiß gestreifter Löwe, umgeben von acht silbernen Sternen.",
};

function charge(id, ns) {
  switch (id) {
    case "baden-wuerttemberg":
      return (
        <Shield field="#E8C46A">
          {[[10, 14], [20, 24], [30, 34]].map(([x, y], i) => (
            <g key={i} transform={`translate(${x} ${y}) scale(0.55)`}>
              <path d="M-8 2 C-6 -6 2 -8 6 -4 C8 -2 6 2 2 4 L6 8 L2 10 L-2 6 C-6 8 -10 4 -8 2 Z" fill="#1A1A1A" />
            </g>
          ))}
        </Shield>
      );
    case "bayern":
      return (
        <Shield field="#F6ECD2">
          <defs>
            <pattern id={`${ns}-rauten`} width="10" height="10" patternUnits="userSpaceOnUse" patternTransform="rotate(-20 20 24)">
              <rect width="5" height="10" fill="#F6ECD2" /><rect x="5" width="5" height="10" fill="#2F5D8A" />
            </pattern>
            <clipPath id={`${ns}-clip`}><path d="M20 3.2 L34.5 8.6 V22 C34.5 33 27 40.5 20 44.2 C13 40.5 5.5 33 5.5 22 V8.6 Z" /></clipPath>
          </defs>
          <rect x="4" y="2" width="32" height="44" fill={`url(#${ns}-rauten)`} clipPath={`url(#${ns}-clip)`} />
        </Shield>
      );
    case "berlin":
      return (
        <Shield field="#F0E8D8">
          <path d="M14 36 V28 C12 22 12 16 16 12 C18 10 22 10 24 12 C28 16 28 22 26 28 V36 Z" fill="#1A1A1A" />
          <circle cx="17" cy="14" r="2.2" fill="#1A1A1A" /><circle cx="23" cy="14" r="2.2" fill="#1A1A1A" />
          <circle cx="17.2" cy="13.6" r="0.7" fill="#E8C46A" /><circle cx="23.2" cy="13.6" r="0.7" fill="#E8C46A" />
          <ellipse cx="20" cy="18" rx="2.2" ry="1.4" fill="#8A2F2F" />
          <path d="M11 24 L7 20 M29 24 L33 20" stroke="#1A1A1A" strokeWidth="2.2" strokeLinecap="round" />
        </Shield>
      );
    case "brandenburg":
      return (
        <Shield field="#F0E8D8">
          <path d="M20 12 C16 14 12 18 10 22 L6 20 L10 24 C10 30 14 36 20 40 C26 36 30 30 30 24 L34 20 L30 22 C28 18 24 14 20 12 Z" fill="#8A2F2F" />
          <circle cx="20" cy="20" r="2.4" fill="#E8C46A" />
          <path d="M18 16 L20 12 L22 16" fill="#E8C46A" />
        </Shield>
      );
    case "bremen":
      return (
        <Shield field="#8A2F2F">
          <circle cx="20" cy="14" r="5.5" fill="none" stroke="#F6ECD2" strokeWidth="2.4" />
          <circle cx="20" cy="14" r="2" fill="#F6ECD2" />
          <rect x="18.4" y="18" width="3.2" height="18" rx="1" fill="#F6ECD2" />
          <path d="M15 28 H25 M15 32 H25" stroke="#F6ECD2" strokeWidth="2.2" strokeLinecap="round" />
        </Shield>
      );
    case "hamburg":
      return (
        <Shield field="#8A2F2F">
          <rect x="10" y="22" width="20" height="14" fill="#F6ECD2" />
          <rect x="11" y="12" width="5" height="12" fill="#F6ECD2" />
          <rect x="17.5" y="8" width="5" height="16" fill="#F6ECD2" />
          <rect x="24" y="12" width="5" height="12" fill="#F6ECD2" />
          <path d="M11 12 L13.5 8 L16 12 M17.5 8 L20 4 L22.5 8 M24 12 L26.5 8 L29 12" fill="#F6ECD2" />
          <path d="M17 36 V28 A3 3 0 0 1 23 28 V36" fill="#8A2F2F" />
        </Shield>
      );
    case "hessen":
      return (
        <Shield field="#2F5D8A">
          <defs>
            <linearGradient id={`${ns}-lion`} x1="0" y1="0" x2="0" y2="1">
              <stop offset="0%" stopColor="#8A2F2F" /><stop offset="14%" stopColor="#F6ECD2" />
              <stop offset="28%" stopColor="#8A2F2F" /><stop offset="42%" stopColor="#F6ECD2" />
              <stop offset="56%" stopColor="#8A2F2F" /><stop offset="70%" stopColor="#F6ECD2" />
              <stop offset="84%" stopColor="#8A2F2F" /><stop offset="100%" stopColor="#F6ECD2" />
            </linearGradient>
          </defs>
          <path d="M14 34 C12 26 14 18 20 14 C26 18 28 26 26 34 L22 36 L20 30 L18 36 Z" fill={`url(#${ns}-lion)`} />
          <path d="M17 12 L20 8 L23 12 Z" fill="#E8C46A" />
          <circle cx="22" cy="16" r="1.2" fill="#E8C46A" />
        </Shield>
      );
    case "mecklenburg-vorpommern":
      return (
        <Shield field="#F0E8D8">
          <ellipse cx="20" cy="24" rx="11" ry="10" fill="#1A1A1A" />
          <path d="M9 18 L6 10 L12 16 M31 18 L34 10 L28 16" fill="#1A1A1A" />
          <circle cx="15" cy="22" r="1.6" fill="#E8C46A" /><circle cx="25" cy="22" r="1.6" fill="#E8C46A" />
          <ellipse cx="20" cy="28" rx="3" ry="2" fill="#8A2F2F" />
          <path d="M14 12 H26 L24 8 H16 Z" fill="#E8C46A" />
          <circle cx="20" cy="10" r="1.5" fill="#8A2F2F" />
        </Shield>
      );
    case "niedersachsen":
      return (
        <Shield field="#8A2F2F">
          <path d="M8 30 C10 22 14 18 20 16 C24 14 28 16 30 20 L32 18 L30 24 C28 28 26 30 22 32 L18 34 L16 30 C12 32 10 32 8 30 Z" fill="#F6ECD2" />
          <path d="M28 18 L34 12 M30 16 L34 16" stroke="#F6ECD2" strokeWidth="2" strokeLinecap="round" />
          <path d="M12 32 L10 38 M16 34 L15 40 M22 32 L24 38 M26 30 L28 36" stroke="#F6ECD2" strokeWidth="1.8" strokeLinecap="round" />
        </Shield>
      );
    case "nordrhein-westfalen":
      return (
        <Shield field="#F6ECD2">
          <path d="M5.5 8.6 H20 V44.2 C13 40.5 5.5 33 5.5 22 Z" fill="#3E6B52" />
          <path d="M8 18 C12 20 12 24 8 26 C12 28 12 32 8 34" fill="none" stroke="#F0DCA0" strokeWidth="2" />
          <path d="M20 8.6 H34.5 V22 C34.5 33 27 40.5 20 44.2 Z" fill="#8A2F2F" />
          <path d="M23 20 C25 18 29 18 31 22 C30 26 28 28 26 30 L24 28 Z" fill="#F6ECD2" />
          <circle cx="20" cy="36" r="4.2" fill="#8A2F2F" stroke="#E8C46A" strokeWidth="1" />
          <circle cx="20" cy="36" r="1.4" fill="#E8C46A" />
        </Shield>
      );
    case "rheinland-pfalz":
      return (
        <Shield field="#F6ECD2">
          <path d="M5.5 8.6 H20 V26 H5.5 Z" fill="#F0E8D8" />
          <path d="M11 12 V22 M8 17 H14" stroke="#2A1E14" strokeWidth="2.4" strokeLinecap="round" />
          <path d="M20 8.6 H34.5 V26 H20 Z" fill="#8A2F2F" />
          <circle cx="27.5" cy="17" r="5" fill="none" stroke="#F6ECD2" strokeWidth="2" />
          <path d="M27.5 12 L27.5 22 M24.5 14.5 L30.5 19.5 M24.5 19.5 L30.5 14.5" stroke="#F6ECD2" strokeWidth="1.4" />
          <path d="M5.5 26 H34.5 V22 C34.5 33 27 40.5 20 44.2 C13 40.5 5.5 33 5.5 22 Z" fill="#E8C46A" />
          <path d="M16 38 C15 32 17 28 20 26 C23 28 25 32 24 38 L21 39 L20 35 L19 39 Z" fill="#8A2F2F" />
        </Shield>
      );
    case "saarland":
      return (
        <Shield field="#F6ECD2">
          <path d="M5.5 8.6 H20 V26 H5.5 Z" fill="#2F5D8A" />
          <path d="M12 22 C11 18 13 14 16 13 C18 16 18 20 17 22 Z" fill="#E8C46A" />
          <path d="M20 8.6 H34.5 V26 H20 Z" fill="#F0E8D8" />
          <path d="M25 12 V22 M22 17 H28" stroke="#2A1E14" strokeWidth="2" />
          <path d="M5.5 26 H20 V44.2 C13 40.5 5.5 33 5.5 22 Z" fill="#F0E8D8" />
          <path d="M10 30 C12 28 16 28 18 32 C16 36 12 38 10 36 Z" fill="#8A2F2F" />
          <path d="M20 26 H34.5 V22 C34.5 33 27 40.5 20 44.2 Z" fill="#E8C46A" />
          <path d="M24 38 C23 32 25 28 28 27 C30 30 30 34 29 38 Z" fill="#8A2F2F" />
        </Shield>
      );
    case "sachsen":
      return (
        <Shield field="#E8C46A">
          <defs>
            <clipPath id={`${ns}-clip`}><path d="M20 3.2 L34.5 8.6 V22 C34.5 33 27 40.5 20 44.2 C13 40.5 5.5 33 5.5 22 V8.6 Z" /></clipPath>
          </defs>
          <g clipPath={`url(#${ns}-clip)`}>
            {[0, 1, 2, 3, 4, 5].map((i) => (
              <rect key={i} y={4 + i * 7} width="40" height="3.5" fill="#1A1A1A" />
            ))}
            <path d="M6 12 C14 20 26 28 34 36" fill="none" stroke="#3E6B52" strokeWidth="4" strokeLinecap="round" />
            <path d="M8 14 L10 10 M14 18 L16 14 M20 22 L22 18 M26 26 L28 22 M32 30 L34 26" stroke="#3E6B52" strokeWidth="1.6" />
          </g>
        </Shield>
      );
    case "sachsen-anhalt":
      return (
        <Shield field="#F0E8D8">
          <path d="M8 30 H32 V38 H8 Z" fill="#6B5A45" />
          <path d="M8 30 L11 24 H15 L18 30 H22 L25 24 H29 L32 30" fill="#6B5A45" />
          <path d="M14 24 C14 18 17 14 20 13 C23 14 26 18 26 24 L23 26 L20 22 L17 26 Z" fill="#1A1A1A" />
          <circle cx="18" cy="17" r="1" fill="#E8C46A" /><circle cx="22" cy="17" r="1" fill="#E8C46A" />
        </Shield>
      );
    case "schleswig-holstein":
      return (
        <Shield field="#E8C46A">
          <path d="M5.5 8.6 H20 V44.2 C13 40.5 5.5 33 5.5 22 Z" fill="#E8C46A" />
          <path d="M11 18 C10 14 12 12 14 12 C15 14 15 17 14 20 Z" fill="#2F5D8A" />
          <path d="M11 28 C10 24 12 22 14 22 C15 24 15 27 14 30 Z" fill="#2F5D8A" />
          <path d="M20 8.6 H34.5 V22 C34.5 33 27 40.5 20 44.2 Z" fill="#8A2F2F" />
          <path d="M24 18 L28 14 L32 18 L30 26 L26 26 Z" fill="#F6ECD2" />
        </Shield>
      );
    case "thueringen":
      return (
        <Shield field="#2F5D8A">
          <defs>
            <linearGradient id={`${ns}-lion`} x1="0" y1="0" x2="0" y2="1">
              <stop offset="0%" stopColor="#8A2F2F" /><stop offset="16%" stopColor="#F6ECD2" />
              <stop offset="33%" stopColor="#8A2F2F" /><stop offset="50%" stopColor="#F6ECD2" />
              <stop offset="66%" stopColor="#8A2F2F" /><stop offset="83%" stopColor="#F6ECD2" />
              <stop offset="100%" stopColor="#8A2F2F" />
            </linearGradient>
          </defs>
          <path d="M15 34 C13 26 15 18 20 15 C25 18 27 26 25 34 L22 36 L20 30 L18 36 Z" fill={`url(#${ns}-lion)`} />
          {[[10, 12], [20, 9], [30, 12], [8, 22], [32, 22], [10, 34], [20, 38], [30, 34]].map(([x, y], i) => (
            <path key={i} d={`M${x} ${y - 2.2} L${x + 0.7} ${y - 0.6} L${x + 2.4} ${y - 0.6} L${x + 1} ${y + 0.5} L${x + 1.5} ${y + 2.1} L${x} ${y + 1.1} L${x - 1.5} ${y + 2.1} L${x - 1} ${y + 0.5} L${x - 2.4} ${y - 0.6} L${x - 0.7} ${y - 0.6} Z`} fill="#F6ECD2" />
          ))}
        </Shield>
      );
    default:
      return null;
  }
}

/** HTML <svg> badge — only used in HTML (chips, info). Never nested inside another SVG. */
export const RegionEmblem = memo(function RegionEmblem({ id, uid = "e", className = "w-7 h-8", title }) {
  if (!BLAZONS[id]) return null;
  const blazon = BLAZONS[id];
  const ns = `${uid}-${id}`;
  return (
    <svg viewBox="0 0 40 48" className={`shrink-0 ${className}`} role="img" aria-label={title || blazon} data-testid={`region-emblem-${id}`}>
      <title>{title || blazon}</title>
      {charge(id, ns)}
    </svg>
  );
});

export const emblemBlazon = (id) => BLAZONS[id] || "";
export const EMBLEM_IDS = Object.keys(BLAZONS);
