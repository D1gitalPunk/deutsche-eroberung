import { q } from "@/data/helpers";

/** SEO long-form article: Der Sachsenspiegel (Saison 03 / Folge 1) */
export const ARTICLE_SACHSENSPIEGEL = {
  id: "sachsenspiegel",
  episode: "e03-1",
  parent: "rudolf",
  title: "Der Sachsenspiegel",
  headline: "Sachsenspiegel: Eike von Repgow, deutsche Rechtssprache und Handschriften",
  summary:
    "Eike von Repgow schrieb um 1220–1235 das in Sachsen geltende Gewohnheitsrecht auf – erstmals in deutscher Sprache statt in Latein. Bebilderte Handschriften zeigen Rechtsvorstellungen der Zeit; Teile wirkten bis ins 19. Jahrhundert nach.",
  seo: {
    title: "Sachsenspiegel: Eike von Repgow & deutsches Recht | Deutsche Eroberung",
    description:
      "Der Sachsenspiegel des Eike von Repgow (um 1220–1235): Gewohnheitsrecht auf Deutsch, bebilderte Handschriften und Nachwirkung bis ins 19. Jahrhundert.",
    image: "/articles/sachsenspiegel/hero.jpg",
    published: "2026-12-04",
    updated: "2026-12-05",
  },
  answer: {
    heading: "Was ist der Sachsenspiegel?",
    text:
      "Der Sachsenspiegel ist das bekannteste Rechtsbuch des Mittelalters im deutschsprachigen Raum. Eike von Repgow zeichnete um 1220–1235 sächsisches Gewohnheitsrecht erstmals auf Deutsch auf; bebilderte Handschriften erklären die Rechtsvorstellungen der Zeit.",
  },
  takeaways: [
    "Autor ist Eike von Repgow; Entstehung um 1220–1235.",
    "Er schrieb geltendes Gewohnheitsrecht in Sachsen auf.",
    "Neu war die deutsche Sprache statt Latein.",
    "Bebilderte Handschriften zeigen, wie Recht verstanden wurde.",
    "Teile des Sachsenspiegels wirkten bis ins 19. Jahrhundert nach.",
  ],
  glossary: [
    { term: "Eike von Repgow", text: "Verfasser des Sachsenspiegels; schrieb um 1220–1235." },
    { term: "Gewohnheitsrecht", text: "Recht, das durch Übung und Überlieferung gilt – hier für Sachsen aufgezeichnet." },
    { term: "Sachsenspiegel", text: "Rechtsbuch; „Spiegel“ meint Abbild des geltenden Rechts." },
    { term: "Cod. Pal. germ. 164", text: "Bebilderte Handschrift in der Universitätsbibliothek Heidelberg." },
  ],
  promo: {
    products: ["chronistin-tee", "reichskarte-hoodie", "banner-poster", "kaiser-tasse"],
  },
  blocks: [
    {
      type: "figure",
      src: "/articles/sachsenspiegel/hero.jpg",
      alt: "Der Sachsenspiegel: Eike von Repgow und deutsches Gewohnheitsrecht im Mittelalter",
      width: 1200,
      height: 675,
      caption: "Eike von Repgow um 1220–1235 – Recht auf Deutsch.",
      credit: "Illustration · Deutsche Eroberung",
    },
    {
      type: "p",
      text: "Während [Rudolf von Habsburg](/spiel/epoche/epoche-03/artikel/rudolf) das Königtum neu ordnet, gehört zur gleichen Epoche ein älteres, aber lange wirksames Werk: der **Sachsenspiegel**. Er ist kein Reichsgesetz, sondern eine Aufzeichnung von **Gewohnheitsrecht**.",
    },
    {
      type: "p",
      text: "Vertiefung zu Folge 1 der [Saison Spätmittelalter & Goldene Bulle](/spiel/epoche/epoche-03), Parent-Thema [Rudolf I. von Habsburg](/spiel/epoche/epoche-03/artikel/rudolf).",
    },
    {
      type: "p",
      text: "Die Heidelberg-Nachkopie **Cod. Pal. germ. 164** ist weltweit eines der bekanntesten bebilderten Exemplare. Für Quiz und Unterricht gilt der Stub des Lexikons.",
    },
    {
      type: "p",
      text: "Merkspruch: **Eike von Repgow** – **1220–1235** – **deutsch** statt Latein – **bebilderte Handschriften** – Nachwirkung bis **19. Jh.**",
    },
    { type: "h2", id: "steckbrief", text: "Steckbrief: Sachsenspiegel" },
    {
      type: "table",
      caption: "Quiz-Fakten auf einen Blick",
      headers: ["Feld", "Angabe"],
      rows: [
        ["Werk", "Sachsenspiegel"],
        ["Autor", "Eike von Repgow"],
        ["Zeit", "um 1220–1235"],
        ["Gegenstand", "Sächsisches Gewohnheitsrecht"],
        ["Sprache", "Deutsch (statt Latein)"],
        ["Besonderheit", "Bebilderte Handschriften"],
      ],
    },
    {
      type: "p",
      text: "Quiz-Fallen: Autor = **Eike von Repgow**, nicht Walther, nicht Einhard; nicht **gedruckt** (Buchdruck erst Gutenberg); nicht **päpstliches** Reichsgesetz.",
    },
    {
      type: "p",
      text: "„Spiegel“ heißt: Das Buch will das Recht **abbilden**, das man ohnehin übt – nicht ein neues Gesetz „erfinden“.",
    },
    {
      type: "callout",
      title: "Für die Schule",
      text: "Vier Merker: Eike von Repgow · 1220–1235 · Deutsch · bebilderte Handschriften.",
    },
    { type: "h2", id: "eike", text: "Eike von Repgow" },
    {
      type: "p",
      text: "**Eike von Repgow** schreibt um **1220–1235** das in Sachsen geltende Gewohnheitsrecht auf. Er ist der Name, den Quiz und Schule mit dem Sachsenspiegel verbinden – nicht Walther von der Vogelweide, nicht Einhard.",
    },
    {
      type: "p",
      text: "Der Text steht in der Tradition mündlich und lokal geübten Rechts. Die Schriftform macht Regeln vergleichbarer und lehrbarer – ein Schritt von Brauch zu Buch.",
    },
    {
      type: "p",
      text: "**Gewohnheitsrecht** gilt durch Übung und Überlieferung in einer Landschaft. Eike dokumentiert das sächsische Recht – er erfindet es nicht als Gesetzgeber im modernen Sinn.",
    },
    {
      type: "p",
      text: "Quiz: Autor = **Eike von Repgow**, Zeit = **1220–1235**, Aufzeichnung = **sächsisches Gewohnheitsrecht**.",
    },
    { type: "h2", id: "deutsch", text: "Erstmals auf Deutsch" },
    {
      type: "figure",
      src: "/articles/sachsenspiegel/deutsch.jpg",
      alt: "Sachsenspiegel in deutscher Sprache: Rechtsbuch statt lateinischer Gelehrtensprache",
      width: 1200,
      height: 675,
      caption: "Neuheit: Recht auf Deutsch statt in Latein.",
      credit: "Illustration · Deutsche Eroberung · keine historische Aufnahme",
    },
    {
      type: "p",
      text: "Das Neue: Der Sachsenspiegel entsteht **in deutscher Sprache**. Rechtsbücher waren sonst meist **lateinisch** – wie an den [Universitäten](/spiel/epoche/epoche-03/artikel/universitaeten) später gelehrt wird.",
    },
    {
      type: "p",
      text: "Damit wird Recht für eine breitere Schicht von Hörern und Lesern zugänglich, die Latein nicht beherrschen. Volks- und Landessprache treten neben die Gelehrtensprache.",
    },
    {
      type: "p",
      text: "Das ist keine „Druck“-Neuheit – Gutenberg kommt erst im 15. Jahrhundert. Die Sprachwahl ist der dokumentierte Durchbruch im 13. Jahrhundert.",
    },
    {
      type: "p",
      text: "Quiz-Kern: Autor = **Eike von Repgow**, Neuheit = **auf Deutsch geschrieben**, sonstige Rechtsbücher meist = **Latein**.",
    },
    {
      type: "callout",
      title: "Sprache merken",
      text: "Sachsenspiegel = Deutsch. Spätere Universitätslehre = meist Latein. Zwei Ebenen – beide prüfungsrelevant.",
    },
    { type: "h2", id: "handschriften", text: "Bebilderte Handschriften" },
    {
      type: "figure",
      src: "/articles/sachsenspiegel/handschriften.jpg",
      alt: "Bebilderte Sachsenspiegel-Handschriften: Bilder erklären Rechtsvorstellungen",
      width: 1200,
      height: 675,
      caption: "Bilder als Didaktik: Recht sichtbar machen.",
      credit: "Illustration · Deutsche Eroberung",
    },
    {
      type: "p",
      text: "**Bebilderte Handschriften** zeigen, wie Recht damals verstanden wurde. Bilder erklären Verfahren, Stände und Streitfälle – visuelle Didaktik vor dem Buchdruck.",
    },
    {
      type: "p",
      text: "Ein bekanntes Exemplar verwahrt die Universitätsbibliothek Heidelberg (**Cod. Pal. germ. 164**). Die Bilder sind keine Dekoration allein: Sie transportieren Rechtsvorstellungen der Zeit.",
    },
    {
      type: "p",
      text: "Stände, Gerichtsabläufe und Sachverhalte werden anschaulich – ähnlich wie später Holzschnitte Werke erklären, aber hier in teurer Handschrift.",
    },
    {
      type: "p",
      text: "Quiz: Bilder zeigen **Rechtsvorstellungen** – keine Landkarten, keine Kochrezepte, keine Sternbilder.",
    },
    {
      type: "callout",
      title: "Bilder = Rechtsverständnis",
      text: "Im Quiz: Bebilderte Handschriften zeigen Rechtsvorstellungen – keine Landkarten, Kochrezepte oder Sternbilder.",
    },
    { type: "h2", id: "nachwirkung", text: "Nachwirkung bis ins 19. Jahrhundert" },
    {
      type: "figure",
      src: "/articles/sachsenspiegel/nachwirkung.jpg",
      alt: "Nachwirkung des Sachsenspiegels: Rechtsbuch mit langem Einfluss bis ins 19. Jahrhundert",
      width: 1200,
      height: 675,
      caption: "Lange Nachwirkung im Rechtsraum Sachsens.",
      credit: "Illustration · Deutsche Eroberung",
    },
    {
      type: "p",
      text: "Der Sachsenspiegel wirkte in Teilen **bis ins 19. Jahrhundert** nach. Er blieb Bezugspunkt für Rechtspraxis und Rechtsgeschichte – weit über das Mittelalter hinaus.",
    },
    {
      type: "p",
      text: "Er galt nicht „in ganz Europa“ und stammte nicht vom Papst. Sein Raum ist der sächsisch geprägte Rechtskreis und dessen Ausstrahlung – nicht ein universales Kirchengesetz.",
    },
    {
      type: "p",
      text: "Für die Einordnung: Rudolf und Karl IV. regieren später im Reich; der Sachsenspiegel ist älter als Rudolfs Wahl, aber Teil derselben Saison als Rechtszeugnis.",
    },
    {
      type: "p",
      text: "Quiz: Nachwirkung = **bis ins 19. Jahrhundert** (in Teilen), nicht nur ein Jahr oder nur bis 1273.",
    },
    { type: "h2", id: "weiter", text: "Was als Nächstes kommt" },
    {
      type: "p",
      text: "Zurück zur Politik: [Rudolf I.](/spiel/epoche/epoche-03/artikel/rudolf) und die Habsburger. Später setzen Universitäten und [Gutenberg](/spiel/epoche/epoche-03/artikel/gutenberg) neue Formen der Wissensverbreitung – Folge 5 und 6 dieser Saison.",
    },
    {
      type: "p",
      text: "Drei Punkte: Eike von Repgow um 1220–1235; Recht auf Deutsch; bebilderte Handschriften. Dann: Wissen beweisen.",
    },
  ],
  faq: [
    { q: "Wer schrieb den Sachsenspiegel?", a: "Eike von Repgow, um 1220–1235." },
    { q: "Was war am Sachsenspiegel neu?", a: "Er war auf Deutsch geschrieben statt auf Latein." },
    { q: "Was zeigen die bebilderten Handschriften?", a: "Rechtsvorstellungen der Zeit." },
    { q: "Wie lange wirkte der Sachsenspiegel nach?", a: "In Teilen bis ins 19. Jahrhundert." },
    { q: "Was zeichnete Eike auf?", a: "Das in Sachsen geltende Gewohnheitsrecht." },
  ],
  sources: [
    "Universitätsbibliothek Heidelberg, Cod. Pal. germ. 164",
    "Deutsche Eroberung Lexikon: Saison 03 / Folge 1",
  ],
  questions: [
    q("Wer schrieb den Sachsenspiegel?", ["Walther von der Vogelweide", "Eike von Repgow", "Widukind", "Einhard"], 1, "Um 1220–1235."),
    q("Was war am Sachsenspiegel neu?", ["Er war auf Deutsch geschrieben", "Er war gedruckt", "Er galt in ganz Europa", "Er stammte vom Papst"], 0, "Rechtsbücher waren sonst meist lateinisch."),
    q("Was zeigen die bebilderten Handschriften des Sachsenspiegels?", ["Landkarten", "Rechtsvorstellungen der Zeit", "Kochrezepte", "Sternbilder"], 1, "Bilder erklärten das Recht."),
    q("Wann entstand der Sachsenspiegel etwa?", ["Um 800", "Um 1220–1235", "Um 1450", "Um 1517"], 1, "Im 13. Jahrhundert."),
    q("Was zeichnete Eike von Repgow auf?", ["Kirchenrecht aus Rom", "Sächsisches Gewohnheitsrecht", "Hanseordnungen", "Die Goldene Bulle"], 1, "Geltendes Recht in Sachsen."),
    q("In welcher Sprache waren Rechtsbücher sonst meist verfasst?", ["Deutsch", "Latein", "Griechisch", "Französisch"], 1, "Der Sachsenspiegel weicht davon ab."),
    q("Wie lange wirkte der Sachsenspiegel in Teilen nach?", ["Nur ein Jahr", "Bis ins 19. Jahrhundert", "Nur bis 1273", "Gar nicht"], 1, "Lange Rechtsnachwirkung."),
    q("Zu welchem Parent-Thema gehört dieser Artikel?", ["Karl IV.", "Rudolf I. von Habsburg", "Gutenberg", "Die Hanse"], 1, "Vertiefung von Folge 1."),
  ],
  body: [
    "Eike von Repgow schrieb um 1220–1235 das in Sachsen geltende Gewohnheitsrecht auf – erstmals in deutscher Sprache statt in Latein.",
    "Bebilderte Handschriften zeigen, wie Recht damals verstanden wurde. Der Sachsenspiegel wirkte in Teilen bis ins 19. Jahrhundert nach.",
  ],
};