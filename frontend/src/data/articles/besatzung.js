import { q } from "@/data/helpers";

/** SEO long-form article: Besatzungszonen und Gründung zweier Staaten (Saison 10) */
export const ARTICLE_BESATZUNG = {
  id: "besatzung",
  parent: null,
  title: "Besatzungszonen und Gründung zweier Staaten",
  headline: "1945–1949: Potsdam, Grundgesetz, DDR und Adenauer",
  summary:
    "Auf der Potsdamer Konferenz 1945 legten die USA, Großbritannien und die Sowjetunion die Grundsätze der Besatzung fest; Frankreich erhielt eine eigene Zone. Am 23. Mai 1949 trat das Grundgesetz in Kraft, am 7. Oktober 1949 wurde die DDR gegründet. Erster Bundeskanzler wurde Konrad Adenauer; Staatspartei der DDR war die SED.",
  seo: {
    title: "Besatzungszonen, BRD & DDR 1949 | Deutsche Eroberung",
    description:
      "Potsdamer Konferenz 1945, Grundgesetz 23. Mai 1949, DDR-Gründung 7. Oktober 1949, Adenauer und SED – Teilung Deutschlands faktisch erklärt.",
    image: "/articles/besatzung/hero.svg",
    published: "2026-12-04",
    updated: "2026-12-04",
  },
  answer: {
    heading: "Wann entstanden Bundesrepublik und DDR?",
    text:
      "Nach der Kapitulation 1945 teilten die Alliierten Deutschland in Besatzungszonen (Potsdamer Konferenz; Frankreich erhielt eine eigene Zone). Am 23. Mai 1949 trat das Grundgesetz in Kraft; am 7. Oktober 1949 wurde die DDR gegründet. Erster Bundeskanzler war Konrad Adenauer; die Staatspartei der DDR hieß SED.",
  },
  takeaways: [
    "1945 legte die Potsdamer Konferenz Besatzungsgrundsätze fest; Frankreich erhielt eine eigene Zone.",
    "Am 23. Mai 1949 trat das Grundgesetz in Kraft.",
    "Am 7. Oktober 1949 wurde die DDR gegründet.",
    "Erster Bundeskanzler war Konrad Adenauer (1949–1963).",
    "Staatspartei der DDR war die SED; am 17. Juni 1953 gab es einen Volksaufstand.",
  ],
  glossary: [
    { term: "Potsdamer Konferenz", text: "1945: USA, Großbritannien und Sowjetunion legen Besatzungsgrundsätze fest; Frankreich erhält eine Zone." },
    { term: "Grundgesetz", text: "Verfassung der Bundesrepublik; verkündet / in Kraft am 23. Mai 1949." },
    { term: "SED", text: "Sozialistische Einheitspartei Deutschlands – Staatspartei der DDR." },
    { term: "17. Juni 1953", text: "Volksaufstand in der DDR; von sowjetischen Truppen niedergeschlagen." },
  ],
  promo: {
    products: ["chronistin-tee", "reichskarte-hoodie", "banner-poster", "kaiser-tasse"],
  },
  blocks: [
    {
      type: "p",
      text: "Die [Saison Teilung & Wiedervereinigung](/spiel/epoche/epoche-10) beginnt nach der bedingungslosen Kapitulation **1945**. Aus einer Niederlage wird eine **Vier-Zonen-Ordnung** – und bald zwei Staaten.",
    },
    {
      type: "p",
      text: "Dieser Artikel klärt Gründung und frühe Ordnungen. Die Versorgung West-Berlins folgt unter [Berlin-Blockade und Luftbrücke](/spiel/epoche/epoche-10/artikel/luftbruecke).",
    },
    { type: "h2", id: "steckbrief", text: "Steckbrief: Stunde Null bis 1949" },
    {
      type: "table",
      caption: "Daten für Schule und Quiz",
      headers: ["Feld", "Angabe"],
      rows: [
        ["Potsdam", "1945: Besatzungsgrundsätze der Alliierten"],
        ["Zonen", "USA, GB, UdSSR; Frankreich erhält eigene Zone"],
        ["Grundgesetz", "23. Mai 1949"],
        ["DDR", "Gründung 7. Oktober 1949"],
        ["Bundeskanzler", "Konrad Adenauer, 1949–1963"],
        ["Staatspartei DDR", "SED"],
        ["17. Juni 1953", "Volksaufstand, sowjetisch niedergeschlagen"],
      ],
    },
    {
      type: "p",
      text: "Quiz-Trennung: **23. Mai 1949** = Grundgesetz; **7. Oktober 1949** = DDR – nicht verwechseln.",
    },
    { type: "h2", id: "potsdam", text: "Potsdam und die Besatzungszonen" },
    {
      type: "p",
      text: "Auf der **Potsdamer Konferenz 1945** legten die **USA, Großbritannien und die Sowjetunion** die Grundsätze der Besatzung fest; **Frankreich** erhielt eine **eigene Zone**.",
    },
    {
      type: "p",
      text: "Deutschland lag damit unter alliierter Kontrolle – mit wachsenden Spannungen zwischen Westmächten und Sowjetunion.",
    },
    { type: "h2", id: "gruendung", text: "Grundgesetz und DDR-Gründung 1949" },
    {
      type: "p",
      text: "Am **23. Mai 1949** trat das **Grundgesetz** in Kraft. Am **7. Oktober 1949** wurde die **DDR** gegründet. Aus Zonen wurden zwei deutsche Staaten im Kalten Krieg.",
    },
    {
      type: "p",
      text: "Erster Bundeskanzler der Bundesrepublik war **Konrad Adenauer** (1949–1963). Die Staatspartei der DDR hieß **SED** – Sozialistische Einheitspartei Deutschlands.",
    },
    { type: "h2", id: "aufstand-1953", text: "17. Juni 1953: Volksaufstand" },
    {
      type: "p",
      text: "Am **17. Juni 1953** kam es in der DDR zum **Volksaufstand**. Er wurde von **sowjetischen Truppen** niedergeschlagen.",
    },
    {
      type: "callout",
      title: "Einordnung",
      text: "Der Aufstand zeigt frühen Widerspruch gegen die SED-Herrschaft – Jahre vor dem Mauerbau. Darstellung bleibt faktisch: Datum, Charakter als Volksaufstand, Niederschlagung.",
    },
    { type: "h2", id: "weiter", text: "Was als Nächstes kommt" },
    {
      type: "p",
      text: "Als Nächstes: die [Berlin-Blockade und Luftbrücke](/spiel/epoche/epoche-10/artikel/luftbruecke) 1948/49 – noch vor der Staatsgründung, aber eng mit der Teilungslogik verbunden. Danach [Mauer](/spiel/epoche/epoche-10/artikel/mauer) und [Friedliche Revolution](/spiel/epoche/epoche-10/artikel/friedliche-revolution).",
    },
  ],
  faq: [
    { q: "Wann trat das Grundgesetz in Kraft?", a: "Am 23. Mai 1949." },
    { q: "Wann wurde die DDR gegründet?", a: "Am 7. Oktober 1949." },
    { q: "Wer war der erste Bundeskanzler?", a: "Konrad Adenauer (1949–1963)." },
    { q: "Wie hieß die Staatspartei der DDR?", a: "SED – Sozialistische Einheitspartei Deutschlands." },
    { q: "Was geschah am 17. Juni 1953?", a: "Ein Volksaufstand in der DDR; niedergeschlagen von sowjetischen Truppen." },
  ],
  sources: [
    "Bundeszentrale für politische Bildung: Deutschland 1945–1949",
    "Deutsche Eroberung Lexikon: Saison 10 / Besatzung",
  ],
  questions: [
    q("Wann trat das Grundgesetz in Kraft?", ["8. Mai 1945", "23. Mai 1949", "7. Oktober 1949", "17. Juni 1953"], 1, "Das Grundgesetz wurde am 23. Mai 1949 verkündet."),
    q("Wer war der erste Bundeskanzler der Bundesrepublik?", ["Ludwig Erhard", "Willy Brandt", "Konrad Adenauer", "Kurt Schumacher"], 2, "Konrad Adenauer regierte von 1949 bis 1963."),
    q("Was geschah am 17. Juni 1953 in der DDR?", ["Mauerbau", "Volksaufstand", "Gründung der Stasi", "Beitritt zum Warschauer Pakt"], 1, "Der Aufstand wurde von sowjetischen Truppen niedergeschlagen."),
    q("Wie hieß die Staatspartei der DDR?", ["KPD", "SED", "PDS", "LDPD"], 1, "Die Sozialistische Einheitspartei Deutschlands."),
  ],
  body: [
    "Auf der Potsdamer Konferenz 1945 legten die USA, Großbritannien und die Sowjetunion die Grundsätze der Besatzung fest; Frankreich erhielt eine eigene Zone.",
    "Am 23. Mai 1949 trat das Grundgesetz in Kraft, am 7. Oktober 1949 wurde die DDR gegründet.",
  ],
};
