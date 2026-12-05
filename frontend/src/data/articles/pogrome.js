import { q } from "@/data/helpers";

/** SEO long-form article: Die Pestpogrome (Saison 03 / Folge 4) */
export const ARTICLE_POGROME = {
  id: "pogrome",
  episode: "e03-4",
  parent: "pest",
  title: "Die Pestpogrome 1348–1350",
  headline: "Pestpogrome: Brunnenlüge, Ermordung und Erfurter Schatz",
  summary:
    "Juden wurden fälschlich beschuldigt, Brunnen vergiftet zu haben. In Städten wie Straßburg, Erfurt, Mainz und Köln wurden Gemeinden ermordet oder vertrieben – oft bevor die Pest die Stadt erreichte. Der Erfurter Schatz und die Alte Synagoge Erfurt erinnern daran.",
  seo: {
    title: "Pestpogrome 1348–1350 & Erfurt | Deutsche Eroberung",
    description:
      "Pestpogrome 1348–1350: Brunnenvergiftungs-Lüge, Gewalt in Straßburg, Erfurt, Mainz und Köln, Erfurter Schatz 1349 und Alte Synagoge als UNESCO-Welterbe seit 2023.",
    image: "/articles/pogrome/hero.jpg",
    published: "2026-12-04",
    updated: "2026-12-05",
  },
  answer: {
    heading: "Was waren die Pestpogrome?",
    text:
      "1348–1350 wurden jüdische Gemeinden auf Grundlage der Lüge, sie hätten Brunnen vergiftet, ermordet oder vertrieben – oft noch bevor die Pest die Stadt erreichte. Der 1998 entdeckte Erfurter Schatz wurde vermutlich 1349 versteckt; die Alte Synagoge Erfurt ist seit 2023 UNESCO-Welterbe.",
  },
  takeaways: [
    "Die Anschuldigung der Brunnenvergiftung war eine antijüdische Lüge.",
    "In zahlreichen Städten wurden Gemeinden ermordet oder vertrieben.",
    "Betroffen u. a. Straßburg, Erfurt, Mainz und Köln.",
    "Oft geschah die Gewalt, bevor die Pest die Stadt erreichte.",
    "Erfurter Schatz (vermutlich 1349 versteckt, entdeckt 1998); Alte Synagoge seit 2023 UNESCO-Welterbe.",
  ],
  glossary: [
    { term: "Brunnenlüge", text: "Falsche Behauptung, Juden hätten Brunnen vergiftet – Vorwand für Pogrome." },
    { term: "Pestpogrom", text: "Gewalt gegen jüdische Gemeinden in der Pestzeit 1348–1350." },
    { term: "Erfurter Schatz", text: "Vermutlich 1349 von einem jüdischen Kaufmann versteckt; 1998 entdeckt." },
    { term: "Alte Synagoge Erfurt", text: "Seit 2023 UNESCO-Welterbe als Teil des jüdisch-mittelalterlichen Erbes." },
  ],
  promo: {
    products: ["chronistin-tee", "reichskarte-hoodie", "banner-poster", "kaiser-tasse"],
  },
  blocks: [
    {
      type: "figure",
      src: "/articles/pogrome/hero.jpg",
      alt: "Pestpogrome 1348–1350: Erinnern an Gewalt, Brunnenlüge und jüdisches Erbe in Erfurt",
      width: 1200,
      height: 675,
      caption: "1348–1350 – Lüge – Gedenken und Quellen.",
      credit: "Illustration · Deutsche Eroberung",
    },
    {
      type: "p",
      text: "Zur [Pest](/spiel/epoche/epoche-03/artikel/pest) gehört nicht nur Sterben und Buße – sondern auch **Verfolgung**. Juden wurden für die Seuche **fälschlich** verantwortlich gemacht; daraus folgten Mord und Vertreibung.",
    },
    {
      type: "p",
      text: "Vertiefung zu Folge 4 der [Saison Spätmittelalter & Goldene Bulle](/spiel/epoche/epoche-03). Parent-Artikel: **Pest** – dieser Text erklärt Gewalt und Erinnerung, nicht „Krimi“ oder Verschwörungswahrheit.",
    },
    {
      type: "p",
      text: "Vertiefend u. a. **Haverkamp, A. (Hg.): Geschichte der Juden im Mittelalter (2002)** und die Vermittlung an der **Alten Synagoge Erfurt**. Chroniken und archäologische Funde stützen Ort und Zeit der Gewalt.",
    },
    {
      type: "p",
      text: "Merkspruch: **Brunnenlüge** – **Straßburg, Erfurt, Mainz, Köln** – oft **vor** der Pest in der Stadt – **Erfurter Schatz 1349/1998** – **Synagoge UNESCO 2023**.",
    },
    { type: "h2", id: "steckbrief", text: "Steckbrief: Pestpogrome" },
    {
      type: "table",
      caption: "Quiz-Fakten auf einen Blick",
      headers: ["Feld", "Angabe"],
      rows: [
        ["Zeit", "1348–1350"],
        ["Lüge", "Brunnenvergiftung"],
        ["Folge", "Ermordung oder Vertreibung"],
        ["Beispiele", "Straßburg, Erfurt, Mainz, Köln"],
        ["Erfurter Schatz", "Vermutlich 1349 versteckt; entdeckt 1998"],
        ["UNESCO", "Alte Synagoge Erfurt seit 2023"],
      ],
    },
    {
      type: "p",
      text: "Quiz-Fallen: Brunnenlüge ≠ Erntebrand, Rattenzucht oder Papstentführung. Erfurter Schatz = **jüdischer Kaufmann**, nicht Kirchenschatz oder Reichskleinodien.",
    },
    {
      type: "p",
      text: "Parent im Quiz: **Der Schwarze Tod** (Artikel **pest**). Gewalt **1348–1350**, nicht Reformationsjahr 1517.",
    },
    {
      type: "callout",
      title: "Für die Schule",
      text: "Lüge benennen, Opfer benennen, Erinnerungsorte kennen: Brunnenvergiftung war falsch; Erfurt mit Schatz und Synagoge.",
    },
    { type: "h2", id: "brunnenluege", text: "Die Brunnenlüge" },
    {
      type: "figure",
      src: "/articles/pogrome/brunnenluege.jpg",
      alt: "Die Brunnenvergiftungs-Lüge 1348–1350 – keine Tatsache, sondern antijüdische Hetze",
      width: 1200,
      height: 675,
      caption: "Anschuldigung war falsch – historisch gesichert.",
      credit: "Illustration · Deutsche Eroberung · keine historische Aufnahme",
    },
    {
      type: "p",
      text: "Juden werden fälschlich beschuldigt, **Brunnen vergiftet** zu haben. Das ist eine **antijüdische Verschwörungserzählung** – **keine Tatsache**. Sie diente als Vorwand für Gewalt, nicht als erklärte Ursache der Pest.",
    },
    {
      type: "p",
      text: "Im Unterricht und Quiz gilt: Die Behauptung war eine **Lüge**. Wer sie als Wahrheit formuliert, widerspricht Forschung und dem Gedanken dieses Artikels.",
    },
    {
      type: "p",
      text: "Im Quiz: Die Lüge lautet **Brunnenvergiftung** – nicht Erntebrand, Rattenzucht oder Papstentführung. Genau diese Alternativen tauchen in Multiple-Choice-Fragen auf.",
    },
    {
      type: "p",
      text: "Die [Pest](/spiel/epoche/epoche-03/artikel/pest) selbst erklärt man über Ausbreitung, Sterblichkeit und Folgen – **nicht** über fingierte Brunnenvergiftung als medizinischen Fakt.",
    },
    {
      type: "callout",
      title: "Klarstellung",
      text: "Brunnenvergiftung durch jüdische Gemeinden ist historisch widerlegt. Der Text dient Bildung und Gedenken, nicht Sensationserzählungen.",
    },
    { type: "h2", id: "staedte", text: "Gewalt in den Städten" },
    {
      type: "figure",
      src: "/articles/pogrome/staedte.jpg",
      alt: "Pestpogrome in Straßburg, Erfurt, Mainz, Köln und weiteren Städten 1348–1350",
      width: 1200,
      height: 675,
      caption: "Gemeinden ermordet oder vertrieben.",
      credit: "Illustration · Deutsche Eroberung",
    },
    {
      type: "p",
      text: "In zahlreichen Städten – etwa **Straßburg**, **Erfurt**, **Mainz** und **Köln** – werden jüdische Gemeinden **ermordet oder vertrieben**. Oft geschieht das **noch bevor die Pest die Stadt erreicht**.",
    },
    {
      type: "p",
      text: "Die **Chronologie** ist prüfungsrelevant: Viele Pogrome laufen der **lokalen Pest** voraus. Angst und Hetze reichen als Auslöser – man muss die Seuche in der Stadt nicht schon gehabt haben.",
    },
    {
      type: "p",
      text: "Quiz: „Jüdische Gemeinden wurden ermordet oder vertrieben“ – nicht „Synagogen neu gebaut“ oder „Friedensfeste“. Städtebeispiele: **Straßburg, Erfurt, Mainz, Köln** – nicht „nur Rom“ oder „nur Lübeck“ als Einzelfalle.",
    },
    {
      type: "p",
      text: "Gewalt ist **historisches Unrecht**; die Aufzählung dient Orientierung und Erinnerung, nicht der dramatischen Aufzählung einzelner Grausamkeiten.",
    },
    {
      type: "callout",
      title: "Vor der Pest",
      text: "Standardantwort: Gewalt oft, bevor die Pest die Stadt erreichte. Das widerlegt die naive Kausalkette „erst Pest, dann automatisch nur Trauer“.",
    },
    { type: "h2", id: "erfurt", text: "Erfurter Schatz und Alte Synagoge" },
    {
      type: "figure",
      src: "/articles/pogrome/erfurt.jpg",
      alt: "Erfurter Schatz und Alte Synagoge Erfurt: jüdisch-mittelalterliches Erbe",
      width: 1200,
      height: 675,
      caption: "1349 versteckt – 1998 gefunden – Synagoge UNESCO 2023.",
      credit: "Illustration · Deutsche Eroberung",
    },
    {
      type: "p",
      text: "Der **1998** entdeckte **Erfurter Schatz** wurde vermutlich **1349** von einem jüdischen Kaufmann versteckt. Die **Alte Synagoge Erfurt** gehört seit **2023** zum UNESCO-Welterbe – als Teil des jüdisch-mittelalterlichen Erbes Erfurts.",
    },
    {
      type: "p",
      text: "Schatz und Synagoge sind **materielle Zeugen** einer zerstörten und wieder erinnerbaren Gemeinde – nicht Kirchenschatz, nicht Hanse, nicht Reichskleinodien.",
    },
    {
      type: "p",
      text: "Quiz-Jahre trennen: **1349** Verstecken, **1998** Entdeckung, **2023** UNESCO für die Synagoge – nicht alles in ein Jahr packen.",
    },
    {
      type: "p",
      text: "Besuch und Vermittlung an der Alten Synagoge Erfurt ergänzen Buchwissen – für die App reichen die Stub-Fakten.",
    },
    {
      type: "callout",
      title: "Erinnerungskultur",
      text: "Museum und Welterbe dienen dem Lernen über jüdisches Leben und über Gewalt – im Gegensatz zur Brunnenlüge als Hetze.",
    },
    { type: "h2", id: "quellen", text: "Wie wir das wissen" },
    {
      type: "p",
      text: "Vertiefend u. a. **Haverkamp, A. (Hg.): Geschichte der Juden im Mittelalter (2002)** und die Vermittlung an der **Alten Synagoge Erfurt**. Chroniken und archäologische Funde stützen Ort und Zeit der Gewalt.",
    },
    {
      type: "p",
      text: "Für Spiel und Schule: **Brunnenlüge**, **Städte**, **Chronologie vor der Pest**, **Erfurt** – ohne Holocaust-Zeit oder Reformationsdaten als Ersatzantworten.",
    },
    { type: "h2", id: "weiter", text: "Was als Nächstes kommt" },
    {
      type: "p",
      text: "Zurück zur Seuche: [Der Schwarze Tod](/spiel/epoche/epoche-03/artikel/pest). Folge 5: [Universitäten](/spiel/epoche/epoche-03/artikel/universitaeten) und [Konzil von Konstanz](/spiel/epoche/epoche-03/artikel/konstanz).",
    },
    {
      type: "p",
      text: "Drei Punkte: **Brunnenlüge**; **Mord und Vertreibung**; **Erfurt 1349/1998/2023**. Dann: Wissen beweisen.",
    },
  ],
  faq: [
    { q: "Welche Lüge wurde gegen Juden verbreitet?", a: "Sie hätten Brunnen vergiftet." },
    { q: "Was geschah in vielen Städten 1348–1350?", a: "Jüdische Gemeinden wurden ermordet oder vertrieben." },
    { q: "Was ist der Erfurter Schatz?", a: "Ein vermutlich 1349 versteckter Schatz eines jüdischen Kaufmanns; entdeckt 1998." },
    { q: "Seit wann ist die Alte Synagoge Erfurt UNESCO-Welterbe?", a: "Seit 2023." },
  ],
  sources: [
    "Haverkamp, A. (Hg.): Geschichte der Juden im Mittelalter, 2002",
    "Alte Synagoge Erfurt",
    "Deutsche Eroberung Lexikon: Saison 03 / Folge 4",
  ],
  questions: [
    q("Welche Lüge wurde gegen Juden verbreitet?", ["Sie hätten die Ernte verbrannt", "Sie hätten Brunnen vergiftet", "Sie hätten Ratten gezüchtet", "Sie hätten den Papst entführt"], 1, "Eine antijüdische Verschwörungserzählung."),
    q("Was geschah in vielen Städten 1348–1350?", ["Jüdische Gemeinden wurden ermordet oder vertrieben", "Synagogen wurden neu gebaut", "Juden wurden Bürgermeister", "Es gab Friedensfeste"], 0, "Oft schon bevor die Pest die Stadt erreichte."),
    q("Was ist der Erfurter Schatz?", ["Ein Kirchenschatz", "Ein 1349 versteckter Schatz eines jüdischen Kaufmanns", "Der Schatz der Hanse", "Die Reichskleinodien"], 1, "Entdeckt 1998."),
    q("Seit wann ist die Alte Synagoge Erfurt UNESCO-Welterbe?", ["1978", "2001", "2023", "Noch gar nicht"], 2, "Als Teil des jüdisch-mittelalterlichen Erbes Erfurts."),
    q("Wann wurde der Erfurter Schatz entdeckt?", ["1349", "1998", "2023", "1450"], 1, "Archäologischer Fund."),
    q("Welche Städte waren u. a. Schauplatz der Pogrome?", ["Straßburg, Erfurt, Mainz, Köln", "Nur Rom", "Nur Lübeck", "Nur Wien"], 0, "Zahlreiche Städte."),
    q("Wann geschah die Gewalt oft relativ zur Pest?", ["Erst Jahre danach", "Oft bevor die Pest die Stadt erreichte", "Nur im 16. Jahrhundert", "Nie"], 1, "Hetze und Angst."),
    q("Zu welchem Parent-Thema gehört dieser Artikel?", ["Der Schwarze Tod", "Gutenberg", "Hanse", "Goldene Bulle"], 0, "Vertiefung von Folge 4."),
  ],
  body: [
    "Juden wurden fälschlich beschuldigt, Brunnen vergiftet zu haben. In zahlreichen Städten – etwa Straßburg, Erfurt, Mainz und Köln – wurden jüdische Gemeinden ermordet oder vertrieben, oft noch bevor die Pest die Stadt erreichte.",
    "Der 1998 entdeckte Erfurter Schatz wurde vermutlich 1349 von einem jüdischen Kaufmann versteckt. Die Alte Synagoge Erfurt gehört seit 2023 zum UNESCO-Welterbe.",
  ],
};