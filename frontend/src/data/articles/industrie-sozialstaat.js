import { q } from "@/data/helpers";

/** SEO long-form article: Industrie & Sozialstaat (Saison 07 / Folge 1) */
export const ARTICLE_INDUSTRIE_SOZIALSTAAT = {
  id: "industrie-sozialstaat",
  episode: "e07-1",
  parent: null,
  title: "Industrie & Sozialstaat",
  headline: "Industrialisierung, Sozialgesetzgebung und Arbeiterbewegung im Kaiserreich",
  summary:
    "Im Deutschen Kaiserreich beschleunigte sich die Industrialisierung. Unter Bismarck entstanden ab den 1880er Jahren Sozialversicherungen; zugleich wuchsen Arbeiterbewegung und Sozialdemokratie.",
  seo: {
    title: "Industrie & Sozialstaat im Kaiserreich | Deutsche Eroberung",
    description:
      "Industrialisierung, Bismarcks Sozialgesetzgebung und Arbeiterbewegung im Deutschen Kaiserreich – Kernfakten.",
    image: "/articles/industrie-sozialstaat/hero.jpg",
    published: "2026-12-04",
    updated: "2026-12-05",
  },
  answer: {
    heading: "Was kennzeichnete Industrie und Sozialstaat im Kaiserreich?",
    text:
      "Das Kaiserreich erlebte rasante Industrialisierung (Eisenbahn, Kohle, Stahl, Chemie). Bismarck führte ab 1883 Sozialversicherungen ein, um die Arbeiterschaft zu binden; die Arbeiterbewegung und die SPD wuchsen trotzdem weiter.",
  },
  takeaways: [
    "Industrialisierung: Kohle, Stahl, Chemie, Maschinenbau, Urbanisierung.",
    "Sozialgesetzgebung Bismarcks ab den 1880er Jahren.",
    "Krankenversicherung 1883, Unfallversicherung 1884, Invaliditäts- und Altersversicherung 1889.",
    "Arbeiterbewegung und SPD gewannen an Bedeutung.",
    "Sozialpolitik diente auch der Integration und der Abwehr der Sozialdemokratie.",
  ],
  glossary: [
    { term: "Industrialisierung", text: "Übergang zu fabrikmäßiger Produktion und Wachstum von Industrie und Städten." },
    { term: "Sozialgesetzgebung", text: "Gesetze zur sozialen Absicherung, im Kaiserreich besonders unter Bismarck." },
    { term: "Arbeiterbewegung", text: "Organisationen und Parteien der Industriearbeiterschaft, u. a. Gewerkschaften und SPD." },
    { term: "SPD", text: "Sozialdemokratische Partei Deutschlands; wichtige Kraft der Arbeiterbewegung." },
  ],
  promo: {
    products: ["chronistin-tee", "reichskarte-hoodie", "banner-poster", "kaiser-tasse"],
  },
  blocks: [
    {
      type: "figure",
      src: "/articles/industrie-sozialstaat/hero.jpg",
      alt: "Industrie und Sozialstaat im Kaiserreich: Fabriken, Städte und frühe Sozialversicherung",
      width: 1200,
      height: 675,
      caption: "Nach 1871 – Industriemacht und soziale Frage zugleich.",
      credit: "Illustration · Deutsche Eroberung",
    },
    {
      type: "p",
      text: "Nach **1871** wird das Kaiserreich zur **Industriemacht**. Fabriken, Eisenbahnen und Großstädte prägen Alltag und Politik – und die soziale Frage wird zum Staatsthema.",
    },
    {
      type: "p",
      text: "Folge 1 der [Saison Deutsches Kaiserreich](/spiel/epoche/epoche-07). Vertiefung: [Sozialgesetzgebung](/spiel/epoche/epoche-07/artikel/sozialgesetzgebung).",
    },
    {
      type: "p",
      text: "Vertiefend u. a. **Wehler, H.-U.: Deutsche Gesellschaftsgeschichte, Bd. 3 (1995)** und **Nipperdey, T.: Deutsche Geschichte 1866–1918, Bd. 1 (1990)**.",
    },
    {
      type: "p",
      text: "Merkspruch: **Industrialisierung** – **Urbanisierung** – **Krankenversicherung 1883** – **Unfall 1884** – **Alter/Invalidität 1889** – **SPD wächst trotzdem**.",
    },
    {
      type: "p",
      text: "Quiz-Fallen: **Sozialversicherungen der 1880er** ≠ **Novemberrevolution 1918** ≠ **Reichsgründung 1871** allein. **Bismarck** prägt Sozialpolitik ≠ **Wilhelm II.** allein als Erfinder der Versicherungen.",
    },
    { type: "h2", id: "steckbrief", text: "Steckbrief: Industrie & Sozialstaat" },
    {
      type: "table",
      caption: "Daten fürs Quiz",
      headers: ["Feld", "Angabe"],
      rows: [
        ["Zeitraum", "Kaiserreich ab 1871"],
        ["Wirtschaft", "Industrialisierung, Urbanisierung"],
        ["Sozialpolitik", "Bismarcks Sozialversicherungen (1880er)"],
        ["Krankenversicherung", "1883"],
        ["Unfallversicherung", "1884"],
        ["Invalidität/Alter", "1889"],
      ],
    },
    {
      type: "figure",
      src: "/articles/industrie-sozialstaat/steckbrief.jpg",
      alt: "Steckbrief Kaiserreich: Industrialisierung und frühe Sozialpolitik",
      width: 1200,
      height: 675,
      caption: "Wirtschaftswachstum und soziale Absicherung – zwei Seiten einer Epoche.",
      credit: "Illustration · Deutsche Eroberung",
    },
    {
      type: "p",
      text: "Deutschland holte in der zweiten Hälfte des 19. Jahrhunderts industriell stark auf und wurde zu einer der führenden Wirtschaftsmächte Europas. Ruhrgebiet, Sachsen und Berlin standen für Kohle, Maschinen und Chemie.",
    },
    {
      type: "p",
      text: "Quiz: Was kennzeichnete die Wirtschaft im Kaiserreich besonders? → **Industrialisierung und Urbanisierung** – nicht Agrarstillstand, nicht Hansehandel des Mittelalters.",
    },
    {
      type: "p",
      text: "Quiz: Wann wurde die Krankenversicherung eingeführt? → **1883** – nicht 1871 (Reichsgründung), nicht 1914, nicht 1918.",
    },
    {
      type: "callout",
      title: "Für die Schule",
      text: "Vier Merker: **Industriemacht** · **Urbanisierung** · **Sozialversicherungen 1883–1889** · **SPD wächst trotz Bindungspolitik**.",
    },
    {
      type: "p",
      text: "Die soziale Frage war politisch: Wer die Industriearbeiterschaft organisierte, konnte den Reichstag beeinflussen. Bismarck antwortete mit **Zuckerbrot** (Sozialversicherung) und später auch **Peitsche** (Sozialistengesetz – Folge 2).",
    },
    { type: "h2", id: "industrie", text: "Industrialisierung" },
    {
      type: "figure",
      src: "/articles/industrie-sozialstaat/industrie.jpg",
      alt: "Industrialisierung im Kaiserreich: Kohle, Stahl, Fabriken und Eisenbahn",
      width: 1200,
      height: 675,
      caption: "Kohle, Stahl, Chemie und Maschinenbau – Motoren des Kaiserreichs.",
      credit: "Illustration · Deutsche Eroberung",
    },
    {
      type: "p",
      text: "**Kohle**, **Stahl**, **Chemie** und **Maschinenbau** wuchsen. Die **Eisenbahn** vernetzte Märkte; viele Menschen zogen vom Land in die Städte (**Urbanisierung**).",
    },
    {
      type: "p",
      text: "Neue soziale Spannungen entstanden: lange Arbeitszeiten, unsichere Löhne, Wohnungsnot in Industriestädten. Die soziale Frage wurde politisch brisant – und zum Thema von Gewerkschaften und Parteien.",
    },
    {
      type: "p",
      text: "Technik und Kapital verdichteten sich in Großunternehmen. Kartelle und Bankenfinanzierung beschleunigten den Aufstieg; zugleich entstanden Massenmilieus der Industriearbeiterschaft.",
    },
    {
      type: "p",
      text: "Quiz: Was bedeutet Urbanisierung hier? → **Wachstum der Städte durch Zuzug** – nicht Burgenbau, nicht Kirchenbau allein, nicht Kolonialkriege.",
    },
    {
      type: "p",
      text: "Quiz: Wann entstand die Unfallversicherung? → **1884** – ein Jahr nach der Krankenversicherung, vor Alter/Invalidität 1889.",
    },
    {
      type: "callout",
      title: "Nicht verwechseln",
      text: "**Industrialisierung** (Wirtschaftsprozess) ≠ **Sozialgesetzgebung** (staatliche Antwort) ≠ **Sozialistengesetz** (Repression 1878–1890).",
    },
    {
      type: "p",
      text: "Ohne Eisenbahn und Kohle keine Massenproduktion; ohne Massenproduktion keine so starke Arbeiterbewegung. Quizfragen verknüpfen oft Wirtschaft und Sozialpolitik – deshalb beide Stränge lernen.",
    },
    { type: "h2", id: "sozialstaat", text: "Sozialgesetzgebung und Arbeiterbewegung" },
    {
      type: "figure",
      src: "/articles/industrie-sozialstaat/sozialstaat.jpg",
      alt: "Sozialstaat und Arbeiterbewegung: Versicherungen und organisierte Arbeiterschaft",
      width: 1200,
      height: 675,
      caption: "Absicherung von oben – Organisation von unten.",
      credit: "Illustration · Deutsche Eroberung",
    },
    {
      type: "p",
      text: "Unter **Bismarck** entstanden staatliche Sozialversicherungen: **Krankenversicherung 1883**, **Unfallversicherung 1884**, **Invaliditäts- und Altersversicherung 1889**.",
    },
    {
      type: "p",
      text: "Ziel war auch, die Arbeiterschaft an den Staat zu binden und die **Sozialdemokratie** zu schwächen. Die **Arbeiterbewegung** und die **SPD** wuchsen dennoch weiter – Organisation und Wahlstimmen trotz Druck.",
    },
    {
      type: "p",
      text: "Die Versicherungen waren Pflichtsysteme für Teile der Industriearbeiterschaft, beitragsfinanziert und gesetzlich geregelt. Sie gelten als frühe Grundlage des modernen deutschen Sozialstaats – Details in der [Sozialgesetzgebung](/spiel/epoche/epoche-07/artikel/sozialgesetzgebung).",
    },
    {
      type: "p",
      text: "Quiz: Wann kam die Invaliditäts- und Altersversicherung? → **1889** – dritte Säule der 1880er Jahre.",
    },
    {
      type: "p",
      text: "Quiz: Wer prägte die Sozialgesetzgebung der 1880er? → **Otto von Bismarck** – nicht Wilhelm II. allein, nicht „nur die SPD ohne Staat“.",
    },
    {
      type: "p",
      text: "Quiz: Was wuchs trotz Sozialpolitik weiter? → **Arbeiterbewegung und SPD**. Quiz: Wozu diente die Sozialpolitik auch politisch? → **Bindung der Arbeiter und Schwächung der Sozialdemokratie**.",
    },
    {
      type: "callout",
      title: "Zuckerbrot und Peitsche",
      text: "**Sozialversicherung** (Integration) und **Sozialistengesetz** (Repression) gehören zusammen gedacht – zwei Instrumente derselben Innenpolitik.",
    },
    { type: "h2", id: "weiter", text: "Was als Nächstes kommt" },
    {
      type: "p",
      text: "Folge 2: **[Kulturkampf & Sozialistengesetz](/spiel/epoche/epoche-07/artikel/kulturkampf-sozialistengesetz)** – Innenpolitik Bismarcks gegen katholische Kirche und Sozialdemokratie.",
    },
    {
      type: "p",
      text: "Lesetipp: [Sozialgesetzgebung](/spiel/epoche/epoche-07/artikel/sozialgesetzgebung) als Vertiefung der drei Säulen 1883–1889.",
    },
    {
      type: "p",
      text: "Drei Punkte fürs Quiz: **Industrialisierung/Urbanisierung** – **1883 / 1884 / 1889** – **SPD wächst trotzdem**. Dann: Wissen beweisen.",
    },
  ],
  faq: [
    { q: "Wann entstand die Krankenversicherung?", a: "1883." },
    { q: "Wann entstand die Unfallversicherung?", a: "1884." },
    { q: "Wann kam die Invaliditäts- und Altersversicherung?", a: "1889." },
    { q: "Warum führte Bismarck Sozialversicherungen ein?", a: "Zur Absicherung der Arbeiter und zur politischen Integration gegen die Sozialdemokratie." },
  ],
  sources: [
    "Wehler, H.-U.: Deutsche Gesellschaftsgeschichte, Bd. 3, 1995",
    "Nipperdey, T.: Deutsche Geschichte 1866–1918, Bd. 1, 1990",
    "Deutsche Eroberung Lexikon: Saison 07 / Industrie & Sozialstaat",
  ],
  questions: [
    q("Was kennzeichnete die Wirtschaft im Kaiserreich besonders?", ["Nur Agrarstillstand", "Industrialisierung und Urbanisierung", "Nur Hansehandel wie im Mittelalter", "Nur Rückkehr zur Naturalwirtschaft"], 1, "Kohle, Stahl, Fabriken, Städtewachstum."),
    q("Wann wurde die Krankenversicherung eingeführt?", ["1871", "1883", "1914", "1918"], 1, "Teil der Bismarckschen Sozialgesetzgebung."),
    q("Wann entstand die Unfallversicherung?", ["1883", "1884", "1889", "1890"], 1, "Ein Jahr nach der Krankenversicherung."),
    q("Wann kam die Invaliditäts- und Altersversicherung?", ["1878", "1883", "1889", "1914"], 2, "Dritte große Säule der 1880er Jahre."),
    q("Wer prägte die Sozialgesetzgebung der 1880er Jahre?", ["Wilhelm II. allein", "Otto von Bismarck", "Nur die SPD ohne Staat", "Nur Frankreich"], 1, "Als Reichskanzler."),
    q("Was wuchs trotz Sozialpolitik weiter?", ["Nur der Rheinbund", "Arbeiterbewegung und SPD", "Nur der Deutsche Bund", "Nur die Hanse"], 1, "Organisation der Industriearbeiterschaft."),
    q("Was bedeutet Urbanisierung hier?", ["Nur Bau von Burgen", "Wachstum der Städte durch Zuzug", "Nur Kirchenbau", "Nur Kolonialkriege"], 1, "Landflucht in Industriezentren."),
    q("Wozu diente die Sozialpolitik Bismarcks auch politisch?", ["Nur zur Abschaffung des Kaisers", "Zur Bindung der Arbeiter und Schwächung der Sozialdemokratie", "Nur zur Gründung der EU", "Nur zur Abschaffung aller Fabriken"], 1, "Zuckerbrot neben Repression."),
  ],
  body: [
    "Im Kaiserreich beschleunigte sich die Industrialisierung; Städte und Fabrikarbeit wuchsen.",
    "Bismarck führte ab 1883 Sozialversicherungen ein; die Arbeiterbewegung blieb dennoch stark.",
  ],
};
