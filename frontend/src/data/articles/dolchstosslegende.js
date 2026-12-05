import { q } from "@/data/helpers";

/** SEO long-form article: Dolchstoßlegende (Saison 08 / Folge 2 Vertiefung) */
export const ARTICLE_DOLCHSTOSSLEGENDE = {
  id: "dolchstosslegende",
  episode: "e08-2",
  parent: "versailles",
  title: "Dolchstoßlegende",
  headline: "Falsche Behauptung vom „Dolchstoß“ und ihre politische Wirkung",
  summary:
    "Die Dolchstoßlegende behauptete, das unbesiegte Heer sei 1918 von der Heimat „von hinten erdolcht“ worden. Historisch ist sie widerlegt; politisch diente sie der Hetze gegen Republik, Linke und jüdische Deutsche.",
  seo: {
    title: "Dolchstoßlegende kritisch einordnen | Deutsche Eroberung",
    description:
      "Was die Dolchstoßlegende behauptete, warum sie falsch ist und wie sie die Weimarer Republik belastete – Kernfakten zur kritischen Einordnung.",
    image: "/articles/dolchstosslegende/hero.jpg",
    published: "2026-12-04",
    updated: "2026-12-05",
  },
  answer: {
    heading: "Was war die Dolchstoßlegende?",
    text:
      "Rechte und militärische Kreise behaupteten nach 1918, das deutsche Heer sei im Feld unbesiegt geblieben und nur durch einen „Dolchstoß“ der Heimat – Revolution, Sozialisten, Juden – besiegt worden. Das widerspricht den militärischen und wirtschaftlichen Realitäten von 1918 und diente der Delegitimierung der Republik.",
  },
  takeaways: [
    "Behauptung: Heer unbesiegt, „Verrat“ in der Heimat.",
    "Historisch falsch: 1918 drohte der militärische Zusammenbruch.",
    "Verbreitet von Teilen der alten Eliten und der politischen Rechten.",
    "Ziel: Schuld auf Republik und politische Gegner abwälzen.",
    "Wirkung: Gift für die Akzeptanz der Demokratie.",
  ],
  glossary: [
    { term: "Dolchstoßlegende", text: "Falsche Erzählung vom Verrat der Heimat am unbesiegten Heer 1918." },
    { term: "Heimatfront", text: "Zivilgesellschaft und Politik hinter der Front im Krieg." },
    { term: "Delegitimierung", text: "Infragestellung der Rechtmäßigkeit und Autorität der Republik." },
    { term: "Novemberverbrecher", text: "Schimpfwort der Rechten gegen Träger der Revolution und des Waffenstillstands." },
  ],
  promo: {
    products: ["chronistin-tee", "reichskarte-hoodie", "banner-poster", "kaiser-tasse"],
  },
  blocks: [
    {
      type: "figure",
      src: "/articles/dolchstosslegende/hero.jpg",
      alt: "Dolchstoßlegende kritisch: widerlegte Propaganda gegen die Republik",
      width: 1200,
      height: 675,
      caption: "Eine Lüge mit politischer Sprengkraft – klar widerlegt.",
      credit: "Illustration · Deutsche Eroberung · kritische Einordnung",
    },
    {
      type: "p",
      text: "Die **Dolchstoßlegende** ist eine der wirkmächtigsten Lügen der Nachkriegszeit. Sie muss klar als **Propaganda** und als **Geschichtsfälschung** eingeordnet werden.",
    },
    {
      type: "p",
      text: "Vertiefung zu [Versailles & Nachkrieg](/spiel/epoche/epoche-08/artikel/versailles).",
    },
    {
      type: "p",
      text: "Vertiefend u. a. **Barth, B.: Dolchstoßlegenden und politische Desintegration (2003)** und **Winkler, H. A.: Weimar 1918–1933 (1993)**.",
    },
    {
      type: "p",
      text: "Merkspruch: **Behauptung falsch** – **Heer 1918 erschöpft** – **Feindbilder Republik/Linke** – **oft antisemitisch** – **Delegitimierung**.",
    },
    {
      type: "p",
      text: "Quiz-Fallen: Die Legende ist **nicht** „umstrittene Meinung“, sondern **widerlegt**. **Novemberverbrecher** = Schimpfwort, kein historischer Fachbegriff.",
    },
    { type: "h2", id: "steckbrief", text: "Steckbrief: Dolchstoßlegende" },
    {
      type: "table",
      caption: "Daten fürs Quiz",
      headers: ["Feld", "Angabe"],
      rows: [
        ["Kernbehauptung", "Heer unbesiegt; Verrat durch die Heimat"],
        ["Zeit", "ab 1918/19 verbreitet"],
        ["Historischer Befund", "widerlegt / falsch"],
        ["Träger", "u. a. rechte und militärische Kreise"],
        ["Feindbilder", "Republik, Linke, oft antisemitisch aufgeladen"],
        ["Wirkung", "Delegitimierung der Weimarer Demokratie"],
      ],
    },
    {
      type: "figure",
      src: "/articles/dolchstosslegende/steckbrief.jpg",
      alt: "Steckbrief Dolchstoßlegende: Behauptung widerlegt, politische Wirkung",
      width: 1200,
      height: 675,
      caption: "Fakten gegen Mythos – fürs Quiz und für die Erinnerung.",
      credit: "Illustration · Deutsche Eroberung · kritische Einordnung",
    },
    {
      type: "p",
      text: "Bereits 1919 wurde die Erzählung öffentlich gepflegt. Sie verband sich mit dem Kampf gegen Versailles und gegen die „Novemberverbrecher“.",
    },
    {
      type: "p",
      text: "Quiz: Was behauptete die Legende? → **Heer unbesiegt, von der Heimat verraten**. Quiz: Historiker-Bewertung? → **Falsch / widerlegt**.",
    },
    {
      type: "callout",
      title: "Für die Schule",
      text: "Drei Sätze: **Was behauptet?** · **Warum falsch?** · **Wozu politisch genutzt?**",
    },
    {
      type: "p",
      text: "Teile der OHL hatten die Niederlage vorbereitet und wollten die Verantwortung abschieben. Die Legende war strategisch – nicht naiv.",
    },
    { type: "h2", id: "behauptung", text: "Was wurde behauptet?" },
    {
      type: "figure",
      src: "/articles/dolchstosslegende/behauptung.jpg",
      alt: "Propagandabehauptung der Dolchstoßlegende kritisch dargestellt",
      width: 1200,
      height: 675,
      caption: "Die Behauptung – nicht die Wahrheit.",
      credit: "Illustration · Deutsche Eroberung · kritische Einordnung",
    },
    {
      type: "p",
      text: "Laut Legende sei das deutsche Heer **im Feld ungeschlagen** gewesen. Die Niederlage komme von einem **„Dolchstoß“** der Heimat: Revolution, Streiks, Sozialisten – oft mit **antisemitischen** Unterstellungen.",
    },
    {
      type: "p",
      text: "So wurde die Schuld von Militärführung und Kriegsrealität auf die junge Demokratie und ihre Unterstützer verschoben.",
    },
    {
      type: "p",
      text: "Das Bild vom „Dolch im Rücken“ war eingängig und giftig. Es erklärte nicht den Krieg – es suchte Sündenböcke.",
    },
    {
      type: "p",
      text: "Quiz: Wann verbreitet? → **ab 1918/19**. Quiz: Wen machte Propaganda verantwortlich? → **Republik, Linke – oft antisemitisch aufgeladen**.",
    },
    {
      type: "callout",
      title: "Warnung",
      text: "Die Legende **wiederholen** ohne Einordnung reproduziert Hetze. Immer: **Behauptung → Widerlegung → Wirkung**.",
    },
    {
      type: "p",
      text: "Auch das Schimpfwort **„Novemberverbrecher“** gehört in diesen Zusammenhang: Revolution und Waffenstillstand wurden kriminalisiert.",
    },
    { type: "h2", id: "einordnung", text: "Kritische Einordnung" },
    {
      type: "figure",
      src: "/articles/dolchstosslegende/einordnung.jpg",
      alt: "Kritische Einordnung: militärische Erschöpfung 1918 widerlegt den Mythos",
      width: 1200,
      height: 675,
      caption: "1918: Erschöpfung und Zusammenbruch – nicht „unbesiegt“.",
      credit: "Illustration · Deutsche Eroberung · kritische Einordnung",
    },
    {
      type: "p",
      text: "Historisch war die deutsche Lage **1918** militärisch und wirtschaftlich aussichtslos: Erschöpfung, Materialüberlegenheit der Entente, Zusammenbruch der Verbündeten. Der Waffenstillstand folgte auf eine reale Niederlage.",
    },
    {
      type: "p",
      text: "Die Dolchstoßlegende ist daher **keine Erklärung**, sondern **Propaganda**. Sie untergrub Vertrauen in die Republik und bereitete den Boden für weitere rechte Gewalt und Hetze.",
    },
    {
      type: "p",
      text: "Hindenburg und andere griffen das Narrativ öffentlich auf. Die Wirkung reichte weit über 1919 hinaus – bis in die Sprache der Feinde der Demokratie.",
    },
    {
      type: "p",
      text: "Quiz: Was war 1918 militärisch real? → **Erschöpfung und drohender Zusammenbruch**. Quiz: Politischer Zweck? → **Delegitimierung der Weimarer Republik**.",
    },
    {
      type: "p",
      text: "Quiz: Schimpfwort der Rechten? → **„Novemberverbrecher“**. Quiz: Parent-Thema? → **Versailles & Nachkrieg**.",
    },
    {
      type: "callout",
      title: "Parent-Thema",
      text: "Gehört zu **[Versailles & Nachkrieg](/spiel/epoche/epoche-08/artikel/versailles)** – Vertiefung Folge 2.",
    },
    { type: "h2", id: "weiter", text: "Ausblick" },
    {
      type: "p",
      text: "Zurück zu [Versailles](/spiel/epoche/epoche-08/artikel/versailles). Folge 3: [Krisenjahre](/spiel/epoche/epoche-08/artikel/krisenjahre-weimar).",
    },
    {
      type: "p",
      text: "Drei Punkte fürs Quiz: **Behauptung** – **widerlegt (1918)** – **Delegitimierung**. Dann: Wissen beweisen.",
    },
  ],
  faq: [
    { q: "Was behauptete die Dolchstoßlegende?", a: "Das Heer sei unbesiegt und von der Heimat verraten worden." },
    { q: "Ist die Dolchstoßlegende historisch haltbar?", a: "Nein; sie widerspricht der militärischen und wirtschaftlichen Lage 1918." },
    { q: "Wozu diente sie politisch?", a: "Zur Delegitimierung der Republik und zur Schuldzuweisung an Gegner." },
    { q: "Zu welchem Parent-Thema gehört sie?", a: "Versailles & Nachkrieg." },
  ],
  sources: [
    "Barth, B.: Dolchstoßlegenden und politische Desintegration, 2003",
    "Winkler, H. A.: Weimar 1918–1933, 1993",
    "Deutsche Eroberung Lexikon: Saison 08 / Dolchstoßlegende",
  ],
  questions: [
    q("Was behauptete die Dolchstoßlegende?", ["Sofortiger Sieg 1918", "Das Heer sei unbesiegt und von der Heimat verraten worden", "Nur Agrarreform", "Nur Hanseprivilegien"], 1, "Propagandaerzählung."),
    q("Wie bewerten Historiker die Legende?", ["Als korrekte Kriegserklärung", "Als falsch / widerlegt", "Als neutrales Wetterphänomen", "Als Schulgesetz"], 1, "Geschichtsfälschung."),
    q("Wann verbreitete sie sich besonders?", ["1815", "ab 1918/19", "1648", "1990"], 1, "Nach Kriegsende und Revolution."),
    q("Wen machte die Propaganda oft verantwortlich?", ["Nur die Entente allein ohne Innenpolitik", "Republik, Linke – oft antisemitisch aufgeladen", "Nur den Wiener Kongress", "Nur die Hanse"], 1, "Feindbilder der Rechten."),
    q("Was war 1918 militärisch real?", ["Unbegrenzter deutscher Endsieg", "Erschöpfung und drohender Zusammenbruch", "Nur Turniersiege", "Sofortige EU"], 1, "Gegen die Legende."),
    q("Wozu diente die Legende politisch?", ["Nur zur Schulreform", "Zur Delegitimierung der Weimarer Republik", "Nur zur Flottenbau-Feier", "Nur zur Hansegründung"], 1, "Hetze gegen die Demokratie."),
    q("Welches Schimpfwort nutzte die Rechte oft?", ["Nur „Wirtschaftswunder“", "„Novemberverbrecher“", "Nur „Kaiser 1871“", "Nur „Hanseat“"], 1, "Gegen Revolution und Waffenstillstand."),
    q("Zu welchem Parent-Thema gehört die Dolchstoßlegende?", ["Goldene Zwanziger allein", "Versailles & Nachkrieg", "Nur Bandkeramik", "Nur 1848"], 1, "Vertiefung Folge 2."),
  ],
  body: [
    "Die Dolchstoßlegende behauptete fälschlich, das unbesiegte Heer sei 1918 von der Heimat verraten worden.",
    "Sie diente der Hetze gegen die Republik und widerspricht den historischen Fakten.",
  ],
};
