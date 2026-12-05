import { q } from "@/data/helpers";

/** SEO long-form article: Versailles (Saison 08 / Folge 2) */
export const ARTICLE_VERSAILLES = {
  id: "versailles",
  episode: "e08-2",
  parent: null,
  title: "Versailles & Nachkrieg",
  headline: "Friedensvertrag von 1919 und die Belastung der jungen Republik",
  summary:
    "Der Versailler Vertrag vom 28. Juni 1919 regelte das Kriegsende für Deutschland mit Gebietsabtretungen, Abrüstung und Reparationen. In Deutschland wurde er weithin als Demütigung empfunden und politisch instrumentalisiert.",
  seo: {
    title: "Versailler Vertrag 1919 | Deutsche Eroberung",
    description:
      "Gebiete, Abrüstung, Reparationen und Artikel 231 – Kernfakten zum Versailler Vertrag und zur Nachkriegsbelastung der Weimarer Republik.",
    image: "/articles/versailles/hero.jpg",
    published: "2026-12-04",
    updated: "2026-12-05",
  },
  answer: {
    heading: "Was war der Versailler Vertrag?",
    text:
      "Am 28. Juni 1919 unterzeichnete Deutschland den Friedensvertrag von Versailles. Er brachte Gebietsverluste, militärische Beschränkungen, Reparationen und die umstrittene Kriegsschuldklausel (Artikel 231). Die junge Republik musste den Vertrag tragen – Gegner nutzten ihn zur Delegitimierung der Demokratie.",
  },
  takeaways: [
    "Unterzeichnung: 28. Juni 1919.",
    "Gebietsabtretungen und Verlust der Kolonien.",
    "Abrüstung und Beschränkung der Reichswehr.",
    "Reparationen an die Siegermächte.",
    "Artikel 231 (Kriegsschuldklausel) war politisch hochumstritten.",
  ],
  glossary: [
    { term: "Versailler Vertrag", text: "Friedensvertrag zwischen den Alliierten und Deutschland, 28. Juni 1919." },
    { term: "Reparationen", text: "Zahlungs- und Sachleistungen Deutschlands nach dem Krieg." },
    { term: "Artikel 231", text: "Klausel zur Verantwortung Deutschlands und seiner Verbündeten für den Krieg." },
    { term: "Abrüstung", text: "Schwere Beschränkung von Heer, Marine und Rüstung im Vertrag." },
  ],
  promo: {
    products: ["chronistin-tee", "reichskarte-hoodie", "banner-poster", "kaiser-tasse"],
  },
  blocks: [
    {
      type: "figure",
      src: "/articles/versailles/hero.jpg",
      alt: "Versailler Vertrag 1919: Friedensschluss und Belastung der Republik",
      width: 1200,
      height: 675,
      caption: "28. Juni 1919 – Friede als schwere Hypothek.",
      credit: "Illustration · Deutsche Eroberung",
    },
    {
      type: "p",
      text: "Der **Versailler Vertrag** vom **28. Juni 1919** beendet formal den Krieg für Deutschland – und belastet die Weimarer Republik von Anfang an.",
    },
    {
      type: "p",
      text: "Folge 2 der [Saison Weimarer Republik](/spiel/epoche/epoche-08). Vertiefung: [Dolchstoßlegende](/spiel/epoche/epoche-08/artikel/dolchstosslegende).",
    },
    {
      type: "p",
      text: "Vertiefend u. a. **Sharp, A.: The Versailles Settlement (2018)** und **Winkler, H. A.: Weimar 1918–1933 (1993)**.",
    },
    {
      type: "p",
      text: "Merkspruch: **28. Juni 1919** – **Gebiete/Kolonien weg** – **Abrüstung** – **Reparationen** – **Artikel 231** – **„Schandfrieden“-Propaganda**.",
    },
    {
      type: "p",
      text: "Quiz-Fallen: **28. Juni 1919** ≠ **11. November 1918** (Waffenstillstand). **Artikel 231** ≠ Artikel 48 (Weimarer Verfassung).",
    },
    { type: "h2", id: "steckbrief", text: "Steckbrief: Versailles" },
    {
      type: "table",
      caption: "Daten fürs Quiz",
      headers: ["Feld", "Angabe"],
      rows: [
        ["Datum", "28. Juni 1919"],
        ["Ort", "Versailles (Spiegelsaal)"],
        ["Gebiete", "u. a. Elsass-Lothringen, Teile an Polen; Kolonien verloren"],
        ["Militär", "starke Abrüstung / Reichswehr begrenzt"],
        ["Wirtschaft", "Reparationen"],
        ["Artikel 231", "Kriegsschuld-/Verantwortungsklausel"],
      ],
    },
    {
      type: "figure",
      src: "/articles/versailles/steckbrief.jpg",
      alt: "Steckbrief Versailler Vertrag: Datum, Gebiete, Abrüstung, Reparationen",
      width: 1200,
      height: 675,
      caption: "Daten fürs Quiz – Lasten des Friedensvertrags.",
      credit: "Illustration · Deutsche Eroberung",
    },
    {
      type: "p",
      text: "Deutschland durfte an den Verhandlungen kaum mitgestalten und musste den Vertrag unter Androhung einer Fortsetzung des Krieges annehmen.",
    },
    {
      type: "p",
      text: "Quiz: Wann unterzeichnet? → **28. Juni 1919**. Quiz: Was regelte Artikel 231? → **Die Verantwortung für den Krieg**.",
    },
    {
      type: "callout",
      title: "Für die Schule",
      text: "Vier Blöcke: **Gebiete** · **Militär** · **Reparationen** · **Artikel 231** – plus politische Wirkung in Deutschland.",
    },
    {
      type: "p",
      text: "Der Waffenstillstand vom 11. November 1918 war noch kein Friede. Versailles machte aus dem Waffenstillstand einen Vertrag – und aus der Republik den Adressaten der Lasten.",
    },
    { type: "h2", id: "vertrag", text: "Inhalt des Vertrags" },
    {
      type: "figure",
      src: "/articles/versailles/vertrag.jpg",
      alt: "Inhalt des Versailler Vertrags: Gebiete, Abrüstung, Reparationen",
      width: 1200,
      height: 675,
      caption: "Territorium, Militär, Zahlungen – Kernbestimmungen.",
      credit: "Illustration · Deutsche Eroberung",
    },
    {
      type: "p",
      text: "Deutschland verlor **Gebiete** (u. a. Elsass-Lothringen an Frankreich, Gebiete an Polen) und alle **Kolonien**. Die **Reichswehr** wurde stark begrenzt; schwere Waffen und eine große Flotte waren untersagt.",
    },
    {
      type: "p",
      text: "**Reparationen** sollten Kriegsfolgen der Sieger mitfinanzieren. Die Höhe und die praktische Durchsetzung blieben jahrelang Streitpunkt.",
    },
    {
      type: "p",
      text: "Das Rheinland wurde besetzt bzw. entmilitarisiert; Völkerbundmandate ersetzten deutsche Kolonialherrschaft. Für Quizfragen reichen oft: Gebiete, Abrüstung, Reparationen, Artikel 231.",
    },
    {
      type: "p",
      text: "Quiz: Was verlor Deutschland u. a.? → **Gebiete und alle Kolonien**. Quiz: Militär? → **Starke Abrüstung und Begrenzung der Reichswehr**.",
    },
    {
      type: "p",
      text: "Quiz: Was sind Reparationen? → **Zahlungs- und Sachleistungen nach dem Krieg**.",
    },
    {
      type: "callout",
      title: "Nicht verwechseln",
      text: "**Versailles 1919** (Frieden mit DE) ≠ **Versailles 1871** (Kaiserproklamation) ≠ **Waffenstillstand 11.11.1918**.",
    },
    { type: "h2", id: "wirkung", text: "Wirkung in Deutschland" },
    {
      type: "figure",
      src: "/articles/versailles/wirkung.jpg",
      alt: "Wirkung des Versailler Vertrags in Deutschland: Ablehnung und Propaganda",
      width: 1200,
      height: 675,
      caption: "„Schandfrieden“ – Last auf der jungen Demokratie.",
      credit: "Illustration · Deutsche Eroberung",
    },
    {
      type: "p",
      text: "Viele Deutsche empfanden den Vertrag als **„Schandfrieden“**. Die junge Republik – nicht die gestürzte Monarchie – musste ihn umsetzen und wurde dafür angegriffen.",
    },
    {
      type: "p",
      text: "Rechte Propaganda verknüpfte Versailles mit der **Dolchstoßlegende**: Die Demokratie galt als schuld am „Diktat“. Historisch war die Niederlage militärisch und wirtschaftlich real; der Mythos lenkte davon ab.",
    },
    {
      type: "p",
      text: "Regierungen, die erfüllten oder verhandelten, gerieten unter Druck. Die Republik wurde mit dem Vertrag identifiziert – ein Gift für ihre Legitimität.",
    },
    {
      type: "p",
      text: "Quiz: Abwertender Name? → **„Schandfrieden“**. Quiz: Wer musste umsetzen? → **Die Weimarer Republik**. Quiz: Verknüpfung der Rechten? → **Dolchstoßlegende**.",
    },
    {
      type: "callout",
      title: "Kritisch lesen",
      text: "Versailles war hart – die **Dolchstoßlegende** bleibt trotzdem **falsch**. Beides trennen.",
    },
    { type: "h2", id: "weiter", text: "Was als Nächstes kommt" },
    {
      type: "p",
      text: "Vertiefung: [Dolchstoßlegende](/spiel/epoche/epoche-08/artikel/dolchstosslegende). Folge 3: **[Krisenjahre](/spiel/epoche/epoche-08/artikel/krisenjahre-weimar)**.",
    },
    {
      type: "p",
      text: "Drei Punkte fürs Quiz: **28.6.1919** – **Gebiete/Abrüstung/Reparationen** – **Schandfrieden-Propaganda**. Dann: Wissen beweisen.",
    },
  ],
  faq: [
    { q: "Wann wurde der Versailler Vertrag unterzeichnet?", a: "Am 28. Juni 1919." },
    { q: "Was regelte Artikel 231?", a: "Die Verantwortung Deutschlands und seiner Verbündeten für den Krieg." },
    { q: "Welche Folgen hatte der Vertrag?", a: "Gebietsverluste, Abrüstung, Reparationen und politische Belastung der Republik." },
    { q: "Wer musste den Vertrag innenpolitisch tragen?", a: "Die Weimarer Republik / ihre Regierungen." },
  ],
  sources: [
    "Sharp, A.: The Versailles Settlement, 2018",
    "Winkler, H. A.: Weimar 1918–1933, 1993",
    "Deutsche Eroberung Lexikon: Saison 08 / Versailles",
  ],
  questions: [
    q("Wann wurde der Versailler Vertrag unterzeichnet?", ["11. November 1918", "28. Juni 1919", "30. Januar 1933", "1871"], 1, "Friedensvertrag mit Deutschland."),
    q("Was verlor Deutschland u. a.?", ["Nur den Euro", "Gebiete und alle Kolonien", "Nur die Hanseprivilegien", "Nur das Wahlrecht der Männer"], 1, "Territoriale und koloniale Verluste."),
    q("Was geschah mit dem Militär?", ["Unbegrenzte Aufrüstung", "Starke Abrüstung und Begrenzung der Reichswehr", "Nur Bau neuer Schlachtflotten", "Sofortige NATO-Mitgliedschaft"], 1, "Vertragsbestimmungen."),
    q("Was sind Reparationen hier?", ["Nur Schulferien", "Zahlungs- und Sachleistungen nach dem Krieg", "Nur Kirchensteuern", "Nur Agrarzölle ohne Krieg"], 1, "Lasten des Friedensvertrags."),
    q("Was regelte Artikel 231?", ["Nur Schulpläne", "Die Verantwortung für den Krieg", "Nur den Rheinbund", "Nur die Goldene Bulle"], 1, "Umstrittene Klausel."),
    q("Wie nannten viele Deutsche den Vertrag abwertend?", ["Nur „Wirtschaftswunder“", "„Schandfrieden“", "Nur „Ewiger Frieden 1648“", "Nur „Reichsgründung“"], 1, "Politische Ablehnung."),
    q("Wer musste den Vertrag politisch umsetzen?", ["Nur Wilhelm II. im Exil allein", "Die Weimarer Republik", "Nur der Wiener Kongress", "Nur die Hanse"], 1, "Belastung der Demokratie."),
    q("Womit verknüpfte rechte Propaganda Versailles oft?", ["Nur mit der EU", "Mit der Dolchstoßlegende", "Nur mit 1848", "Nur mit der Hanse"], 1, "Delegitimierung der Republik."),
  ],
  body: [
    "Am 28. Juni 1919 unterzeichnete Deutschland den Versailler Vertrag mit Gebietsverlusten, Abrüstung und Reparationen.",
    "Die Republik trug die Last; Gegner nutzten den Vertrag zur politischen Hetze.",
  ],
};
