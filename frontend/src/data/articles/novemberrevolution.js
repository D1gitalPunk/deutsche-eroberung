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
    image: "/articles/novemberrevolution/hero.svg",
    published: "2026-12-04",
    updated: "2026-12-04",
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
      type: "p",
      text: "Im **November 1918** endet das Kaiserreich. Die **Novemberrevolution** führt zur ersten deutschen Republik – unter Druck von Krieg, Hunger und politischer Erschöpfung.",
    },
    {
      type: "p",
      text: "Folge 1 der [Saison Weimarer Republik](/spiel/epoche/epoche-08).",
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
      type: "p",
      text: "Die Revolution war kein einheitlicher Plan, sondern ein Prozess aus Aufständen, Machtübernahmen vor Ort und Verhandlungen an der Reichsspitze.",
    },
    { type: "h2", id: "abdankung", text: "Abdankung und Republik" },
    {
      type: "p",
      text: "Nach dem **Matrosenaufstand in Kiel** breitete sich die Bewegung rasch aus. Am **9. November 1918** wurde in Berlin die **Republik** ausgerufen; **Wilhelm II.** verlor den Kaiserthron.",
    },
    {
      type: "p",
      text: "Philipp Scheidemann (SPD) verkündete die Republik vom Reichstagsgebäude; parallel gab es konkurrierende Ausrufungen. Entscheidend blieb: Die Monarchie war zu Ende.",
    },
    { type: "h2", id: "raete", text: "Räte und Übergang" },
    {
      type: "p",
      text: "**Arbeiter- und Soldatenräte** übernahmen vielerorts Kontrolle. Der **Rat der Volksbeauftragten** (zunächst SPD und USPD) bildete die provisorische Reichsregierung.",
    },
    {
      type: "p",
      text: "Im Januar **1919** wurde die **verfassunggebende Nationalversammlung** gewählt; sie tagte in **Weimar** – daher der Name **Weimarer Republik**.",
    },
    { type: "h2", id: "weiter", text: "Was als Nächstes kommt" },
    {
      type: "p",
      text: "Vertiefung: [Weimarer Verfassung](/spiel/epoche/epoche-08/artikel/weimarer-verfassung). Folge 2: **Versailles & Nachkrieg**.",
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
