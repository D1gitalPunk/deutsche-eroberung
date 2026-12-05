import { q } from "@/data/helpers";

/** SEO long-form article: Soldatenkönig (Saison 05 / Folge 3 Vertiefung) */
export const ARTICLE_SOLDATENKOENIG = {
  id: "soldatenkoenig",
  episode: "e05-3",
  parent: "koenig-in-preussen",
  title: "Soldatenkönig",
  headline: "Friedrich Wilhelm I. 1713–1740: Armee, Sparsamkeit, Beamtenstaat",
  summary:
    "Friedrich Wilhelm I. (1713–1740), der „Soldatenkönig“, vergrößerte die preußische Armee, sparte am Hof und baute einen strengen Beamtenstaat auf. Das Kantonsystem und die „Langen Kerls“ prägen sein Bild.",
  seo: {
    title: "Soldatenkönig Friedrich Wilhelm I. 1713–1740 | Deutsche Eroberung",
    description:
      "Friedrich Wilhelm I.: stehendes Heer, Kantonsystem, Beamtenstaat und Lange Kerls – Preußens innere Stärkung vor 1740.",
    image: "/articles/soldatenkoenig/hero.jpg",
    published: "2026-12-04",
    updated: "2026-12-05",
  },
  answer: {
    heading: "Wer war der Soldatenkönig?",
    text:
      "Friedrich Wilhelm I. regierte Preußen von 1713 bis 1740. Er gilt als Soldatenkönig, weil er die Armee massiv ausbaute, den Hof einschränkte und Verwaltung sowie Disziplin streng organisierte – Grundlage für die Kriege seines Sohnes Friedrich II.",
  },
  takeaways: [
    "Friedrich Wilhelm I. regierte 1713–1740; Beiname Soldatenkönig.",
    "Er vergrößerte die Armee stark und sparte am Hof.",
    "Kantonsystem: Rekrutierung nach Landeskantonen.",
    "Strenger Beamtenstaat und „General-Ober-Finanz-Kriegs- und Domänendirektorium“.",
    "Bekannt auch für die „Langen Kerls“ (Potsdamer Riesengarde).",
  ],
  glossary: [
    { term: "Soldatenkönig", text: "Beiname Friedrich Wilhelms I. (1713–1740) wegen seiner Heerespolitik." },
    { term: "Kantonsystem", text: "Rekrutierungssystem: Kantone stellten Soldaten für Regimenter." },
    { term: "Lange Kerls", text: "Besonders große Soldaten der Potsdamer Riesengarde." },
    { term: "Beamtenstaat", text: "Strenge, zentral gelenkte Verwaltung im Dienst des Königs." },
  ],
  promo: {
    products: ["chronistin-tee", "reichskarte-hoodie", "banner-poster", "kaiser-tasse"],
  },
  blocks: [
    {
      type: "figure",
      src: "/articles/soldatenkoenig/hero.jpg",
      alt: "Soldatenkönig Friedrich Wilhelm I.: Armee, Kantonsystem und Beamtenstaat",
      width: 1200,
      height: 675,
      caption: "1713–1740 – Armee und Verwaltung vor Friedrich II.",
      credit: "Illustration · Deutsche Eroberung",
    },
    {
      type: "p",
      text: "Nach dem Prunk **Friedrichs I.** (Krönung [König in Preußen](/spiel/epoche/epoche-05/artikel/koenig-in-preussen) **1701**) kam der Schnitt: **Friedrich Wilhelm I.** (1713–1740) sparte, drillte und verwaltete. Zeitgenossen und Nachwelt nannten ihn den **Soldatenkönig**.",
    },
    {
      type: "p",
      text: "Vertiefung zu [König in Preußen](/spiel/epoche/epoche-05/artikel/koenig-in-preussen) in Folge 3 der [Saison Absolutismus & Aufstieg Preußens](/spiel/epoche/epoche-05). Danach: [Friedrich II. und Schlesien](/spiel/epoche/epoche-05/artikel/friedrich-ii-schlesien).",
    },
    {
      type: "p",
      text: "Vertiefend u. a. **Clark, C.: Preußen. Aufstieg und Niedergang (2007)** und **Büsch, O.: Militärsystem und Sozialleben im alten Preußen (1962)**.",
    },
    {
      type: "p",
      text: "Merkspruch: **1713–1740** – **Armee vergrößern** – **Kantonsystem** – **Beamtenstaat** – **Lange Kerls** – **Sparsamkeit am Hof**.",
    },
    {
      type: "p",
      text: "Quiz-Fallen: **Friedrich Wilhelm I.** (Soldatenkönig) ≠ **Friedrich Wilhelm** (Großer Kurfürst 1640–1688) ≠ **Friedrich I.** (1701–1713) ≠ **Friedrich II.** (1740–1786, „Alter Fritz“).",
    },
    { type: "h2", id: "steckbrief", text: "Steckbrief: Friedrich Wilhelm I." },
    {
      type: "table",
      caption: "Daten fürs Quiz",
      headers: ["Feld", "Angabe"],
      rows: [
        ["Person", "Friedrich Wilhelm I."],
        ["Beiname", "Soldatenkönig"],
        ["Regierungszeit", "1713–1740"],
        ["Schwerpunkte", "Armee, Sparsamkeit, Beamtenstaat"],
        ["Rekrutierung", "Kantonsystem"],
        ["Nachfolger", "Friedrich II. ab 1740"],
      ],
    },
    {
      type: "p",
      text: "Er übernahm **1713** nach dem Tod **Friedrichs I.** – nicht 1701 und nicht 1740. Sein Sohn **Friedrich II.** bestieg **1740** den Thron und nutzte sofort das militärische Erbe.",
    },
    {
      type: "p",
      text: "Er führte kaum **Angriffskriege** – sein Erbe war die **innere Stärke**: Heer, Kasse, Verwaltung. Das unterscheidet ihn von Friedrich II., der Schlesien eroberte.",
    },
    {
      type: "p",
      text: "Quiz: Wann regierte der Soldatenkönig? → **1713–1740** – nicht 1640–1688 (Großer Kurfürst), nicht 1701–1713 (Friedrich I.).",
    },
    {
      type: "p",
      text: "Quiz: Welchen Beinamen trägt Friedrich Wilhelm I.? → **Soldatenkönig** – nicht „Großer Kurfürst“, nicht „Alter Fritz“ (das ist Friedrich II.).",
    },
    {
      type: "callout",
      title: "Für die Schule",
      text: "Vier Merker: 1713–1740 · Kantonsystem · Beamtenstaat · Hof sparen, Armee wachsen.",
    },
    {
      type: "p",
      text: "Das stehende Heer stammt vom [Großen Kurfürsten](/spiel/epoche/epoche-05/artikel/grosser-kurfuerst); der Soldatenkönig **systematisierte** Rekrutierung (Kantone) und **Zentralverwaltung**.",
    },
    { type: "h2", id: "armee", text: "Armee und Kantonsystem" },
    {
      type: "figure",
      src: "/articles/soldatenkoenig/armee.jpg",
      alt: "Preußische Armee und Kantonsystem unter Friedrich Wilhelm I.",
      width: 1200,
      height: 675,
      caption: "Kantone, Regimenter, Disziplin.",
      credit: "Illustration · Deutsche Eroberung · keine historische Aufnahme",
    },
    {
      type: "p",
      text: "Die preußische **Armee** wuchs unter ihm auf eine der **größten Europas** bezogen auf die Bevölkerungszahl. Soldaten galten als sichtbares Ziel absolutistischer Politik – „Preußen ist ein kasernierter Staat“, sagte man später.",
    },
    {
      type: "p",
      text: "Das **Kantonsystem** wies Landstrichen **Regimenter** zu und regelte die **Aushebung**: jeder Kanton musste Rekruten stellen. So blieb das Heer bezahlbar und planbar – im Gegensatz zu reinen Söldnerheeren.",
    },
    {
      type: "p",
      text: "Berühmt – und teuer – war die Potsdamer **Riesengarde** der **„Langen Kerls“**: besonders große Soldaten, die der König gezielt anwarb oder „sammelte“. Symbol für seine Soldatenfixierung, nicht für die Kernlogistik des Heeres.",
    },
    {
      type: "p",
      text: "Quiz: „Was ist das Kantonsystem?“ → **Rekrutierung nach Landeskantonen für Regimenter** – nicht nur Steuersystem, nicht Universität, nicht Friedensvertrag.",
    },
    {
      type: "p",
      text: "Quiz: „Wen sammelte er als Lange Kerls?“ → **Besonders große Soldaten** – Potsdamer Riesengarde, nicht Gelehrte oder Kaufleute.",
    },
    {
      type: "p",
      text: "Quiz: „Was kürzte er besonders?“ → **Hofausgaben** – nicht die Armee. Die Armee wurde eher **ausgebaut**.",
    },
    {
      type: "callout",
      title: "Nicht verwechseln",
      text: "**Großer Kurfürst** = stehendes Heer als Fundament · **Soldatenkönig** = Kantonsystem, Größe und Drill · **Friedrich II.** = Einsatz im Schlesischen Krieg.",
    },
    {
      type: "p",
      text: "Büsch und Clark erklären: Das Militärsystem verband **adelige Offiziere**, **bäuerliche Rekruten** und **königliche Kontrolle** – typisch für den **preußischen Sonderweg** vor 1806.",
    },
    { type: "h2", id: "verwaltung", text: "Beamtenstaat und Sparsamkeit" },
    {
      type: "figure",
      src: "/articles/soldatenkoenig/verwaltung.jpg",
      alt: "Beamtenstaat und General-Ober-Finanz-Kriegs- und Domänendirektorium",
      width: 1200,
      height: 675,
      caption: "Zentralverwaltung und Sparsamkeit.",
      credit: "Illustration · Deutsche Eroberung",
    },
    {
      type: "p",
      text: "Friedrich Wilhelm I. **kürzte Hofausgaben** und forderte **Gehorsam** von Beamten und Offizieren. Prunk aus der Zeit Friedrichs I. wurde reduziert – Geld floss eher in Sold und Verwaltung.",
    },
    {
      type: "p",
      text: "Die Zentralverwaltung wurde gestrafft – oft unter dem Schlagwort **Beamtenstaat** zusammengefasst: klare Hierarchie, Pflicht, Kontrolle, Dienst am König.",
    },
    {
      type: "p",
      text: "Das **General-Ober-Finanz-Kriegs- und Domänendirektorium** (ab **1723**) bündelte **Finanz-** und **Domänenverwaltung** unter einer Spitze. Weniger Parallelbehörden, mehr Durchgriff des Monarchen.",
    },
    {
      type: "p",
      text: "Quiz: „Was prägte seine Herrschaft innen?“ → **Einen strengen Beamtenstaat** – nicht Anarchie, nicht Demokratie, nicht Hanse.",
    },
    {
      type: "p",
      text: "Quiz: „Führte er große Angriffskriege?“ → **Nein, er stärkte vor allem Heer und Staat** – Friedrich II. führte die Kriege.",
    },
    {
      type: "p",
      text: "Disziplin galt auch am Hof: Der König galt als hart, oft grob – und als Vorbild für einen **sparsamen**, **militärisch geprägten** Staat.",
    },
    {
      type: "callout",
      title: "Gegenstück zur Krönung",
      text: "Friedrich I. (**1701**) = Rang und Prunk · Friedrich Wilhelm I. (**1713**) = Armee, Kasse, Beamte – beides gehört zur Hohenzollern-Entwicklung.",
    },
    {
      type: "p",
      text: "Die **Kriegskasse** und effiziente Steuererhebung waren Voraussetzung dafür, dass **1740** sofort Krieg geführt werden konnte – ohne jahrelangen Neubau des Staatsapparats.",
    },
    { type: "h2", id: "erbe", text: "Erbe für Friedrich II." },
    {
      type: "figure",
      src: "/articles/soldatenkoenig/erbe.jpg",
      alt: "Erbe des Soldatenkönigs: Heer, Kriegskasse und Verwaltung für Friedrich II.",
      width: 1200,
      height: 675,
      caption: "1740 – bereit für Schlesien.",
      credit: "Illustration · Deutsche Eroberung",
    },
    {
      type: "p",
      text: "**1740** hinterließ er seinem Sohn eine **gefüllte Kriegskasse**, ein **trainiertes Heer** und eine **funktionierende Verwaltung** – ohne selbst große Eroberungen gemacht zu haben.",
    },
    {
      type: "p",
      text: "Genau dieses Erbe nutzte **Friedrich II.** sofort im **Ersten Schlesischen Krieg** – siehe [Friedrich II. und Schlesien](/spiel/epoche/epoche-05/artikel/friedrich-ii-schlesien).",
    },
    {
      type: "p",
      text: "Quiz: „Wer folgte ihm 1740?“ → **Friedrich II.** – Beginn der Schlesischen Kriege, nicht Leopold I. oder Friedrich I.",
    },
    {
      type: "p",
      text: "Quiz: „Was hinterließ er Friedrich II.?“ → **Heer, Kasse und Beamtenapparat** – die klassische Schulantwort.",
    },
    {
      type: "p",
      text: "Ohne Soldatenkönig wäre Friedrich II. politisch und militärisch schwächer in den Konflikten mit **Maria Theresia** und den anderen Großmächten eingestiegen.",
    },
    {
      type: "callout",
      title: "Saison-Kette",
      text: "[Westfälischer Friede](/spiel/epoche/epoche-05/artikel/westfaelischer-friede) → [Großer Kurfürst](/spiel/epoche/epoche-05/artikel/grosser-kurfuerst) → [König in Preußen](/spiel/epoche/epoche-05/artikel/koenig-in-preussen) → **Soldatenkönig** → Friedrich II.",
    },
    {
      type: "p",
      text: "Clark: Der Soldatenkönig ist der **archaische** Pol des preußischen Absolutismus – Disziplin und Dienst –, bevor Friedrich II. den **aufgeklärten** Absolutismus und die Kriegsdiplomatie in den Vordergrund stellt.",
    },
    { type: "h2", id: "weiter", text: "Ausblick" },
    {
      type: "p",
      text: "Weiter zu [Friedrich II. und Schlesien](/spiel/epoche/epoche-05/artikel/friedrich-ii-schlesien): **1740** beginnt die Auseinandersetzung mit Österreich um die reiche Provinz **Schlesien**.",
    },
  ],
  faq: [
    { q: "Wann regierte der Soldatenkönig?", a: "1713–1740." },
    { q: "Was ist das Kantonsystem?", a: "Ein Rekrutierungssystem nach Landeskantonen für Regimenter." },
    { q: "Wer waren die Langen Kerls?", a: "Besonders große Soldaten der Potsdamer Riesengarde." },
    { q: "Was hinterließ er Friedrich II.?", a: "Heer, Kasse und Beamtenapparat." },
  ],
  sources: [
    "Clark, C.: Preußen. Aufstieg und Niedergang, 2007",
    "Büsch, O.: Militärsystem und Sozialleben im alten Preußen, 1962",
    "Deutsche Eroberung Lexikon: Saison 05 / Soldatenkönig",
  ],
  questions: [
    q("Wann regierte Friedrich Wilhelm I.?", ["1640–1688", "1701–1713", "1713–1740", "1740–1786"], 2, "Beiname Soldatenkönig."),
    q("Welchen Beinamen trägt Friedrich Wilhelm I.?", ["Großer Kurfürst", "Soldatenkönig", "Alter Fritz", "Barbarossa"], 1, "Wegen Heerespolitik und Disziplin."),
    q("Was ist das Kantonsystem?", ["Nur ein Steuersystem", "Rekrutierung nach Landeskantonen", "Eine Universität", "Ein Friedensvertrag"], 1, "Regimenter wurden Kantonen zugeordnet."),
    q("Wen sammelte der König als „Lange Kerls“?", ["Nur Gelehrte", "Besonders große Soldaten", "Nur Kaufleute", "Nur Bauern"], 1, "Potsdamer Riesengarde."),
    q("Was kürzte er besonders?", ["Die Armee", "Die Hofausgaben", "Nur die Kirchen", "Nur die Schulen"], 1, "Sparsamkeit am Hof."),
    q("Was prägte seine Herrschaft innen?", ["Nur Anarchie", "Einen strengen Beamtenstaat", "Nur Demokratie", "Nur die Hanse"], 1, "Zentrale Verwaltung und Disziplin."),
    q("Führte er große Angriffskriege?", ["Ja, um ganz Europa", "Nein, er stärkte vor allem Heer und Staat", "Nur gegen China", "Nur zur See"], 1, "Das Erbe nutzte Friedrich II."),
    q("Wer folgte ihm 1740?", ["Friedrich I.", "Friedrich II.", "Leopold I.", "Joseph II."], 1, "Beginn der Schlesischen Kriege."),
  ],
  body: [
    "Friedrich Wilhelm I. (1713–1740), der Soldatenkönig, baute Armee und Beamtenstaat aus und sparte am Hof.",
    "Kantonsystem und Lange Kerls prägen sein Bild; 1740 erbte Friedrich II. Heer und Kasse.",
  ],
};