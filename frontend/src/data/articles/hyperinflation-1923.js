import { q } from "@/data/helpers";

/** SEO long-form article: Hyperinflation 1923 (Saison 08 / Folge 3 Vertiefung) */
export const ARTICLE_HYPERINFLATION_1923 = {
  id: "hyperinflation-1923",
  episode: "e08-3",
  parent: "krisenjahre-weimar",
  title: "Hyperinflation 1923",
  headline: "Geldentwertung, Ruhrkampf und Ende der Papiermark",
  summary:
    "1923 entwertete sich die deutsche Währung extrem. Kriegsfolgen, Reparationskonflikt und Ruhrbesetzung trieben die Hyperinflation; die Rentenmark beendete den Kollaps.",
  seo: {
    title: "Hyperinflation 1923 | Deutsche Eroberung",
    description:
      "Ursachen, Verlauf und Ende der Hyperinflation 1923 – Kernfakten zu Papiermark, Ruhrkampf und Rentenmark.",
    image: "/articles/hyperinflation-1923/hero.jpg",
    published: "2026-12-04",
    updated: "2026-12-05",
  },
  answer: {
    heading: "Was war die Hyperinflation 1923?",
    text:
      "1923 verlor die Papiermark praktisch allen Wert. Die Hyperinflation hatte Wurzeln in der Kriegsfinanzierung und wurde durch Reparationskonflikte und die Ruhrbesetzung verschärft. Im November 1923 stabilisierte die Einführung der Rentenmark die Währung.",
  },
  takeaways: [
    "Höhepunkt der Hyperinflation: 1923.",
    "Ruhrbesetzung durch Frankreich und Belgien 1923.",
    "Passiver Widerstand und Geldschöpfung verschärften die Krise.",
    "Ersparnisse und Festgeldeinkommen wurden entwertet.",
    "Rentenmark ab November 1923: Stabilisierung.",
  ],
  glossary: [
    { term: "Hyperinflation", text: "Extrem schnelle, extreme Geldentwertung." },
    { term: "Ruhrbesetzung", text: "Besetzung des Ruhrgebiets durch Frankreich und Belgien 1923." },
    { term: "Papiermark", text: "Inflationswährung vor der Stabilisierung 1923." },
    { term: "Rentenmark", text: "Stabilisierungswährung ab November 1923." },
  ],
  promo: {
    products: ["chronistin-tee", "reichskarte-hoodie", "banner-poster", "kaiser-tasse"],
  },
  blocks: [
    {
      type: "figure",
      src: "/articles/hyperinflation-1923/hero.jpg",
      alt: "Hyperinflation 1923: Kollaps der Papiermark",
      width: 1200,
      height: 675,
      caption: "1923 – Geld wird Papier ohne Wert.",
      credit: "Illustration · Deutsche Eroberung",
    },
    {
      type: "p",
      text: "**1923** wird zum Jahr der **Hyperinflation**: Preise explodieren, Löhne hinken hinterher, Vermögen in Geldform schwinden.",
    },
    {
      type: "p",
      text: "Vertiefung zu [Krisenjahren](/spiel/epoche/epoche-08/artikel/krisenjahre-weimar).",
    },
    {
      type: "p",
      text: "Vertiefend u. a. **Feldman, G. D.: The Great Disorder (1997)** und **Winkler, H. A.: Weimar 1918–1933 (1993)**.",
    },
    {
      type: "p",
      text: "Merkspruch: **Ruhrbesetzung 1923** – **passiver Widerstand** – **Papiermark kollabiert** – **Sparer verlieren** – **Rentenmark November 1923**.",
    },
    {
      type: "p",
      text: "Quiz-Fallen: **1923** ≠ **1929** (Weltwirtschaftskrise). **Rentenmark** ≠ Euro. **Frankreich/Belgien** besetzen Ruhr ≠ USA allein.",
    },
    { type: "h2", id: "steckbrief", text: "Steckbrief: Hyperinflation 1923" },
    {
      type: "table",
      caption: "Daten fürs Quiz",
      headers: ["Feld", "Angabe"],
      rows: [
        ["Jahr", "1923 (Höhepunkt)"],
        ["Ruhrbesetzung", "Januar 1923 (Frankreich/Belgien)"],
        ["Reaktion", "passiver Widerstand"],
        ["Währung", "Papiermark entwertet"],
        ["Stabilisierung", "Rentenmark November 1923"],
        ["Opfer", "vor allem Sparer und Festgeldempfänger"],
      ],
    },
    {
      type: "figure",
      src: "/articles/hyperinflation-1923/steckbrief.jpg",
      alt: "Steckbrief Hyperinflation: Ruhrkampf, Papiermark, Rentenmark",
      width: 1200,
      height: 675,
      caption: "Ursachen, Kollaps, Stabilisierung – drei Quizblöcke.",
      credit: "Illustration · Deutsche Eroberung",
    },
    {
      type: "p",
      text: "Die Inflation hatte längere Vorgeschichte; 1923 wurde sie zum gesellschaftlichen Schock.",
    },
    {
      type: "p",
      text: "Quiz: Höhepunkt? → **1923**. Quiz: Wer besetzte das Ruhrgebiet? → **Frankreich und Belgien**.",
    },
    {
      type: "callout",
      title: "Für die Schule",
      text: "Kette: **Ruhrbesetzung** → **passiver Widerstand / Notenpresse** → **Hyperinflation** → **Rentenmark**.",
    },
    {
      type: "p",
      text: "Preise verdoppelten sich zeitweise binnen Tagen. Der Alltag wurde zum Rechenchaos – und zum Trauma.",
    },
    { type: "h2", id: "ursachen", text: "Ursachen und Ruhrkampf" },
    {
      type: "figure",
      src: "/articles/hyperinflation-1923/ursachen.jpg",
      alt: "Ursachen der Hyperinflation: Ruhrbesetzung und passiver Widerstand",
      width: 1200,
      height: 675,
      caption: "Reparationskonflikt und Geldschöpfung – Brandbeschleuniger.",
      credit: "Illustration · Deutsche Eroberung",
    },
    {
      type: "p",
      text: "Bereits der Weltkrieg war stark über Geldschöpfung finanziert worden. **1923** besetzten **Frankreich** und **Belgien** das **Ruhrgebiet**, nachdem Deutschland Reparationslieferungen nicht erfüllt hatte.",
    },
    {
      type: "p",
      text: "Die Reichsregierung rief zum **passiven Widerstand** auf und finanzierte ihn mit der Notenpresse. Die Geldmenge stieg; die Mark stürzte ab.",
    },
    {
      type: "p",
      text: "Ohne Ruhrkampf hätte es Inflation gegeben – mit ihm wurde sie zur Hyperinflation. Beides gehört in die Erklärung.",
    },
    {
      type: "p",
      text: "Quiz: Reaktion auf Ruhrbesetzung? → **Passiver Widerstand**. Quiz: Wert der Papiermark? → **Er kollabierte praktisch**.",
    },
    {
      type: "callout",
      title: "Ursachen stapeln",
      text: "**Kriegsfinanzierung** + **Reparationen** + **Ruhr/Geldschöpfung** = Extremfall 1923.",
    },
    {
      type: "p",
      text: "Industrieproduktion am Rhein und an der Ruhr stockte. Der Staat zahlte Löhne und Unterstützung – und druckte dafür Geld.",
    },
    { type: "h2", id: "folgen", text: "Folgen und Stabilisierung" },
    {
      type: "figure",
      src: "/articles/hyperinflation-1923/folgen.jpg",
      alt: "Folgen der Hyperinflation und Stabilisierung durch Rentenmark",
      width: 1200,
      height: 675,
      caption: "Sparer verlieren – Rentenmark stoppt den Absturz.",
      credit: "Illustration · Deutsche Eroberung",
    },
    {
      type: "p",
      text: "**Sparer**, Rentner und Menschen mit festem Geldeinkommen verloren massiv. Wer Schulden hatte oder Sachwerte besaß, konnte relativ gewinnen – die soziale Ungleichheit und der politische Zorn wuchsen.",
    },
    {
      type: "p",
      text: "Im **November 1923** wurde die **Rentenmark** eingeführt; die Hyperinflation endete. Später folgte die Reichsmark. Das Inflationstrauma prägte das Misstrauen vieler Bürger gegenüber der Republik.",
    },
    {
      type: "p",
      text: "Politisch nährte die Krise Radikalisierungspotenzial – ohne allein „1933 zu erklären“. Die Last blieb in der Erinnerung.",
    },
    {
      type: "p",
      text: "Quiz: Währung November 1923? → **Rentenmark**. Quiz: Wer verlor besonders? → **Sparer und Festgeldempfänger**.",
    },
    {
      type: "p",
      text: "Quiz: Politische Folge? → **Misstrauen und Radikalisierungspotenzial**. Quiz: Parent? → **Krisenjahre**.",
    },
    {
      type: "callout",
      title: "Parent-Thema",
      text: "Gehört zu **[Krisenjahren](/spiel/epoche/epoche-08/artikel/krisenjahre-weimar)**.",
    },
    { type: "h2", id: "weiter", text: "Ausblick" },
    {
      type: "p",
      text: "Zurück zu den [Krisenjahren](/spiel/epoche/epoche-08/artikel/krisenjahre-weimar). Folge 4: [Goldene Zwanziger](/spiel/epoche/epoche-08/artikel/goldene-zwanziger).",
    },
    {
      type: "p",
      text: "Drei Punkte fürs Quiz: **Ruhr 1923** – **Papiermark kollabiert** – **Rentenmark**. Dann: Wissen beweisen.",
    },
  ],
  faq: [
    { q: "Wann war der Höhepunkt der Hyperinflation?", a: "1923." },
    { q: "Wer besetzte 1923 das Ruhrgebiet?", a: "Frankreich und Belgien." },
    { q: "Welche Währung stabilisierte Ende 1923?", a: "Die Rentenmark." },
    { q: "Zu welchem Parent-Thema gehört die Hyperinflation?", a: "Krisenjahre." },
  ],
  sources: [
    "Feldman, G. D.: The Great Disorder, 1997",
    "Winkler, H. A.: Weimar 1918–1933, 1993",
    "Deutsche Eroberung Lexikon: Saison 08 / Hyperinflation 1923",
  ],
  questions: [
    q("Wann war der Höhepunkt der Hyperinflation?", ["1871", "1923", "1949", "1990"], 1, "Extremste Geldentwertung."),
    q("Wer besetzte 1923 das Ruhrgebiet?", ["Nur die USA allein", "Frankreich und Belgien", "Nur die Schweiz", "Nur Polen allein ohne Anlass"], 1, "Reparationskonflikt."),
    q("Wie reagierte die Reichsregierung auf die Ruhrbesetzung?", ["Sofortige Kapitulation ohne Politik", "Mit passivem Widerstand", "Nur mit Hanseprivilegien", "Nur mit 1848"], 1, "Finanzierung über Geldschöpfung."),
    q("Welche Währung wurde im November 1923 eingeführt?", ["Euro", "Rentenmark", "Nur Gulden der Hanse", "Nur Taler Karls V."], 1, "Stabilisierung."),
    q("Wer verlor besonders stark?", ["Nur Burgenbesitzer ohne Geld", "Sparer und Festgeldempfänger", "Nur die Entente", "Nur Kolonialbeamte 1884"], 1, "Entwertung von Geldvermögen."),
    q("Was geschah mit dem Wert der Papiermark?", ["Er stieg unbegrenzt", "Er kollabierte praktisch", "Er blieb wie 1871", "Er wurde zum Goldstandard sofort ohne Krise"], 1, "Hyperinflation."),
    q("Wozu trug die Inflation politisch bei?", ["Nur zur Hanse", "Zu Misstrauen und Radikalisierungspotenzial", "Nur zur Reichsgründung 1871", "Nur zum Wiener Kongress"], 1, "Belastung der Republik."),
    q("Zu welchem Parent-Thema gehört die Hyperinflation?", ["Nur Versailles-Text allein", "Krisenjahre", "Nur Neandertaler", "Nur 1990"], 1, "Vertiefung Folge 3."),
  ],
  body: [
    "1923 entwertete sich die Papiermark extrem; Ruhrbesetzung und Geldschöpfung verschärften die Krise.",
    "Die Rentenmark beendete im November 1923 die Hyperinflation.",
  ],
};
