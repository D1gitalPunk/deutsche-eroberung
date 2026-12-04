import { IMG, q, articleQuestsFrom } from "@/data/helpers";
import { withCheckpoints } from "@/data/articles/season10-checkpoints";
import { ARTICLE_BESATZUNG } from "@/data/articles/besatzung";
import { ARTICLE_LUFTBRUECKE } from "@/data/articles/luftbruecke";
import { ARTICLE_MAUER } from "@/data/articles/mauer";
import { ARTICLE_FRIEDLICHE_REVOLUTION } from "@/data/articles/friedliche-revolution";

const SEO_ARTICLES = [
  ARTICLE_BESATZUNG,
  ARTICLE_LUFTBRUECKE,
  ARTICLE_MAUER,
  ARTICLE_FRIEDLICHE_REVOLUTION,
].map(withCheckpoints);

export const SEASON_10 = {
  id: "epoche-10", num: "10", title: "Teilung & Wiedervereinigung", period: "1945 – 1990", image: IMG.map,
  focus: "Besatzung, BRD/DDR, Berliner Mauer, Wiedervereinigung",
  overview: "Nach der bedingungslosen Kapitulation 1945 teilten die Alliierten Deutschland in vier Besatzungszonen. 1949 entstanden die Bundesrepublik und die DDR. Der Mauerbau 1961 zementierte die Teilung – bis die Friedliche Revolution 1989 die Mauer zu Fall brachte und am 3. Oktober 1990 die Einheit folgte.",
  articles: [
    ...SEO_ARTICLES,
  ],
  films: [{ title: "Die Nacht, in der die Mauer fiel", status: "in Produktion" }],
  quests: [
    ...articleQuestsFrom(SEO_ARTICLES),
    {
      id: "q10-1", title: "Quest: Mauer & Einheit", status: "aktiv", questions: [
        q("Wann trat das Grundgesetz in Kraft?", ["8. Mai 1945", "23. Mai 1949", "7. Oktober 1949", "17. Juni 1953"], 1, "Das Grundgesetz wurde am 23. Mai 1949 verkündet."),
        q("Wie lange dauerte die Berlin-Blockade ungefähr?", ["3 Wochen", "11 Monate", "2 Jahre", "5 Jahre"], 1, "Von Juni 1948 bis Mai 1949."),
        q("Wer war der erste Bundeskanzler der Bundesrepublik?", ["Ludwig Erhard", "Willy Brandt", "Konrad Adenauer", "Kurt Schumacher"], 2, "Konrad Adenauer regierte von 1949 bis 1963."),
        q("Was geschah am 17. Juni 1953 in der DDR?", ["Mauerbau", "Volksaufstand", "Gründung der Stasi", "Beitritt zum Warschauer Pakt"], 1, "Der Aufstand wurde von sowjetischen Truppen niedergeschlagen."),
        q("In welcher Nacht begann der Bau der Berliner Mauer?", ["Zum 13. August 1961", "Zum 1. Mai 1960", "Zum 9. November 1961", "Zum 3. Oktober 1962"], 0, "Die SED riegelte in der Nacht zum 13. August 1961 die Grenze ab."),
        q("Welcher Kanzler stand für die „Neue Ostpolitik“?", ["Helmut Schmidt", "Willy Brandt", "Helmut Kohl", "Kurt Georg Kiesinger"], 1, "Brandt erhielt 1971 den Friedensnobelpreis."),
        q("In welcher Stadt fanden die bekannten Montagsdemonstrationen statt?", ["Dresden", "Leipzig", "Rostock", "Erfurt"], 1, "Der 9. Oktober 1989 in Leipzig gilt als Wendepunkt."),
        q("Wann fiel die Berliner Mauer?", ["9. November 1989", "3. Oktober 1990", "18. März 1990", "1. Juli 1990"], 0, "Nach einer missverständlichen Pressekonferenz öffneten sich die Grenzübergänge."),
        q("Welcher Vertrag regelte die außenpolitischen Aspekte der Einheit?", ["Elysée-Vertrag", "Zwei-plus-Vier-Vertrag", "Grundlagenvertrag", "Maastricht-Vertrag"], 1, "Unterzeichnet am 12. September 1990 in Moskau."),
        q("Wie hieß die Staatspartei der DDR?", ["KPD", "SED", "PDS", "LDPD"], 1, "Die Sozialistische Einheitspartei Deutschlands."),
        q("Wann ist der Tag der Deutschen Einheit?", ["9. November", "17. Juni", "3. Oktober", "23. Mai"], 2, "Am 3. Oktober 1990 trat die DDR der Bundesrepublik bei."),
      ],
    },
  ],
};
