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
    image: "/articles/industrie-sozialstaat/hero.svg",
    published: "2026-12-04",
    updated: "2026-12-04",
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
      type: "p",
      text: "Nach **1871** wird das Kaiserreich zur **Industriemacht**. Fabriken, Eisenbahnen und Großstädte prägen Alltag und Politik – und die soziale Frage wird zum Staatsthema.",
    },
    {
      type: "p",
      text: "Folge 1 der [Saison Deutsches Kaiserreich](/spiel/epoche/epoche-07).",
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
      type: "p",
      text: "Deutschland holte in der zweiten Hälfte des 19. Jahrhunderts industriell stark auf und wurde zu einer der führenden Wirtschaftsmächte Europas.",
    },
    { type: "h2", id: "industrie", text: "Industrialisierung" },
    {
      type: "p",
      text: "**Kohle**, **Stahl**, **Chemie** und **Maschinenbau** wuchsen. Die **Eisenbahn** vernetzte Märkte; viele Menschen zogen vom Land in die Städte (**Urbanisierung**).",
    },
    {
      type: "p",
      text: "Neue soziale Spannungen entstanden: lange Arbeitszeiten, unsichere Löhne, Wohnungsnot in Industriestädten. Die soziale Frage wurde politisch brisant.",
    },
    { type: "h2", id: "sozialstaat", text: "Sozialgesetzgebung und Arbeiterbewegung" },
    {
      type: "p",
      text: "Unter **Bismarck** entstanden staatliche Sozialversicherungen: **Krankenversicherung 1883**, **Unfallversicherung 1884**, **Invaliditäts- und Altersversicherung 1889**.",
    },
    {
      type: "p",
      text: "Ziel war auch, die Arbeiterschaft an den Staat zu binden und die **Sozialdemokratie** zu schwächen. Die **Arbeiterbewegung** und die **SPD** wuchsen dennoch weiter.",
    },
    { type: "h2", id: "weiter", text: "Was als Nächstes kommt" },
    {
      type: "p",
      text: "Folge 2: **Kulturkampf & Sozialistengesetz** – Innenpolitik Bismarcks gegen katholische Kirche und Sozialdemokratie.",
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
