import { q } from "@/data/helpers";

/** SEO long-form article: Augsburger Religionsfrieden 1555 (Saison 04) */
export const ARTICLE_AUGSBURG = {
  id: "augsburg",
  parent: null,
  title: "Augsburger Religionsfrieden (1555)",
  headline: "Augsburg 1555: Cuius regio, eius religio – und die Lücke der Reformierten",
  summary:
    "Der Augsburger Religionsfrieden erkannte das lutherische Bekenntnis reichsrechtlich an. Der Landesherr bestimmte die Konfession seiner Untertanen – cuius regio, eius religio. Calvinisten blieben ausgeschlossen; daraus wuchs Konfliktpotenzial bis in den Dreißigjährigen Krieg.",
  seo: {
    title: "Augsburger Religionsfrieden 1555 | Deutsche Eroberung",
    description:
      "Cuius regio, eius religio: lutherische Anerkennung 1555, Bestimmung der Konfession durch den Landesherrn und der Ausschluss der Calvinisten als Konfliktpotenzial.",
    image: "/articles/augsburg/hero.jpg",
    published: "2026-12-04",
    updated: "2026-12-05",
  },
  answer: {
    heading: "Was regelte der Augsburger Religionsfrieden?",
    text:
      "1555 erkannte der Augsburger Religionsfrieden das lutherische Bekenntnis reichsrechtlich an. Der Grundsatz „cuius regio, eius religio“ meint: Der Landesherr bestimmte die Konfession seiner Untertanen. Calvinisten (Reformierte) blieben ausgeschlossen – ein Konfliktpotenzial, das zum Dreißigjährigen Krieg beitrug.",
  },
  takeaways: [
    "1555 erkannte Augsburg das lutherische Bekenntnis reichsrechtlich an.",
    "Der Leitsatz lautet cuius regio, eius religio: Der Landesherr bestimmt die Konfession.",
    "Calvinisten / Reformierte blieben 1555 ausgeschlossen.",
    "Dieser Ausschluss war ein Konfliktpotenzial auf dem Weg zum Dreißigjährigen Krieg.",
    "Erst 1648 wurden die Reformierten im Westfälischen Frieden reichsrechtlich anerkannt.",
  ],
  glossary: [
    { term: "Cuius regio, eius religio", text: "„Wessen Gebiet, dessen Religion“ – der Landesherr bestimmt die Konfession der Untertanen." },
    { term: "Lutherisches Bekenntnis", text: "Die 1555 reichsrechtlich anerkannte protestantische Konfession (Augsburger Konfession)." },
    { term: "Calvinisten / Reformierte", text: "Protestantische Richtung, die 1555 noch ausgeschlossen blieb und erst 1648 anerkannt wurde." },
    { term: "Religionsfrieden", text: "Reichsrechtliche Ordnung der Konfessionsfrage – hier der Augsburger Vergleich von 1555." },
  ],
  promo: {
    products: ["chronistin-tee", "reichskarte-hoodie", "banner-poster", "kaiser-tasse"],
  },
  blocks: [
    {
      type: "figure",
      src: "/articles/augsburg/hero.jpg",
      alt: "Augsburger Religionsfrieden 1555 mit cuius regio eius religio und fragiler Konfessionsordnung",
      width: 1200,
      height: 675,
      caption: "1555 – erster reichsrechtlicher Religionsfrieden.",
      credit: "Illustration · Deutsche Eroberung",
    },
    {
      type: "p",
      text: "Nach [Luther](/spiel/epoche/epoche-04/artikel/luther), Bauernkrieg und Schmalkaldischem Krieg brauchte das Reich eine Ordnung. **1555** versuchte Augsburg genau das: Anerkennung des Luthertums – mit einem klaren Herrschaftsprinzip.",
    },
    {
      type: "p",
      text: "Dieser Artikel ist die Brücke zwischen Reformation und [Dreißigjährigem Krieg](/spiel/epoche/epoche-04/artikel/dreissigjaehriger-krieg). Vertiefend u. a. **Schorn-Schütte, L.: Die Reformation (2016)**.",
    },
    {
      type: "p",
      text: "Merkspruch: **1555 Augsburg** – **cuius regio, eius religio** – **Lutherisch ja** – **Reformierte nein bis 1648**.",
    },
    {
      type: "p",
      text: "Die [Saison Reformation & Religionskriege](/spiel/epoche/epoche-04) endet nicht in Augsburg – aber Augsburg ist die erste große **reichsrechtliche** Konfessionsregel nach dem Schmalkaldischen Krieg.",
    },
    { type: "h2", id: "steckbrief", text: "Steckbrief: Augsburg 1555" },
    {
      type: "table",
      caption: "Kernregeln fürs Quiz",
      headers: ["Feld", "Angabe"],
      rows: [
        ["Jahr", "1555"],
        ["Ort", "Augsburg"],
        ["Anerkennung", "Lutherisches Bekenntnis reichsrechtlich"],
        ["Grundsatz", "Cuius regio, eius religio"],
        ["Bedeutung", "Landesherr bestimmt die Konfession"],
        ["Lücke", "Calvinisten / Reformierte ausgeschlossen"],
      ],
    },
    {
      type: "figure",
      src: "/articles/augsburg/frieden.jpg",
      alt: "Fragile Konfessionsfrieden nach 1555 im Heiligen Römischen Reich",
      width: 1200,
      height: 675,
      caption: "Frieden – aber mit offener Lücke für Reformierte.",
      credit: "Illustration · Deutsche Eroberung",
    },
    {
      type: "p",
      text: "Quiz-Kernformel: **Cuius regio, eius religio** – nicht „Sola scriptura“ und nicht der Westfälische Friede.",
    },
    {
      type: "p",
      text: "Quiz-Fallen: **1555** ≠ **1517** (Thesen) ≠ **1547** (Mühlberg) ≠ **1648** (Westfalen). Vier Daten – vier Bedeutungen.",
    },
    {
      type: "p",
      text: "Augsburg erkannte **katholisches** Bekenntnis weiterhin als Reichsnorm – und fügte **lutherisches** Bekenntnis reichsrechtlich hinzu.",
    },
    {
      type: "callout",
      title: "Für die Schule",
      text: "Merke: **Landesherr bestimmt Konfession** – keine moderne Glaubensfreiheit jedes Einzelnen.",
    },
    { type: "h2", id: "cuius-regio", text: "Cuius regio, eius religio" },
    {
      type: "figure",
      src: "/articles/augsburg/cuius.jpg",
      alt: "Cuius regio eius religio: Landesherr bestimmt die Konfession der Untertanen seit Augsburg 1555",
      width: 1200,
      height: 675,
      caption: "Wessen Gebiet, dessen Religion.",
      credit: "Illustration · Deutsche Eroberung · keine historische Aufnahme",
    },
    {
      type: "p",
      text: "Der Augsburger Religionsfrieden erkannte das **lutherische Bekenntnis** reichsrechtlich an. Der Landesherr bestimmte die **Konfession seiner Untertanen**.",
    },
    {
      type: "p",
      text: "Quiz: Welcher Grundsatz? → **Cuius regio, eius religio** – nicht Pacta sunt servanda, nicht Divide et impera.",
    },
    {
      type: "p",
      text: "Das schuf relative Ruhe zwischen katholischen und lutherischen Territorien – gebunden an die Macht der Fürsten, nicht an individuelle Glaubensfreiheit im modernen Sinn.",
    },
    {
      type: "p",
      text: "Kaiser **Karl V.** und die Reichsstände einigten sich nach jahrelangen Konfessionskriegen – der Frieden ist **Kompromiss**, nicht Sieg einer Seite.",
    },
    {
      type: "callout",
      title: "Nicht verwechseln",
      text: "**Augsburg 1555** regelt Konfession im Reich – **Westfalen 1648** schließt Reformierte ein und beendet den Dreißigjährigen Krieg.",
    },
    {
      type: "p",
      text: "Untertanen konnten unter Umständen auswandern (**ius emigrandi**) – trotzdem bleibt das Prinzip: **Territoriale Konfession** durch den Herrscher.",
    },
    { type: "h2", id: "calvinisten", text: "Die Lücke: Reformierte ausgeschlossen" },
    {
      type: "figure",
      src: "/articles/augsburg/calvinisten.jpg",
      alt: "Calvinisten und Reformierte blieben beim Augsburger Religionsfrieden 1555 ausgeschlossen",
      width: 1200,
      height: 675,
      caption: "Reformierte – erst 1648 reichsrechtlich anerkannt.",
      credit: "Illustration · Deutsche Eroberung",
    },
    {
      type: "p",
      text: "**Calvinisten** blieben **ausgeschlossen**. Genau dieses Konfliktpotenzial trug später zum **Dreißigjährigen Krieg** bei.",
    },
    {
      type: "p",
      text: "Quiz: Welche Konfession erst **1648**? → **Reformierte (Calvinisten)** – Lutheraner waren 1555 schon anerkannt.",
    },
    {
      type: "p",
      text: "Merke die Zeitachse: 1555 lutherisch anerkannt – Reformierte erst **1648** im Westfälischen Frieden reichsrechtlich eingeschlossen.",
    },
    {
      type: "p",
      text: "Calvinistische Territorien und Herrscher standen **außerhalb** der Augsburger Zweiteilung – ein struktureller Grund für spätere Spannungen in Böhmen und anderswo.",
    },
    {
      type: "callout",
      title: "Stub-Kern Lücke",
      text: "**1555** = Lutheraner rein · **Reformierte** warten bis **Westfalen** – typische Prüfungsfalle.",
    },
    { type: "h2", id: "weiter", text: "Ausblick auf 1618–1648" },
    {
      type: "p",
      text: "Als Nächstes: Prager Fenstersturz, schwedischer Eingriff und der Friede von Münster und Osnabrück – im Artikel zum [Dreißigjährigen Krieg](/spiel/epoche/epoche-04/artikel/dreissigjaehriger-krieg).",
    },
    {
      type: "p",
      text: "Von [Luther 1517](/spiel/epoche/epoche-04/artikel/luther) über **Augsburg 1555** bis **1618**: Die ausgeschlossenen Reformierten bleiben der rote Faden.",
    },
    {
      type: "p",
      text: "Drei Punkte: **cuius regio** – **Lutherisch anerkannt** – **Reformierte ausgeschlossen**. Dann: Wissen beweisen.",
    },
  ],
  faq: [
    { q: "Welcher Grundsatz gehört zu Augsburg 1555?", a: "Cuius regio, eius religio – der Landesherr bestimmt die Konfession." },
    { q: "Welche Konfession wurde 1555 anerkannt?", a: "Das lutherische Bekenntnis." },
    { q: "Wer blieb ausgeschlossen?", a: "Calvinisten / Reformierte." },
    { q: "Wann wurden die Reformierten reichsrechtlich anerkannt?", a: "1648 im Westfälischen Frieden." },
  ],
  sources: [
    "Schorn-Schütte, L.: Die Reformation, 2016",
    "Deutsche Eroberung Lexikon: Saison 04 / Augsburg",
  ],
  questions: [
    q("Welcher Grundsatz wird mit dem Augsburger Religionsfrieden verbunden?", ["Pacta sunt servanda", "Cuius regio, eius religio", "Divide et impera", "Sola scriptura"], 1, "Der Landesherr bestimmte die Konfession."),
    q("Welche Konfession wurde erst 1648 reichsrechtlich anerkannt?", ["Lutheraner", "Katholiken", "Reformierte (Calvinisten)", "Täufer"], 2, "Der Westfälische Friede schloss die Reformierten ein."),
    q("Gegen wen kämpfte der Schmalkaldische Bund?", ["Kaiser Karl V.", "Die Osmanen", "Frankreich", "Die Hanse"], 0, "Der Kaiser besiegte den protestantischen Bund 1547 bei Mühlberg."),
    q("In welchem Jahr veröffentlichte Luther seine 95 Thesen?", ["1505", "1517", "1521", "1530"], 1, "Am 31. Oktober 1517 – heute Reformationstag."),
  ],
  body: [
    "Der Augsburger Religionsfrieden erkannte das lutherische Bekenntnis reichsrechtlich an. Der Landesherr bestimmte die Konfession seiner Untertanen.",
    "Calvinisten blieben ausgeschlossen – ein Konfliktpotenzial, das zum Dreißigjährigen Krieg beitrug.",
  ],
};