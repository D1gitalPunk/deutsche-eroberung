import { q } from "@/data/helpers";

const step = (id, title, sections, questions) => ({ id, title, sections, questions });

/** Four lesson steps per Saison-10 long article. Questions reuse the quest pool. */
export const SEASON_10_CHECKPOINTS = {
  besatzung: [
    step("steckbrief", "Steckbrief und Potsdam", ["steckbrief", "potsdam"], [
      q("Wann trat das Grundgesetz in Kraft?", ["8. Mai 1945", "23. Mai 1949", "7. Oktober 1949", "17. Juni 1953"], 1, "Das Grundgesetz wurde am 23. Mai 1949 verkündet."),
    ]),
    step("gruendung", "Zwei Staaten 1949", ["gruendung"], [
      q("Wer war der erste Bundeskanzler der Bundesrepublik?", ["Ludwig Erhard", "Willy Brandt", "Konrad Adenauer", "Kurt Schumacher"], 2, "Konrad Adenauer regierte von 1949 bis 1963."),
      q("Wie hieß die Staatspartei der DDR?", ["KPD", "SED", "PDS", "LDPD"], 1, "Die Sozialistische Einheitspartei Deutschlands."),
    ]),
    step("aufstand", "17. Juni 1953", ["aufstand-1953"], [
      q("Was geschah am 17. Juni 1953 in der DDR?", ["Mauerbau", "Volksaufstand", "Gründung der Stasi", "Beitritt zum Warschauer Pakt"], 1, "Der Aufstand wurde von sowjetischen Truppen niedergeschlagen."),
    ]),
    step("weiter", "Ausblick", ["weiter"], [
      q("Wie lange dauerte die Berlin-Blockade ungefähr?", ["3 Wochen", "11 Monate", "2 Jahre", "5 Jahre"], 1, "Von Juni 1948 bis Mai 1949."),
    ]),
  ],
  luftbruecke: [
    step("steckbrief", "Steckbrief", ["steckbrief"], [
      q("Wie lange dauerte die Berlin-Blockade ungefähr?", ["3 Wochen", "11 Monate", "2 Jahre", "5 Jahre"], 1, "Von Juni 1948 bis Mai 1949."),
    ]),
    step("blockade", "Die Blockade", ["blockade"], [
      q("Wann trat das Grundgesetz in Kraft?", ["8. Mai 1945", "23. Mai 1949", "7. Oktober 1949", "17. Juni 1953"], 1, "Das Grundgesetz wurde am 23. Mai 1949 verkündet."),
    ]),
    step("versorgung", "Luftbrücke", ["versorgung"], [
      q("Wer war der erste Bundeskanzler der Bundesrepublik?", ["Ludwig Erhard", "Willy Brandt", "Konrad Adenauer", "Kurt Schumacher"], 2, "Konrad Adenauer regierte von 1949 bis 1963."),
    ]),
    step("weiter", "Ausblick", ["weiter"], [
      q("Wie hieß die Staatspartei der DDR?", ["KPD", "SED", "PDS", "LDPD"], 1, "Die Sozialistische Einheitspartei Deutschlands."),
    ]),
  ],
  mauer: [
    step("steckbrief", "Steckbrief und Abriegelung", ["steckbrief", "abriegelung"], [
      q("In welcher Nacht begann der Bau der Berliner Mauer?", ["Zum 13. August 1961", "Zum 1. Mai 1960", "Zum 9. November 1961", "Zum 3. Oktober 1962"], 0, "Die SED riegelte in der Nacht zum 13. August 1961 die Grenze ab."),
    ]),
    step("opfer", "Opfer", ["opfer"], [
      q("Wie hieß die Staatspartei der DDR?", ["KPD", "SED", "PDS", "LDPD"], 1, "Die Sozialistische Einheitspartei Deutschlands."),
    ]),
    step("ostpolitik", "Neue Ostpolitik", ["ostpolitik"], [
      q("Welcher Kanzler stand für die „Neue Ostpolitik“?", ["Helmut Schmidt", "Willy Brandt", "Helmut Kohl", "Kurt Georg Kiesinger"], 1, "Brandt erhielt 1971 den Friedensnobelpreis."),
    ]),
    step("weiter", "Ausblick", ["weiter"], [
      q("Was geschah am 17. Juni 1953 in der DDR?", ["Mauerbau", "Volksaufstand", "Gründung der Stasi", "Beitritt zum Warschauer Pakt"], 1, "Der Aufstand wurde von sowjetischen Truppen niedergeschlagen."),
    ]),
  ],
  "friedliche-revolution": [
    step("steckbrief", "Steckbrief und Leipzig", ["steckbrief", "leipzig"], [
      q("In welcher Stadt fanden die bekannten Montagsdemonstrationen statt?", ["Dresden", "Leipzig", "Rostock", "Erfurt"], 1, "Der 9. Oktober 1989 in Leipzig gilt als Wendepunkt."),
    ]),
    step("mauerfall", "Mauerfall", ["mauerfall"], [
      q("Wann fiel die Berliner Mauer?", ["9. November 1989", "3. Oktober 1990", "18. März 1990", "1. Juli 1990"], 0, "Nach einer missverständlichen Pressekonferenz öffneten sich die Grenzübergänge."),
    ]),
    step("einheit", "Zwei-plus-Vier und Einheit", ["einheit"], [
      q("Welcher Vertrag regelte die außenpolitischen Aspekte der Einheit?", ["Elysée-Vertrag", "Zwei-plus-Vier-Vertrag", "Grundlagenvertrag", "Maastricht-Vertrag"], 1, "Unterzeichnet am 12. September 1990 in Moskau."),
      q("Wann ist der Tag der Deutschen Einheit?", ["9. November", "17. Juni", "3. Oktober", "23. Mai"], 2, "Am 3. Oktober 1990 trat die DDR der Bundesrepublik bei."),
    ]),
    step("weiter", "Bilanz", ["weiter"], [
      q("Welcher Kanzler stand für die „Neue Ostpolitik“?", ["Helmut Schmidt", "Willy Brandt", "Helmut Kohl", "Kurt Georg Kiesinger"], 1, "Brandt erhielt 1971 den Friedensnobelpreis."),
    ]),
  ],
};

export function withCheckpoints(article) {
  const checkpoints = article.checkpoints?.length ? article.checkpoints : SEASON_10_CHECKPOINTS[article.id];
  if (!checkpoints?.length) return article;
  return {
    ...article,
    checkpoints,
    questions: checkpoints.flatMap((item) => item.questions),
  };
}
