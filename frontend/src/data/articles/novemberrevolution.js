import { q } from "@/data/helpers";

/** SEO long-form article: Novemberrevolution (Saison 08 / Folge 1) */
export const ARTICLE_NOVEMBERREVOLUTION = {
  id: "novemberrevolution",
  episode: "e08-1",
  parent: null,
  title: "Novemberrevolution & Republik",
  headline: "Abdankung, Räte und der Beginn der Weimarer Republik 1918/19",
  summary:
    "Im November 1918 stürzte die Revolution die Monarchie. Arbeiter- und Soldatenräte entstanden; eine provisorische Regierung führte zu Nationalversammlung und Weimarer Verfassung.",
  seo: {
    title: "Novemberrevolution 1918/19 | Deutsche Eroberung",
    description:
      "Abdankung Wilhelms II., Räte, Ausrufung der Republik und Weg zur Weimarer Nationalversammlung – Kernfakten zur Novemberrevolution.",
    image: "/articles/novemberrevolution/hero.jpg",
    published: "2026-12-04",
    updated: "2026-12-05",
  },
  answer: {
    heading: "Was geschah in der Novemberrevolution 1918/19?",
    text:
      "Nach dem Matrosenaufstand in Kiel verbreitete sich die Revolution. Am 9. November 1918 wurde in Berlin die Republik ausgerufen; Kaiser Wilhelm II. verlor den Thron. Arbeiter- und Soldatenräte sowie der Rat der Volksbeauftragten prägten die Übergangszeit bis zur Nationalversammlung 1919.",
  },
  takeaways: [
    "November 1918: Revolution und Ende der Monarchie.",
    "9. November 1918: Ausrufung der Republik in Berlin.",
    "Arbeiter- und Soldatenräte als Übergangsmacht vor Ort.",
    "Rat der Volksbeauftragten als provisorische Reichsregierung.",
    "Januar 1919: Wahl zur verfassunggebenden Nationalversammlung.",
  ],
  glossary: [
    { term: "Novemberrevolution", text: "Revolution ab Anfang November 1918; Ende der Monarchie im Reich." },
    { term: "Arbeiter- und Soldatenräte", text: "Selbstverwaltungsorgane von Arbeitern und Soldaten 1918/19." },
    { term: "Rat der Volksbeauftragten", text: "Provisorische Reichsregierung nach dem 10. November 1918." },
    { term: "Nationalversammlung", text: "Verfassunggebende Versammlung; tagte ab Februar 1919 in Weimar." },
  ],
  promo: {
    products: ["chronistin-tee", "reichskarte-hoodie", "banner-poster", "kaiser-tasse"],
  },
  blocks: [
    {
      type: "figure",
      src: "/articles/novemberrevolution/hero.jpg",
      alt: "Novemberrevolution 1918: Ende der Monarchie und Ausrufung der Republik",
      width: 1200,
      height: 675,
      caption: "November 1918 – das Kaiserreich bricht zusammen.",
      credit: "Illustration · Deutsche Eroberung",
    },
    {
      type: "p",
      text: "Im **November 1918** endet das Kaiserreich. Die **Novemberrevolution** führt zur ersten deutschen Republik – unter Druck von Krieg, Hunger und politischer Erschöpfung.",
    },
    {
      type: "p",
      text: "Folge 1 der [Saison Weimarer Republik](/spiel/epoche/epoche-08). Vertiefung: [Weimarer Verfassung](/spiel/epoche/epoche-08/artikel/weimarer-verfassung).",
    },
    {
      type: "p",
      text: "Vertiefend u. a. **Winkler, H. A.: Weimar 1918–1933 (1993)** und **Kolb, E.: Die Weimarer Republik (2002)**.",
    },
    {
      type: "p",
      text: "Merkspruch: **Kiel** – **9. November 1918 Republik** – **Wilhelm II. weg** – **Räte** – **Rat der Volksbeauftragten** – **Nationalversammlung Weimar**.",
    },
    {
      type: "p",
      text: "Quiz-Fallen: **9. November 1918** ≠ **30. Januar 1933**. **Wilhelm II.** ≠ Wilhelm I. **Weimar** (Tagungsort) ≠ Versailles (Friedensvertrag).",
    },
    { type: "h2", id: "steckbrief", text: "Steckbrief: Novemberrevolution" },
    {
      type: "table",
      caption: "Daten fürs Quiz",
      headers: ["Feld", "Angabe"],
      rows: [
        ["Beginn", "Anfang November 1918 (u. a. Kiel)"],
        ["9. November 1918", "Ausrufung der Republik; Thronverlust Wilhelms II."],
        ["Räte", "Arbeiter- und Soldatenräte"],
        ["Regierung", "Rat der Volksbeauftragten"],
        ["Nationalversammlung", "Wahl Januar 1919; Tagung in Weimar"],
        ["Verfassung", "Weimarer Reichsverfassung 11. August 1919"],
      ],
    },
    {
      type: "figure",
      src: "/articles/novemberrevolution/steckbrief.jpg",
      alt: "Steckbrief Novemberrevolution: Kiel, Berlin, Übergang zur Republik",
      width: 1200,
      height: 675,
      caption: "Von Kiel nach Berlin – Revolution als Prozess.",
      credit: "Illustration · Deutsche Eroberung",
    },
    {
      type: "p",
      text: "Die Revolution war kein einheitlicher Plan, sondern ein Prozess aus Aufständen, Machtübernahmen vor Ort und Verhandlungen an der Reichsspitze.",
    },
    {
      type: "p",
      text: "Quiz: Wann wurde in Berlin die Republik ausgerufen? → **9. November 1918**. Quiz: Wer verlor den Kaiserthron? → **Wilhelm II.**",
    },
    {
      type: "callout",
      title: "Für die Schule",
      text: "Vier Merker: **Kiel/Matrosen** · **9.11.1918** · **Räte / Volksbeauftragte** · **Nationalversammlung Weimar**.",
    },
    {
      type: "p",
      text: "Kriegsende, Hunger und die Autoritätskrise der alten Ordnung beschleunigten den Umbruch. Die Frage „Räterepublik oder parlamentarische Demokratie?“ blieb zunächst offen.",
    },
    { type: "h2", id: "abdankung", text: "Abdankung und Republik" },
    {
      type: "figure",
      src: "/articles/novemberrevolution/abdankung.jpg",
      alt: "Abdankung Wilhelms II. und Ausrufung der Republik 1918",
      width: 1200,
      height: 675,
      caption: "9. November 1918 – Monarchie zu Ende.",
      credit: "Illustration · Deutsche Eroberung",
    },
    {
      type: "p",
      text: "Nach dem **Matrosenaufstand in Kiel** breitete sich die Bewegung rasch aus. Am **9. November 1918** wurde in Berlin die **Republik** ausgerufen; **Wilhelm II.** verlor den Kaiserthron.",
    },
    {
      type: "p",
      text: "Philipp Scheidemann (SPD) verkündete die Republik vom Reichstagsgebäude; parallel gab es konkurrierende Ausrufungen. Entscheidend blieb: Die Monarchie war zu Ende.",
    },
    {
      type: "p",
      text: "Der Kaiser ging ins Exil in die Niederlande. In den Ländern Staaten stürzten die Fürstenhäuser. Aus dem Kaiserreich wurde eine Republik – noch ohne fertige Verfassung.",
    },
    {
      type: "p",
      text: "Quiz: Was löste die Revolution mit aus? → **Matrosenaufstand in Kiel und Kriegsende**. Quiz: Was folgte politisch? → **Der Weg zur Weimarer Republik**.",
    },
    {
      type: "callout",
      title: "Nicht verwechseln",
      text: "**9. November 1918** (Republik) ≠ **9. November 1923** (Hitlerputsch) ≠ **9. November 1938** (Novemberpogrome).",
    },
    {
      type: "p",
      text: "Die Ausrufung war Symbol und Machtakt zugleich. Ob die Republik stabil würde, entschied sich in den folgenden Monaten – und Jahren.",
    },
    { type: "h2", id: "raete", text: "Räte und Übergang" },
    {
      type: "figure",
      src: "/articles/novemberrevolution/raete.jpg",
      alt: "Arbeiter- und Soldatenräte und Rat der Volksbeauftragten 1918/19",
      width: 1200,
      height: 675,
      caption: "Räte vor Ort – Volksbeauftragte im Reich.",
      credit: "Illustration · Deutsche Eroberung",
    },
    {
      type: "p",
      text: "**Arbeiter- und Soldatenräte** übernahmen vielerorts Kontrolle. Der **Rat der Volksbeauftragten** (zunächst SPD und USPD) bildete die provisorische Reichsregierung.",
    },
    {
      type: "p",
      text: "Im Januar **1919** wurde die **verfassunggebende Nationalversammlung** gewählt; sie tagte in **Weimar** – daher der Name **Weimarer Republik**.",
    },
    {
      type: "p",
      text: "Der Reichsrätekongress und die Auseinandersetzung zwischen Räteidee und Parlamentarismus prägten den Winter 1918/19. Die Mehrheit der MSPD setzte auf Wahlen zur Nationalversammlung.",
    },
    {
      type: "p",
      text: "Quiz: Was entstanden vielerorts? → **Arbeiter- und Soldatenräte**. Quiz: Provisorische Regierung? → **Rat der Volksbeauftragten**.",
    },
    {
      type: "p",
      text: "Quiz: Wann Wahl zur Nationalversammlung? → **Januar 1919**. Quiz: Wo tagte sie? → **In Weimar**.",
    },
    {
      type: "callout",
      title: "Name der Republik",
      text: "**Weimar** = Tagungsort der Nationalversammlung – nicht der Ort der Revolution selbst (die begann u. a. in Kiel/Berlin).",
    },
    { type: "h2", id: "weiter", text: "Was als Nächstes kommt" },
    {
      type: "p",
      text: "Vertiefung: [Weimarer Verfassung](/spiel/epoche/epoche-08/artikel/weimarer-verfassung). Folge 2: **[Versailles & Nachkrieg](/spiel/epoche/epoche-08/artikel/versailles)**.",
    },
    {
      type: "p",
      text: "Drei Punkte fürs Quiz: **9.11.1918** – **Räte / Volksbeauftragte** – **Weimar 1919**. Dann: Wissen beweisen.",
    },
  ],
  faq: [
    { q: "Wann wurde die Republik ausgerufen?", a: "Am 9. November 1918 in Berlin." },
    { q: "Wer verlor 1918 den Kaiserthron?", a: "Wilhelm II." },
    { q: "Was waren Arbeiter- und Soldatenräte?", a: "Übergangsorgane von Arbeitern und Soldaten 1918/19." },
    { q: "Wo tagte die Nationalversammlung 1919?", a: "In Weimar." },
  ],
  sources: [
    "Winkler, H. A.: Weimar 1918–1933, 1993",
    "Kolb, E.: Die Weimarer Republik, 2002",
    "Deutsche Eroberung Lexikon: Saison 08 / Novemberrevolution",
  ],
  questions: [
    q("Wann wurde in Berlin die Republik ausgerufen?", ["1871", "9. November 1918", "30. Januar 1933", "1949"], 1, "Höhepunkt der Novemberrevolution."),
    q("Wer verlor 1918 den deutschen Kaiserthron?", ["Wilhelm I.", "Wilhelm II.", "Friedrich III. erneut", "Franz II."], 1, "Ende der Monarchie."),
    q("Was entstanden vielerorts 1918/19?", ["Nur Fürstenhöfe neu", "Arbeiter- und Soldatenräte", "Nur die Hanse", "Nur der Rheinbund"], 1, "Übergangsorgane der Revolution."),
    q("Wie hieß die provisorische Reichsregierung?", ["Nur der Bundesrat 1871", "Rat der Volksbeauftragten", "Nur der Wiener Kongress", "Nur der Reichstag 1848"], 1, "Nach dem 10. November 1918."),
    q("Wann wurde die Nationalversammlung gewählt?", ["1914", "Januar 1919", "1933", "1945"], 1, "Verfassunggebende Versammlung."),
    q("Wo tagte die Nationalversammlung 1919?", ["Nur in Königsberg", "In Weimar", "Nur in Versailles", "Nur in London"], 1, "Name der Republik."),
    q("Was löste die Revolution mit aus?", ["Nur der Wiener Kongress", "Matrosenaufstand in Kiel und Kriegsende", "Nur die Goldene Bulle", "Nur 1848 ohne Krieg"], 1, "November 1918."),
    q("Was folgte politisch auf die Monarchie?", ["Sofort die NS-Diktatur 1918", "Der Weg zur Weimarer Republik", "Nur der Deutsche Bund 1815", "Nur das Kaiserreich erneut"], 1, "Erste deutsche Demokratie."),
  ],
  body: [
    "Im November 1918 stürzte die Revolution die Monarchie; am 9. November wurde die Republik ausgerufen.",
    "Räte und der Rat der Volksbeauftragten führten zur Nationalversammlung 1919 in Weimar.",
  ],
};
