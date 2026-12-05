import { q } from "@/data/helpers";

/** SEO long-form article: Wilhelminisches Zeitalter (Saison 07 / Folge 3) */
export const ARTICLE_WILHELMINISCHES_ZEITALTER = {
  id: "wilhelminisches-zeitalter",
  episode: "e07-3",
  parent: null,
  title: "Wilhelminisches Zeitalter",
  headline: "Wilhelm II., Entlassung Bismarcks und Weltpolitik",
  summary:
    "Ab 1888 regierte Wilhelm II.; 1890 entließ er Bismarck. Das Wilhelminische Zeitalter stand für persönliche Herrschaftsansprüche, Flottenrüstung und eine expansive „Weltpolitik“.",
  seo: {
    title: "Wilhelminisches Zeitalter | Deutsche Eroberung",
    description:
      "Wilhelm II. ab 1888, Entlassung Bismarcks 1890, Weltpolitik und Flottenrüstung – Kernfakten zum Wilhelminischen Zeitalter.",
    image: "/articles/wilhelminisches-zeitalter/hero.jpg",
    published: "2026-12-04",
    updated: "2026-12-05",
  },
  answer: {
    heading: "Was war das Wilhelminische Zeitalter?",
    text:
      "Mit der Thronbesteigung Wilhelms II. 1888 und der Entlassung Bismarcks 1890 begann eine Phase, in der der Kaiser stärker persönlich prägte. Flottenpolitik und Weltpolitik steigerten Spannungen in Europa.",
  },
  takeaways: [
    "Wilhelm II.: Kaiser ab 1888.",
    "Entlassung Bismarcks: 1890.",
    "Persönlicher Regierungsstil und öffentliche Inszenierung.",
    "Weltpolitik: globale Machtansprüche des Reichs.",
    "Flottenrüstung verschärfte den Gegensatz zu Großbritannien.",
  ],
  glossary: [
    { term: "Wilhelm II.", text: "Deutscher Kaiser und König von Preußen 1888–1918." },
    { term: "Weltpolitik", text: "Anspruch auf globale politische und koloniale Mitgestaltung." },
    { term: "Flottenpolitik", text: "Ausbau der Kriegsmarine, besonders unter Tirpitz." },
    { term: "Neues Kurs", text: "Bezeichnung für die Politik nach Bismarcks Entlassung 1890." },
  ],
  promo: {
    products: ["chronistin-tee", "reichskarte-hoodie", "banner-poster", "kaiser-tasse"],
  },
  blocks: [
    {
      type: "figure",
      src: "/articles/wilhelminisches-zeitalter/hero.jpg",
      alt: "Wilhelminisches Zeitalter: Wilhelm II., Flotte und Weltpolitik",
      width: 1200,
      height: 675,
      caption: "Ab 1888 – persönlicher Stil, lautere Weltpolitik.",
      credit: "Illustration · Deutsche Eroberung",
    },
    {
      type: "p",
      text: "**1888** wird **Wilhelm II.** Kaiser. Zwei Jahre später entlässt er **Bismarck** – und das Reich steuert in eine lautere, riskantere **Weltpolitik**.",
    },
    {
      type: "p",
      text: "Folge 3 der [Saison Deutsches Kaiserreich](/spiel/epoche/epoche-07). Vertiefung: [Flottenpolitik](/spiel/epoche/epoche-07/artikel/flottenpolitik).",
    },
    {
      type: "p",
      text: "Vertiefend u. a. **Röhl, J. C. G.: Wilhelm II.** und **Nipperdey, T.: Deutsche Geschichte 1866–1918, Bd. 2 (1992)**.",
    },
    {
      type: "p",
      text: "Merkspruch: **1888 Wilhelm II.** – **1890 Entlassung Bismarcks** – **Neuer Kurs** – **Weltpolitik** – **Flotte vs. Großbritannien** – **Ende November 1918**.",
    },
    {
      type: "p",
      text: "Quiz-Fallen: **1888** Thron ≠ **1890** Entlassung. **Weltpolitik** ≠ Bismarcksche Bündnisvorsicht. **Wilhelm II.** ≠ Wilhelm I. (Reichsgründung).",
    },
    { type: "h2", id: "steckbrief", text: "Steckbrief: Wilhelminisches Zeitalter" },
    {
      type: "table",
      caption: "Daten fürs Quiz",
      headers: ["Feld", "Angabe"],
      rows: [
        ["Kaiser", "Wilhelm II. (ab 1888)"],
        ["Bismarcks Ende", "Entlassung 1890"],
        ["Stil", "persönliche Herrschaftsansprüche"],
        ["Leitidee", "Weltpolitik"],
        ["Militär", "Flottenrüstung"],
        ["Ende der Herrschaft", "November 1918"],
      ],
    },
    {
      type: "figure",
      src: "/articles/wilhelminisches-zeitalter/steckbrief.jpg",
      alt: "Steckbrief Wilhelminisches Zeitalter: Kaiser, Weltpolitik, Flotte",
      width: 1200,
      height: 675,
      caption: "Hof, Stadt und Inszenierung – politische Kultur der Epoche.",
      credit: "Illustration · Deutsche Eroberung",
    },
    {
      type: "p",
      text: "Das „Wilhelminische“ meint nicht nur den Kaiser persönlich, sondern eine politische Kultur aus Nationalismus, Industriemacht und militärischem Prestige.",
    },
    {
      type: "p",
      text: "Quiz: Ab wann war Wilhelm II. Deutscher Kaiser? → **1888** – nach dem kurzen Kaisertum Friedrichs III.",
    },
    {
      type: "p",
      text: "Quiz: Wann entließ Wilhelm II. Bismarck? → **1890** – Ende der Bismarck-Ära.",
    },
    {
      type: "callout",
      title: "Für die Schule",
      text: "Drei Merker: **1888** Kaiser · **1890** Bismarck weg · **Weltpolitik/Flotte** bis **November 1918**.",
    },
    {
      type: "p",
      text: "Reden, Uniformen und Flottenparaden gehörten zur öffentlichen Inszenierung. Der persönliche Herrschaftsanspruch stieß an Verfassung und Parteienrealität – Reibungen waren programmiert.",
    },
    { type: "h2", id: "wilhelm", text: "Wilhelm II. und das Ende Bismarcks" },
    {
      type: "figure",
      src: "/articles/wilhelminisches-zeitalter/wilhelm.jpg",
      alt: "Wilhelm II. entlässt Bismarck 1890",
      width: 1200,
      height: 675,
      caption: "1890 – der Reichsgründer muss gehen.",
      credit: "Illustration · Deutsche Eroberung",
    },
    {
      type: "p",
      text: "**Wilhelm II.** bestieg **1888** den Thron (nach dem kurzen Kaisertum Friedrichs III.). **1890** entließ er **Bismarck** als Reichskanzler.",
    },
    {
      type: "p",
      text: "Damit endete die Ära des Reichsgründers. Der „Neue Kurs“ brach mit Teilen der vorsichtigen Bündnispolitik Bismarcks und setzte auf lautere Machtansprüche.",
    },
    {
      type: "p",
      text: "Konflikte um Sozialpolitik, Sozialistengesetz und den Einfluss des Kaisers spielten eine Rolle. Personell und stilistisch war 1890 ein Bruch – nicht das Ende des Kaiserreichs selbst.",
    },
    {
      type: "p",
      text: "Quiz: Was endete 1890 personell an der Reichsspitze der Regierung? → **Bismarcks Kanzlerschaft** – nicht das Kaiserreich selbst.",
    },
    {
      type: "p",
      text: "Quiz: Welchen Regierungsstil verband man mit Wilhelm II.? → **Persönliche Herrschaftsansprüche und Inszenierung**. Quiz: Was folgte oft genannt? → Der **„Neue Kurs“**.",
    },
    {
      type: "callout",
      title: "Drei Kaiser 1888",
      text: "**Wilhelm I.** stirbt · **Friedrich III.** kurz · **Wilhelm II.** ab 1888 – „Dreikaiserjahr“.",
    },
    {
      type: "p",
      text: "Nachfolger Bismarcks wechselten; der Kaiser blieb die zentrale Symbolfigur. Außenpolitisch wuchs das Risiko von Isolation und Misstrauen.",
    },
    { type: "h2", id: "weltpolitik", text: "Weltpolitik" },
    {
      type: "figure",
      src: "/articles/wilhelminisches-zeitalter/weltpolitik.jpg",
      alt: "Weltpolitik des Kaiserreichs: globale Machtansprüche, Kolonien und Flotte",
      width: 1200,
      height: 675,
      caption: "Globale Mitgestaltung – und wachsende Spannungen.",
      credit: "Illustration · Deutsche Eroberung",
    },
    {
      type: "p",
      text: "**Weltpolitik** bedeutete den Anspruch, als Großmacht weltweit mitzureden – über Kolonien, Flotte und internationale Krisen.",
    },
    {
      type: "p",
      text: "Diese Haltung steigerte Misstrauen bei den Nachbarn. Besonders die Flottenrüstung belastete das Verhältnis zu **Großbritannien** – Details in der [Flottenpolitik](/spiel/epoche/epoche-07/artikel/flottenpolitik).",
    },
    {
      type: "p",
      text: "Kolonialerwerb und Krisendiplomatie gehörten dazu. Die Rhetorik der „Weltgeltung“ überholte oft die vorsichtige Balance, die Bismarck noch angestrebt hatte.",
    },
    {
      type: "p",
      text: "Quiz: Was bezeichnet „Weltpolitik“? → **Globale Macht- und Mitgestaltungsansprüche**. Quiz: Welche Waffe steigerte den Gegensatz zu Großbritannien? → **Schlachtflotte / Flottenrüstung**.",
    },
    {
      type: "p",
      text: "Quiz: Wann endete die Herrschaft Wilhelms II.? → **November 1918** – Thronverzicht und Revolution.",
    },
    {
      type: "callout",
      title: "Brücke zum Krieg",
      text: "Weltpolitik, Flotte und Bündnisse bereiten den [Weg in den Weltkrieg](/spiel/epoche/epoche-07/artikel/weg-weltkrieg) vor – ohne denselben zu „erklären“ allein.",
    },
    { type: "h2", id: "weiter", text: "Was als Nächstes kommt" },
    {
      type: "p",
      text: "Folge 4: **[Kolonialismus](/spiel/epoche/epoche-07/artikel/kolonialismus)** – deutsche Kolonien und der Völkermord an Herero und Nama.",
    },
    {
      type: "p",
      text: "Lesetipp: [Flottenpolitik](/spiel/epoche/epoche-07/artikel/flottenpolitik) als Vertiefung zu Tirpitz und der Rivalität mit Großbritannien.",
    },
    {
      type: "p",
      text: "Drei Punkte fürs Quiz: **1888 / 1890** – **Weltpolitik** – **Flotte vs. GB**. Dann: Wissen beweisen.",
    },
  ],
  faq: [
    { q: "Ab wann war Wilhelm II. Kaiser?", a: "1888." },
    { q: "Wann wurde Bismarck entlassen?", a: "1890." },
    { q: "Was bedeutet Weltpolitik?", a: "Anspruch auf globale Macht- und Mitgestaltung." },
    { q: "Welche Rüstung belastete das Verhältnis zu Großbritannien?", a: "Die Flottenrüstung." },
  ],
  sources: [
    "Röhl, J. C. G.: Wilhelm II., mehrere Bände",
    "Nipperdey, T.: Deutsche Geschichte 1866–1918, Bd. 2, 1992",
    "Deutsche Eroberung Lexikon: Saison 07 / Wilhelminisches Zeitalter",
  ],
  questions: [
    q("Ab wann war Wilhelm II. Deutscher Kaiser?", ["1871", "1888", "1890", "1914"], 1, "Nach Friedrich III."),
    q("Wann entließ Wilhelm II. Bismarck?", ["1871", "1878", "1890", "1918"], 2, "Ende der Bismarck-Ära."),
    q("Was bezeichnet „Weltpolitik“ im Kaiserreich?", ["Nur Agrarreform", "Globale Macht- und Mitgestaltungsansprüche", "Nur den Wiener Kongress", "Nur die Hanse"], 1, "Kolonien, Flotte, internationale Krisen."),
    q("Welche Waffe steigerte den Gegensatz zu Großbritannien?", ["Nur die Landwehr 1813", "Die Schlachtflotte / Flottenrüstung", "Nur die Paulskirche", "Nur die Zensur 1819"], 1, "Tirpitzsche Flottenpolitik."),
    q("Was endete 1890 personell an der Reichsspitze der Regierung?", ["Das Kaiserreich selbst", "Bismarcks Kanzlerschaft", "Nur der Reichstag", "Nur alle Kolonien"], 1, "Entlassung durch Wilhelm II."),
    q("Welchen Regierungsstil verband man mit Wilhelm II.?", ["Nur absolute Demokratie", "Persönliche Herrschaftsansprüche und Inszenierung", "Nur Klosterleben", "Nur Schweiz-Modell"], 1, "Wilhelminischer Stil."),
    q("Wann endete die Herrschaft Wilhelms II.?", ["1890", "1914", "November 1918", "1933"], 2, "Thronverzicht / Revolution."),
    q("Was folgte auf Bismarcks Entlassung oft genannt?", ["Der Rheinbund", "Der „Neue Kurs“", "Nur die Goldene Bulle", "Nur Karlsbad 1819"], 1, "Politik nach 1890."),
  ],
  body: [
    "Wilhelm II. wurde 1888 Kaiser und entließ Bismarck 1890.",
    "Weltpolitik und Flottenrüstung prägten das Wilhelminische Zeitalter.",
  ],
};
