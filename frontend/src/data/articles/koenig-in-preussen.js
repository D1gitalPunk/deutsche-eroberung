import { q } from "@/data/helpers";

/** SEO long-form article: König in Preußen (Saison 05 / Folge 3) */
export const ARTICLE_KOENIG_IN_PREUSSEN = {
  id: "koenig-in-preussen",
  episode: "e05-3",
  parent: null,
  title: "König in Preußen",
  headline: "1701: Krönung in Königsberg – Friedrich I. und der Königsanspruch",
  summary:
    "Am 18. Januar 1701 krönte sich Friedrich III. von Brandenburg in Königsberg zum König in Preußen (Friedrich I.). Der Titel galt für das außerhalb des Reichs liegende Herzogtum Preußen und hob Brandenburg-Preußen unter die europäischen Königreiche.",
  seo: {
    title: "König in Preußen 1701: Krönung Königsberg | Deutsche Eroberung",
    description:
      "Krönung Friedrichs I. 1701 in Königsberg zum König in Preußen – Titel, Diplomatie und Weg zum Soldatenkönig erklärt.",
    image: "/articles/koenig-in-preussen/hero.jpg",
    published: "2026-12-04",
    updated: "2026-12-05",
  },
  answer: {
    heading: "Was bedeutet „König in Preußen“?",
    text:
      "1701 ließ sich Kurfürst Friedrich III. in Königsberg als Friedrich I. zum König in Preußen krönen. Der Titel bezog sich auf das Herzogtum Preußen außerhalb des Heiligen Römischen Reichs; innerhalb des Reichs blieb er Kurfürst von Brandenburg.",
  },
  takeaways: [
    "18. Januar 1701: Krönung in Königsberg.",
    "Friedrich III. von Brandenburg wird König Friedrich I.",
    "Titel „König in Preußen“ – bezogen auf das Herzogtum Preußen.",
    "Innerhalb des Reichs blieb er Kurfürst von Brandenburg.",
    "Nachfolger ab 1713: Friedrich Wilhelm I., der Soldatenkönig.",
  ],
  glossary: [
    { term: "König in Preußen", text: "Titel ab 1701; bezog sich auf Preußen außerhalb des Reichs." },
    { term: "Königsberg", text: "Krönungsort am 18. Januar 1701; heute Kaliningrad." },
    { term: "Friedrich I.", text: "Erster König in Preußen; zuvor Kurfürst Friedrich III. von Brandenburg." },
    { term: "Herzogtum Preußen", text: "Gebiet an der Ostsee, seit 1618 mit Brandenburg in Personalunion." },
  ],
  promo: {
    products: ["chronistin-tee", "reichskarte-hoodie", "banner-poster", "kaiser-tasse"],
  },
  blocks: [
    {
      type: "figure",
      src: "/articles/koenig-in-preussen/hero.jpg",
      alt: "König in Preußen 1701: Krönung in Königsberg und Aufstieg Brandenburg-Preußens",
      width: 1200,
      height: 675,
      caption: "1701 – vom Kurfürsten zum König in Preußen.",
      credit: "Illustration · Deutsche Eroberung",
    },
    {
      type: "p",
      text: "Um **1700** wollte Brandenburg denselben Rang wie Frankreich, England oder Spanien. Die Lösung der Dynastie Hohenzollern: eine Königskrone – aber nicht „im Reich“, sondern **in Preußen**.",
    },
    {
      type: "p",
      text: "Folge 3 der [Saison Absolutismus & Aufstieg Preußens](/spiel/epoche/epoche-05), nach dem [Großen Kurfürsten](/spiel/epoche/epoche-05/artikel/grosser-kurfuerst). Vertiefung: [Soldatenkönig](/spiel/epoche/epoche-05/artikel/soldatenkoenig).",
    },
    {
      type: "p",
      text: "Vertiefend u. a. **Clark, C.: Preußen. Aufstieg und Niedergang (2007)** und **Duchhardt, H.: Barock und Aufklärung (2007)**.",
    },
    {
      type: "p",
      text: "Merkspruch: **18. Januar 1701** – **Königsberg** – **Friedrich III. → Friedrich I.** – **König in Preußen** – **Kurfürst von Brandenburg bleibt**.",
    },
    {
      type: "p",
      text: "Quiz-Fallen: **Friedrich I.** (Krönung 1701) ≠ **Friedrich Wilhelm I.** (Soldatenkönig 1713–1740) ≠ **Friedrich II.** (1740–1786) ≠ **Friedrich III.** (Name vor der Krönung, nicht „König III.“).",
    },
    { type: "h2", id: "steckbrief", text: "Steckbrief: Königskrone 1701" },
    {
      type: "table",
      caption: "Daten fürs Quiz",
      headers: ["Feld", "Angabe"],
      rows: [
        ["Datum", "18. Januar 1701"],
        ["Ort", "Königsberg"],
        ["Person", "Friedrich III. → König Friedrich I."],
        ["Titel", "König in Preußen"],
        ["Bezug", "Herzogtum Preußen (außerhalb des Reichs)"],
        ["Nachfolger", "Friedrich Wilhelm I. ab 1713"],
      ],
    },
    {
      type: "p",
      text: "Seit **1618** hing das **Herzogtum Preußen** persönlich mit Brandenburg zusammen (Personalunion der Hohenzollern). Die Ostseeprovinz lag **außerhalb** der Reichsgrenze – dort war ein Königstitel diplomatisierbar, ohne den Kaiser als Oberherrn im Reich zu entthronen.",
    },
    {
      type: "p",
      text: "**Kaiser Leopold I.** stimmte im Kontext des **Spanischen Erbfolgekriegs** zu – Brandenburg stellte Truppen und erhielt im Gegenzug die königliche Würde. Ohne kaiserliche Anerkennung wäre die Krone ein bloßes Selbstrecht gewesen.",
    },
    {
      type: "p",
      text: "Quiz: Wann Krönung? → **18. Januar 1701** – nicht 1648 (Westfalen), nicht 1685 (Potsdam), nicht 1740 (Friedrich II.).",
    },
    {
      type: "p",
      text: "Quiz: Vor der Krönung hieß der Herrscher als Kurfürst? → **Friedrich III. von Brandenburg** – nach der Krönung **König Friedrich I.**",
    },
    {
      type: "callout",
      title: "Für die Schule",
      text: "Vier Merker: 1701 · Königsberg · König **in** Preußen · Kurfürst von Brandenburg **innerhalb** des Reichs.",
    },
    {
      type: "p",
      text: "Die Krönung schließt die Arbeit des [Großen Kurfürsten](/spiel/epoche/epoche-05/artikel/grosser-kurfuerst) ab: Heer, Peuplierung und Landeshoheit machten aus einem Kurfürstentum eine **europäische Königsmacht**.",
    },
    { type: "h2", id: "kroenung", text: "Krönung in Königsberg" },
    {
      type: "figure",
      src: "/articles/koenig-in-preussen/kroenung.jpg",
      alt: "Krönung 1701 in Königsberg: Friedrich I. und Sophie Charlotte",
      width: 1200,
      height: 675,
      caption: "18. Januar 1701 – Zeremonie im Herzogtum Preußen.",
      credit: "Illustration · Deutsche Eroberung · keine historische Aufnahme",
    },
    {
      type: "p",
      text: "Am **18. Januar 1701** krönte sich Friedrich in **Königsberg** selbst und ließ seine Frau **Sophie Charlotte** zur Königin krönen. Pracht, Prozession und Hofzeremonie sollten den neuen Rang sichtbar machen – im Stil barocker Königshöfe.",
    },
    {
      type: "p",
      text: "**Königsberg** lag im **Herzogtum Preußen** – deshalb der Krönungsort, nicht **Berlin** oder das kurbrandenburgische Kernland. Wer „Wo wurde gekrönt?“ fragt, erwartet fast immer **Königsberg** (heute **Kaliningrad**).",
    },
    {
      type: "p",
      text: "Die Selbstkrönung folgte dem Muster absolutistischer Herrscher: Der König nimmt die Krone, statt sie vom Papst oder Kaiser „geschenkt“ zu bekommen – allerdings nur nach vorausgehender kaiserlicher Zustimmung.",
    },
    {
      type: "p",
      text: "Quiz: „Wo fand die Krönung statt?“ → **Königsberg** – nicht Potsdam, nicht Wien, nicht Versailles.",
    },
    {
      type: "p",
      text: "Quiz: „Welches Datum?“ → **18. Januar 1701** – nicht der Westfälische Frieden 1648, nicht Fehrbellin 1675.",
    },
    {
      type: "callout",
      title: "Nicht verwechseln",
      text: "**Königsberg** (Krönung 1701) ≠ **Berlin** (Residenz und spätere Hauptstadt) ≠ **Potsdam** (Schloss und Soldatenkönig).",
    },
    {
      type: "p",
      text: "Unter Friedrich I. wuchsen Hofkultur und Ausgaben – im Kontrast zum sparsamen Sohn **Friedrich Wilhelm I.**, dem späteren [Soldatenkönig](/spiel/epoche/epoche-05/artikel/soldatenkoenig).",
    },
    { type: "h2", id: "titel", text: "„In“ statt „von“ Preußen" },
    {
      type: "figure",
      src: "/articles/koenig-in-preussen/titel.jpg",
      alt: "Titel König in Preußen: Reichsgrenze und Herzogtum Preußen",
      width: 1200,
      height: 675,
      caption: "„In Preußen“ – Bezug auf das Gebiet außerhalb des Reichs.",
      credit: "Illustration · Deutsche Eroberung",
    },
    {
      type: "p",
      text: "Der Titel lautete bewusst **König in Preußen**, nicht „von Preußen“ oder „König von Brandenburg“. Er galt für das Gebiet **östlich der Reichsgrenze**. Innerhalb des Heiligen Römischen Reichs blieb Friedrich **Kurfürst von Brandenburg** – eine **Doppelrolle**.",
    },
    {
      type: "p",
      text: "Warum „**in**“? Juristisch und diplomatisch grenzte man die Königswürde auf **Preußen außerhalb des Reichs** ein. So musste der Kaiser nicht zugeben, dass im Reich ein zweiter König neben ihm existierte – nur ein König **in** einem nicht-reichsständischen Herzogtum.",
    },
    {
      type: "p",
      text: "Erst später setzte sich umgangssprachlich „König von Preußen“ durch. Für Schule, Abitur und Quiz gilt die Formel von **1701**: **König in Preußen**.",
    },
    {
      type: "p",
      text: "Quiz: „Wie lautete der Titel von 1701?“ → **König in Preußen** – nicht „Kaiser von Deutschland“, nicht „nur König von Brandenburg“ im Reich.",
    },
    {
      type: "p",
      text: "Quiz: „Warum ‚in‘ Preußen?“ → **Weil der Titel das Herzogtum Preußen außerhalb des Reichs meinte** – innerhalb des Reichs blieb er Kurfürst.",
    },
    {
      type: "p",
      text: "Quiz: „Was blieb er innerhalb des Reichs?“ → **Kurfürst von Brandenburg** – nicht Papst, nicht nur Herzog ohne Kurwürde.",
    },
    {
      type: "callout",
      title: "Zwei Hüte",
      text: "Außerhalb des Reichs: **König in Preußen**. Im Reich: **Kurfürst von Brandenburg** – beides dieselbe Person (Friedrich I. / Friedrich III.).",
    },
    {
      type: "p",
      text: "Das **Herzogtum Preußen** war seit dem Mittelalter unter deutschem Orden und polnischer Lehnshoheit komplex geworden; die Hohenzollern nutzten die **Außereichslage** für den Königstitel – eine geschickte Lücke im imperialen Rangsystem.",
    },
    { type: "h2", id: "bedeutung", text: "Rang und Dynastie" },
    {
      type: "figure",
      src: "/articles/koenig-in-preussen/bedeutung.jpg",
      alt: "Bedeutung der Krönung 1701: europäischer Rang und Hohenzollern-Dynastie",
      width: 1200,
      height: 675,
      caption: "Aufstieg in den Kreis der Königreiche.",
      credit: "Illustration · Deutsche Eroberung",
    },
    {
      type: "p",
      text: "Mit der Krone stieg **Brandenburg-Preußen** in den Kreis der **europäischen Königreiche** auf. Hof, Diplomatie, Allianzen und Prestige wuchsen – auch wenn die **Finanzen** unter Friedrich I. oft unter Prunk und Representation litten.",
    },
    {
      type: "p",
      text: "Die Krönung war **Symbol und Realität** zugleich: Verbündete und Rivalen mussten Preußen fortan als Königshaus behandeln, nicht nur als eines von vielen Kurfürstentümern.",
    },
    {
      type: "p",
      text: "Quiz: „Welcher Kaiser stimmte dem Königstitel zu?“ → **Leopold I.** – im Kontext des Spanischen Erbfolgekriegs, nicht Karl V. oder Napoleon.",
    },
    {
      type: "p",
      text: "Die Dynastie **Hohenzollern** trug nun Königskrone und Kurhut zugleich – Grundlage für alle späteren preußischen Könige bis **1918**.",
    },
    {
      type: "p",
      text: "Nach Friedrichs Tod **1713** übernahm **Friedrich Wilhelm I.**: weniger Prunk, mehr Armee und Beamtenstaat – der [Soldatenkönig](/spiel/epoche/epoche-05/artikel/soldatenkoenig), der das militärische Erbe des Großen Kurfürsten radikalisierte.",
    },
    {
      type: "callout",
      title: "Folge in der Saison",
      text: "1701 Krone · 1713 Wechsel zum Soldatenkönig · 1740 Friedrich II. und [Schlesien](/spiel/epoche/epoche-05/artikel/friedrich-ii-schlesien).",
    },
    {
      type: "p",
      text: "Clark betont: Die Krönung wäre ohne den vorherigen **Territorial- und Militäraufbau** undenkbar – sie ist Höhepunkt einer Entwicklung, kein isoliertes Fest.",
    },
    { type: "h2", id: "weiter", text: "Was als Nächstes kommt" },
    {
      type: "p",
      text: "Unter dem **Soldatenkönig** wird der **Beamtenstaat** geschmiedet, die Armee vergrößert, der Hof gespart. Ab **1740** greift **Friedrich II.** nach **Schlesien** – mit Heer und Kasse, die sein Vater hinterließ.",
    },
    {
      type: "p",
      text: "Lesetipp: [Soldatenkönig](/spiel/epoche/epoche-05/artikel/soldatenkoenig) als Vertiefung zu Folge 3; danach [Friedrich II. und Schlesien](/spiel/epoche/epoche-05/artikel/friedrich-ii-schlesien).",
    },
    {
      type: "p",
      text: "Drei Punkte fürs Quiz: **1701 Königsberg** – **König in Preußen** – **Kurfürst im Reich**. Dann: Wissen beweisen.",
    },
  ],
  faq: [
    { q: "Wann fand die Krönung statt?", a: "Am 18. Januar 1701." },
    { q: "Wo wurde gekrönt?", a: "In Königsberg." },
    { q: "Wie lautete der Titel?", a: "König in Preußen." },
    { q: "Wer folgte 1713?", a: "Friedrich Wilhelm I., der Soldatenkönig." },
  ],
  sources: [
    "Clark, C.: Preußen. Aufstieg und Niedergang, 2007",
    "Duchhardt, H.: Barock und Aufklärung, 2007",
    "Deutsche Eroberung Lexikon: Saison 05 / König in Preußen",
  ],
  questions: [
    q("Wann wurde Friedrich I. zum König in Preußen gekrönt?", ["1648", "1685", "1701", "1740"], 2, "Am 18. Januar 1701."),
    q("Wo fand die Krönung statt?", ["Berlin", "Königsberg", "Potsdam", "Breslau"], 1, "Im Herzogtum Preußen."),
    q("Wie lautete der Titel von 1701?", ["Kaiser von Deutschland", "König in Preußen", "König von Brandenburg", "Herzog von Österreich"], 1, "Bezug auf Preußen außerhalb des Reichs."),
    q("Wie hieß der Kurfürst vor der Krönung?", ["Friedrich II.", "Friedrich III. von Brandenburg", "Wilhelm I.", "August II."], 1, "Er wurde König Friedrich I."),
    q("Warum „in“ Preußen?", ["Weil Preußen im Reich lag", "Weil der Titel das Herzogtum Preußen außerhalb des Reichs meinte", "Weil der Papst es so wollte", "Weil es nur ein Scherz war"], 1, "Innerhalb des Reichs blieb er Kurfürst."),
    q("Wer folgte 1713 auf dem Thron?", ["Friedrich II.", "Friedrich Wilhelm I.", "Leopold I.", "Maria Theresia"], 1, "Der Soldatenkönig."),
    q("Welcher Kaiser stimmte dem Königstitel zu?", ["Karl V.", "Leopold I.", "Napoleon", "Maximilian I."], 1, "Im Kontext des Spanischen Erbfolgekriegs."),
    q("Was blieb Friedrich innerhalb des Reichs?", ["Papst", "Kurfürst von Brandenburg", "Nur Bürger", "Nur Herzog von Bayern"], 1, "Doppelrolle König/Kurfürst."),
  ],
  body: [
    "Am 18. Januar 1701 krönte sich Friedrich III. von Brandenburg in Königsberg zum König in Preußen (Friedrich I.).",
    "Der Titel bezog sich auf das Herzogtum Preußen außerhalb des Reichs; 1713 folgte Friedrich Wilhelm I.",
  ],
};