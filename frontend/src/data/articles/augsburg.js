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
    image: "/articles/augsburg/hero.svg",
    published: "2026-12-04",
    updated: "2026-12-04",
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
      type: "p",
      text: "Nach [Luther](/spiel/epoche/epoche-04/artikel/luther), Bauernkrieg und Schmalkaldischem Krieg brauchte das Reich eine Ordnung. **1555** versuchte Augsburg genau das: Anerkennung des Luthertums – mit einem klaren Herrschaftsprinzip.",
    },
    {
      type: "p",
      text: "Dieser Artikel ist die Brücke zwischen Reformation und [Dreißigjährigem Krieg](/spiel/epoche/epoche-04/artikel/dreissigjaehriger-krieg).",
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
      type: "p",
      text: "Quiz-Kernformel: **Cuius regio, eius religio** – nicht „Sola scriptura“ und nicht der Westfälische Friede.",
    },
    { type: "h2", id: "cuius-regio", text: "Cuius regio, eius religio" },
    {
      type: "p",
      text: "Der Augsburger Religionsfrieden erkannte das **lutherische Bekenntnis** reichsrechtlich an. Der Landesherr bestimmte die **Konfession seiner Untertanen**.",
    },
    {
      type: "p",
      text: "Das schuf relative Ruhe zwischen katholischen und lutherischen Territorien – gebunden an die Macht der Fürsten, nicht an individuelle Glaubensfreiheit im modernen Sinn.",
    },
    { type: "h2", id: "calvinisten", text: "Die Lücke: Reformierte ausgeschlossen" },
    {
      type: "p",
      text: "**Calvinisten** blieben **ausgeschlossen**. Genau dieses Konfliktpotenzial trug später zum **Dreißigjährigen Krieg** bei.",
    },
    {
      type: "p",
      text: "Merke die Zeitachse: 1555 lutherisch anerkannt – Reformierte erst **1648** im Westfälischen Frieden reichsrechtlich eingeschlossen.",
    },
    { type: "h2", id: "weiter", text: "Ausblick auf 1618–1648" },
    {
      type: "p",
      text: "Als Nächstes: Prager Fenstersturz, schwedischer Eingriff und der Friede von Münster und Osnabrück – im Artikel zum [Dreißigjährigen Krieg](/spiel/epoche/epoche-04/artikel/dreissigjaehriger-krieg).",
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
