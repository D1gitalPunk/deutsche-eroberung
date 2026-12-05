import { q } from "@/data/helpers";

/** SEO long-form article: Befreiungskriege (Saison 06 / Folge 2) */
export const ARTICLE_BEFREIUNGSKRIEGE = {
  id: "befreiungskriege",
  episode: "e06-2",
  parent: null,
  title: "Befreiungskriege",
  headline: "1813–1815: Leipzig, deutsche Koalition gegen Napoleon, Weg zum Wiener Kongress",
  summary:
    "In den Befreiungskriegen 1813–1815 kämpften Preußen, Österreich und weitere Mächte gegen Napoleon. Die Völkerschlacht bei Leipzig 1813 war entscheidend; 1815 folgte Waterloo. Der Wiener Kongress ordnete Europa neu.",
  seo: {
    title: "Befreiungskriege 1813–1815: Leipzig & Waterloo | Deutsche Eroberung",
    description:
      "Befreiungskriege 1813–1815, Völkerschlacht bei Leipzig, Waterloo aus deutscher Sicht und Prelude zum Wiener Kongress – Kernfakten.",
    image: "/articles/befreiungskriege/hero.jpg",
    published: "2026-12-04",
    updated: "2026-12-05",
  },
  answer: {
    heading: "Was waren die Befreiungskriege?",
    text:
      "Die Befreiungskriege 1813–1815 waren die Kriege der Koalition gegen Napoleon nach dem Russlandfeldzug. Höhepunkt war die Völkerschlacht bei Leipzig im Oktober 1813. 1815 siegten die Verbündeten bei Waterloo; der Wiener Kongress gestaltete die Nachkriegsordnung.",
  },
  takeaways: [
    "Befreiungskriege: 1813–1815 gegen Napoleon.",
    "Völkerschlacht bei Leipzig: Oktober 1813.",
    "Preußen und Österreich kämpften in der Koalition.",
    "Waterloo 1815: endgültige Niederlage Napoleons; preußische Truppen unter Blücher.",
    "Danach: Neuordnung Europas auf dem Wiener Kongress.",
  ],
  glossary: [
    { term: "Befreiungskriege", text: "Kriege 1813–1815 der Koalition gegen Napoleon; in Deutschland oft so genannt." },
    { term: "Völkerschlacht", text: "Schlacht bei Leipzig, 16.–19. Oktober 1813." },
    { term: "Blücher", text: "Preußischer Feldmarschall; beteiligt an Leipzig und Waterloo." },
    { term: "Wiener Kongress", text: "1814/15; Neuordnung Europas nach Napoleon." },
  ],
  promo: {
    products: ["chronistin-tee", "reichskarte-hoodie", "banner-poster", "kaiser-tasse"],
  },
  blocks: [
    {
      type: "figure",
      src: "/articles/befreiungskriege/hero.jpg",
      alt: "Befreiungskriege 1813–1815: Koalition gegen Napoleon, Leipzig und Waterloo",
      width: 1200,
      height: 675,
      caption: "1813–1815 – Wendepunkt nach dem Ende des Alten Reichs.",
      credit: "Illustration · Deutsche Eroberung",
    },
    {
      type: "p",
      text: "Nach dem Scheitern des **Russlandfeldzugs 1812** wendet sich das Blatt. **1813–1815** kämpfen europäische Mächte – darunter **Preußen**, **Österreich** und Russland – in den **Befreiungskriegen** gegen **Napoleon**.",
    },
    {
      type: "p",
      text: "Folge 2 der [Saison Napoleon & Deutsche Einigung](/spiel/epoche/epoche-06), nach [Ende des Alten Reichs](/spiel/epoche/epoche-06/artikel/ende-altes-reich). Vertiefung: [Leipzig 1813](/spiel/epoche/epoche-06/artikel/leipzig-1813) · danach [Deutscher Bund](/spiel/epoche/epoche-06/artikel/deutscher-bund).",
    },
    {
      type: "p",
      text: "Vertiefend u. a. **Planert, U.: Der Mythos vom Befreiungskrieg (2007)** und **Clark, C.: Preußen. Aufstieg und Niedergang (2007)**.",
    },
    {
      type: "p",
      text: "Merkspruch: **Russlandfeldzug 1812** – **Befreiungskriege 1813–1815** – **Leipzig Oktober 1813** – **Waterloo 18. Juni 1815** – **Wiener Kongress**.",
    },
    {
      type: "p",
      text: "Quiz-Fallen: **Befreiungskriege 1813–1815** ≠ **Napoleonische Kriege 1803–1815** (gesamter Zeitraum) ≠ **1806 Jena** (Preußenniederlage) ≠ **Deutscher Krieg 1866**. **Blücher** (Waterloo) ≠ **Bismarck** (Politik ab Mitte 19. Jh.).",
    },
    { type: "h2", id: "steckbrief", text: "Steckbrief: Befreiungskriege" },
    {
      type: "table",
      caption: "Daten fürs Quiz",
      headers: ["Feld", "Angabe"],
      rows: [
        ["Zeitraum", "1813–1815"],
        ["Gegner", "Napoleon / Frankreich"],
        ["SchlüsselSchlacht", "Leipzig, Oktober 1813"],
        ["Ende", "Waterloo 1815"],
        ["Preußischer Feldherr", "Blücher"],
        ["Danach", "Wiener Kongress 1814/15"],
      ],
    },
    {
      type: "figure",
      src: "/articles/befreiungskriege/steckbrief.jpg",
      alt: "Steckbrief Befreiungskriege: Zeitraum, Koalition und Wendepunkte",
      width: 1200,
      height: 675,
      caption: "1813–1815 – Koalition, Leipzig, Waterloo, Kongress.",
      credit: "Illustration · Deutsche Eroberung",
    },
    {
      type: "p",
      text: "Der Begriff **„Befreiungskriege“** betont die **deutsche Perspektive**: Befreiung von **französischer Vorherrschaft** nach Rheinbund und Besatzung. Zugleich blieb eine **deutsche Einheit** politisch unerfüllt – der Wiener Kongress schuf den Deutschen Bund, keinen Nationalstaat.",
    },
    {
      type: "p",
      text: "Quiz: Wann fanden die Befreiungskriege statt? → **1813–1815** – nicht 1806–1807 (Frühphase), nicht 1848–1849 (Revolution), nicht 1864–1871 (Einigungskriege).",
    },
    {
      type: "p",
      text: "Quiz: Gegen wen kämpften die Verbündeten? → **Napoleon** – nicht Bismarck, nicht Wilhelm I. (der kam später), nicht die Hanse.",
    },
    {
      type: "callout",
      title: "Für die Schule",
      text: "Vier Merker: **1813–1815** · **Leipzig** Oktober **1813** · **Waterloo** **1815** · **Blücher** und **Wiener Kongress**.",
    },
    {
      type: "p",
      text: "Preußen trat unter **Friedrich Wilhelm III.** wieder in die Koalition ein – nach Reformen (u. a. unter **Stein** und **Hardenberg**) und dem **Aufruf „An mein Volk“ (1813)**. Landwehr, Patriotismus und andere Mächte machten die Koalition schlagkräftiger als 1806.",
    },
    {
      type: "p",
      text: "Österreich schloss sich unter **Metternich** der Koalition an – nicht aus nationaler Begeisterung allein, sondern aus **Machtgleichgewichts**denken. Die gemeinsame Sache war die Beendigung der napoleonischen Dominanz.",
    },
    { type: "h2", id: "leipzig", text: "Leipzig 1813" },
    {
      type: "figure",
      src: "/articles/befreiungskriege/leipzig.jpg",
      alt: "Völkerschlacht bei Leipzig 1813: Koalition besiegt Napoleon",
      width: 1200,
      height: 675,
      caption: "16.–19. Oktober 1813 – Wendepunkt in Deutschland.",
      credit: "Illustration · Deutsche Eroberung · keine historische Aufnahme",
    },
    {
      type: "p",
      text: "Die **Völkerschlacht bei Leipzig** (**16.–19. Oktober 1813**) war eine der **größten Schlachten** der Epoche. Die Verbündeten – darunter **Preußen**, **Österreich**, **Russland** und **Schweden** – besiegten **Napoleon** auf deutschem Boden.",
    },
    {
      type: "p",
      text: "Details zum Verlauf: [Leipzig 1813](/spiel/epoche/epoche-06/artikel/leipzig-1813). Der Sieg öffnete den Weg nach Westen, trieb Napoleon über den Rhein zurück und trug zum **Zusammenbruch des Rheinbundsystems** bei.",
    },
    {
      type: "p",
      text: "Quiz: Wann war die Völkerschlacht bei Leipzig? → **16.–19. Oktober 1813** – nicht 1806, nicht 18. Juni 1815 (Waterloo), nicht März 1848.",
    },
    {
      type: "p",
      text: "Quiz: Welcher preußische Feldherr war bei Leipzig und Waterloo entscheidend? → **Blücher** (Gebhard Leberecht von Blücher) – nicht Bismarck, nicht Metternich, nicht Moltke (der kämpfte in den 1860er Jahren).",
    },
    {
      type: "callout",
      title: "Nicht verwechseln",
      text: "**Leipzig 1813** (Völkerschlacht, Krieg gegen Napoleon) ≠ **Leipzig 1913** (Völkerschlachtdenkmal-Jahr) ≠ andere „Völkerschlachten“ ohne Datum.",
    },
    {
      type: "p",
      text: "In der Erinnerungskultur wurde Leipzig zum Symbol **nationaler Erhebung** – obwohl die Koalition international war und die Politik nach 1815 eher **restaurativ** ausfiel ([Deutscher Bund](/spiel/epoche/epoche-06/artikel/deutscher-bund)).",
    },
    { type: "h2", id: "waterloo", text: "Waterloo 1815 und deutsche Sicht" },
    {
      type: "figure",
      src: "/articles/befreiungskriege/waterloo.jpg",
      alt: "Schlacht bei Waterloo 1815: Wellington, Blücher und Napoleon",
      width: 1200,
      height: 675,
      caption: "18. Juni 1815 – Ende der Herrschaft der Hundert Tage.",
      credit: "Illustration · Deutsche Eroberung",
    },
    {
      type: "p",
      text: "Nach Napoleons Rückkehr aus dem Exil (**Hundert Tage**) kam es am **18. Juni 1815** zur Schlacht bei **Waterloo** (Belgien). **Britische** Truppen unter **Wellington** und **preußische** Truppen unter **Blücher** siegten gemeinsam – Napoleons letzte große Chance war vorbei.",
    },
    {
      type: "p",
      text: "Für die **deutsche Erinnerung** zählt vor allem der Beitrag **Blüchers** und der preußischen Armee: Der preußische Anmarsch am Nachmittag des 18. Juni entschied die ohnehin knappe Schlacht mit.",
    },
    {
      type: "p",
      text: "Quiz: Wann fand die Schlacht bei Waterloo statt? → **18. Juni 1815** – nicht 6. August 1806 (Ende Reich), nicht 18. Januar 1871 (Reichsgründung), nicht 3. Juli 1866 (Königgrätz).",
    },
    {
      type: "p",
      text: "Quiz: Mit wem siegten die Preußen bei Waterloo gemeinsam? → **Mit britischen Truppen unter Wellington** – nicht nur mit Österreich allein, nicht nur mit Dänemark oder der Schweiz.",
    },
    {
      type: "callout",
      title: "Gemeinsamer Sieg",
      text: "Waterloo war **britisch-preußisch** – in britischen Erzählungen steht Wellington im Vordergrund, in preußischen **Blücher**. Beides ist historisch berechtigt.",
    },
    {
      type: "p",
      text: "Politisches Ziel vieler Deutscher **1813ff.**: **Befreiung von französischer Vorherrschaft** – dazu gehörten nationale und freiheitliche Hoffnungen. Die **Restauration** auf dem Wiener Kongress erfüllte diese Hoffnungen nur teilweise.",
    },
    {
      type: "p",
      text: "Quiz: Welche Konferenz ordnete Europa nach Napoleon neu? → **Wiener Kongress 1814/15** – nicht Karlsbader Beschlüsse (1819, Zensur), nicht Paulskirche (1848), nicht Versailles 1871.",
    },
    { type: "h2", id: "weiter", text: "Was als Nächstes kommt" },
    {
      type: "p",
      text: "Der **Wiener Kongress** schafft **1815** den **[Deutschen Bund](/spiel/epoche/epoche-06/artikel/deutscher-bund)** – Staatenbund unter österreichischem Vorsitz. Folge 3 behandelt **Vormärz**, **Burschenschaften**, **Zensur** und die Karlsbader Beschlüsse.",
    },
    {
      type: "p",
      text: "Lesetipp: Zurück zum [Ende des Alten Reichs](/spiel/epoche/epoche-06/artikel/ende-altes-reich) · Vertiefung [Leipzig 1813](/spiel/epoche/epoche-06/artikel/leipzig-1813).",
    },
    {
      type: "p",
      text: "Drei Punkte fürs Quiz: **1813–1815** – **Leipzig** – **Waterloo & Wiener Kongress**. Dann: Wissen beweisen.",
    },
  ],
  faq: [
    { q: "Wann fanden die Befreiungskriege statt?", a: "1813–1815." },
    { q: "Wann war die Völkerschlacht bei Leipzig?", a: "16.–19. Oktober 1813." },
    { q: "Wer führte die Preußen bei Waterloo?", a: "Feldmarschall Blücher." },
    { q: "Was folgte politisch nach 1815?", a: "Der Wiener Kongress und der Deutsche Bund." },
  ],
  sources: [
    "Planert, U.: Der Mythos vom Befreiungskrieg, 2007",
    "Clark, C.: Preußen. Aufstieg und Niedergang, 2007",
    "Deutsche Eroberung Lexikon: Saison 06 / Befreiungskriege",
  ],
  questions: [
    q("Wann fanden die Befreiungskriege statt?", ["1806–1807", "1813–1815", "1848–1849", "1864–1871"], 1, "Gegen Napoleon nach dem Russlandfeldzug."),
    q("Wann war die Völkerschlacht bei Leipzig?", ["1806", "Oktober 1813", "Juni 1815", "März 1848"], 1, "16.–19. Oktober 1813."),
    q("Gegen wen kämpften die Verbündeten?", ["Gegen Bismarck", "Gegen Napoleon", "Gegen Wilhelm I.", "Gegen die Hanse"], 1, "Französische Vorherrschaft."),
    q("Welcher preußische Feldherr war bei Leipzig und Waterloo entscheidend?", ["Bismarck", "Blücher", "Metternich", "Moltke"], 1, "Feldmarschall Gebhard Leberecht von Blücher."),
    q("Wann fand die Schlacht bei Waterloo statt?", ["6. August 1806", "18. Juni 1815", "18. Januar 1871", "3. Juli 1866"], 1, "Ende der Herrschaft der Hundert Tage."),
    q("Mit wem siegten die Preußen bei Waterloo gemeinsam?", ["Nur mit Österreich allein", "Mit britischen Truppen unter Wellington", "Nur mit Dänemark", "Nur mit der Schweiz"], 1, "Gemeinsamer Sieg."),
    q("Was war ein politisches Ziel vieler Deutscher 1813ff.?", ["Wiederherstellung des Rheinbunds", "Befreiung von französischer Vorherrschaft", "Sofortige EU", "Nur Kolonialreich"], 1, "Nationale und freiheitliche Hoffnungen."),
    q("Welche Konferenz ordnete Europa nach Napoleon neu?", ["Karlsbader Beschlüsse", "Wiener Kongress", "Paulskirche", "Versailles 1871"], 1, "1814/15."),
  ],
  body: [
    "In den Befreiungskriegen 1813–1815 besiegte die Koalition Napoleon; Leipzig 1813 war entscheidend.",
    "Waterloo 1815 beendete Napoleons Herrschaft; der Wiener Kongress folgte als Neuordnung.",
  ],
};