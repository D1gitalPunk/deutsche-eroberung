import { memo } from "react";

import badenWuerttemberg from "@/assets/wappen/baden-wuerttemberg.png";
import bayern from "@/assets/wappen/bayern.png";
import berlin from "@/assets/wappen/berlin.png";
import brandenburg from "@/assets/wappen/brandenburg.png";
import bremen from "@/assets/wappen/bremen.png";
import hamburg from "@/assets/wappen/hamburg.png";
import hessen from "@/assets/wappen/hessen.png";
import mecklenburgVorpommern from "@/assets/wappen/mecklenburg-vorpommern.png";
import niedersachsen from "@/assets/wappen/niedersachsen.png";
import nordrheinWestfalen from "@/assets/wappen/nordrhein-westfalen.png";
import rheinlandPfalz from "@/assets/wappen/rheinland-pfalz.png";
import saarland from "@/assets/wappen/saarland.png";
import sachsen from "@/assets/wappen/sachsen.png";
import sachsenAnhalt from "@/assets/wappen/sachsen-anhalt.png";
import schleswigHolstein from "@/assets/wappen/schleswig-holstein.png";
import thueringen from "@/assets/wappen/thueringen.png";

/**
 * Official Landeswappen artwork for the 16 Länder (kleines / übliches Schildbild).
 * Used as game badges on the Heimat map — not as official Hoheitszeichen seals.
 */

const EMBLEM_SRC = {
  "baden-wuerttemberg": badenWuerttemberg,
  bayern,
  berlin,
  brandenburg,
  bremen,
  hamburg,
  hessen,
  "mecklenburg-vorpommern": mecklenburgVorpommern,
  niedersachsen,
  "nordrhein-westfalen": nordrheinWestfalen,
  "rheinland-pfalz": rheinlandPfalz,
  saarland,
  sachsen,
  "sachsen-anhalt": sachsenAnhalt,
  "schleswig-holstein": schleswigHolstein,
  thueringen,
};

const BLAZONS = {
  "baden-wuerttemberg": "In Gold drei schreitende schwarze Löwen (Staufer).",
  bayern: "Die weiß-blauen Rauten (Kleines Staatswappen).",
  berlin: "In Silber ein aufgerichteter schwarzer Bär.",
  brandenburg: "In Silber ein roter Adler mit goldener Bewehrung und Kleestängeln.",
  bremen: "In Rot ein silberner Petrusschlüssel.",
  hamburg: "In Rot eine silberne Burg mit drei Türmen und offenem Tor.",
  hessen: "In Blau ein rot-weiß gestreifter, golden bewehrter Löwe (Bunter Löwe).",
  "mecklenburg-vorpommern": "Geviert: Ochsenköpfe (Mecklenburg), Greif (Vorpommern), Adler (Brandenburg).",
  niedersachsen: "In Rot das weiße Sachsenross.",
  "nordrhein-westfalen": "Rheinstrom (grün) · Westfalenpferd (weiß auf rot) · Lippische Rose.",
  "rheinland-pfalz": "Trierer Kreuz · Mainzer Rad · Pfälzer Löwe unter Volkskrone.",
  saarland: "Geviert: Saarbrücker Löwe, Trierer Kreuz, Lothringen, Pfälzer Löwe.",
  sachsen: "Von Schwarz und Gold geteilt, darüber der grüne Rautenkranz.",
  "sachsen-anhalt": "Sächsisches Feld mit Adlerfreiviertel über anhaltischem Bär auf Zinnenmauer.",
  "schleswig-holstein": "Schleswigsche Löwen (blau auf Gold) und holsteinisches Nesselblatt (silbern auf Rot).",
  thueringen: "In Blau ein rot-weiß gestreifter Löwe, umgeben von acht silbernen Sternen.",
};

/** HTML badge — only used in HTML (chips, info, pins). Never nested inside another SVG. */
export const RegionEmblem = memo(function RegionEmblem({ id, uid = "e", className = "w-7 h-8", title }) {
  const src = EMBLEM_SRC[id];
  if (!src) return null;
  const blazon = BLAZONS[id];
  const label = title || blazon;
  return (
    <img
      src={src}
      alt={label}
      title={label}
      data-testid={`region-emblem-${id}`}
      data-uid={uid}
      className={`shrink-0 object-contain ${className}`}
      draggable={false}
    />
  );
});

export const emblemBlazon = (id) => BLAZONS[id] || "";
export const EMBLEM_IDS = Object.keys(BLAZONS);
