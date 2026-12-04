import { IMG, q } from "@/data/helpers";
import { SEASON_00 } from "@/data/season00";
import { SEASON_01 } from "@/data/season01";
import { SEASON_02 } from "@/data/season02";
import { SEASON_03 } from "@/data/season03";

export { IMG };

export const ERAS = [
  SEASON_00,
  SEASON_01,
  SEASON_02,
  SEASON_03,
  {
    id: "epoche-04", num: "04", title: "Reformation & Religionskriege", period: "1517 – 1648", image: IMG.books,
    focus: "Luther, Schmalkaldischer Krieg, Dreißigjähriger Krieg, Westfälischer Friede",
    overview: "Martin Luthers Thesen von 1517 lösten eine Bewegung aus, die die Christenheit spaltete. Bauernkrieg, Schmalkaldischer Krieg und der Augsburger Religionsfrieden prägten das 16. Jahrhundert. Der Dreißigjährige Krieg (1618–1648) verwüstete weite Teile des Reiches, bevor der Westfälische Friede eine neue Ordnung schuf.",
    articles: [
      { id: "luther", parent: null, title: "Martin Luther und die 95 Thesen", summary: "Der Anstoß zur Reformation.", body: ["Am 31. Oktober 1517 verschickte der Wittenberger Theologieprofessor Martin Luther seine 95 Thesen gegen den Ablasshandel. Ob er sie tatsächlich an die Schlosskirche schlug, ist umstritten.", "Auf dem Reichstag zu Worms 1521 weigerte sich Luther zu widerrufen und wurde geächtet. Auf der Wartburg übersetzte er das Neue Testament ins Deutsche."], sources: ["Schilling, H.: Martin Luther. Rebell in einer Zeit des Umbruchs, 2012"] },
      { id: "luther-juden", parent: "luther", title: "Luthers Judenschriften – ein kritischer Blick", summary: "Die dunkle Seite des Reformators.", body: ["In späten Schriften wie „Von den Juden und ihren Lügen“ (1543) forderte Luther schwere Gewalt gegen Juden. Diese Texte wurden später von Antisemiten, auch im Nationalsozialismus, instrumentalisiert.", "Die Evangelische Kirche in Deutschland hat sich ausdrücklich von diesen Schriften distanziert."], sources: ["EKD-Erklärung „Martin Luther und die Juden“, 2015"] },
      { id: "augsburg", parent: null, title: "Augsburger Religionsfrieden (1555)", summary: "Cuius regio, eius religio.", body: ["Der Augsburger Religionsfrieden erkannte das lutherische Bekenntnis reichsrechtlich an. Der Landesherr bestimmte die Konfession seiner Untertanen.", "Calvinisten blieben ausgeschlossen – ein Konfliktpotenzial, das zum Dreißigjährigen Krieg beitrug."], sources: ["Schorn-Schütte, L.: Die Reformation, 2016"] },
      { id: "dreissigjaehriger-krieg", parent: null, title: "Der Dreißigjährige Krieg", summary: "Vom Prager Fenstersturz bis Westfalen.", body: ["Der Prager Fenstersturz 1618 löste einen Krieg aus, der sich zu einem europäischen Machtkampf ausweitete. Schweden und Frankreich griffen ein.", "In manchen Regionen starb mehr als die Hälfte der Bevölkerung. Der Westfälische Friede von Münster und Osnabrück 1648 stärkte die Reichsstände und bestätigte die Gleichberechtigung der Konfessionen inklusive der Reformierten."], sources: ["Schmidt, G.: Der Dreißigjährige Krieg, 2018", "Wilson, P.: Der Dreißigjährige Krieg, 2017"] },
    ],
    films: [{ title: "Worms 1521 – Hier stehe ich", status: "geplant" }],
    quests: [{
      id: "q04-1", title: "Quest: Thesen & Kriege", status: "aktiv", questions: [
        q("In welchem Jahr veröffentlichte Luther seine 95 Thesen?", ["1505", "1517", "1521", "1530"], 1, "Am 31. Oktober 1517 – heute Reformationstag."),
        q("Wogegen richteten sich die 95 Thesen vor allem?", ["Zölibat", "Ablasshandel", "Kreuzzüge", "Kaiserwahl"], 1, "Luther kritisierte den Verkauf von Ablassbriefen."),
        q("Wo übersetzte Luther das Neue Testament?", ["Wittenberg", "Erfurt", "Wartburg", "Worms"], 2, "Auf der Wartburg bei Eisenach, 1521/22."),
        q("Welcher Grundsatz wird mit dem Augsburger Religionsfrieden verbunden?", ["Pacta sunt servanda", "Cuius regio, eius religio", "Divide et impera", "Sola scriptura"], 1, "Der Landesherr bestimmte die Konfession."),
        q("Welches Ereignis löste 1618 den Dreißigjährigen Krieg aus?", ["Prager Fenstersturz", "Bauernkrieg", "Reichstag zu Speyer", "Tod Luthers"], 0, "Protestantische Adlige warfen kaiserliche Statthalter aus der Prager Burg."),
        q("In welchen Städten wurde der Westfälische Friede geschlossen?", ["Köln und Bonn", "Münster und Osnabrück", "Augsburg und Ulm", "Prag und Wien"], 1, "Die Verhandlungen fanden 1643–1648 in beiden Städten statt."),
        q("Welcher schwedische König griff 1630 in den Krieg ein?", ["Karl XII.", "Gustav II. Adolf", "Christian IV.", "Erik XIV."], 1, "Gustav II. Adolf fiel 1632 in der Schlacht bei Lützen."),
        q("Gegen wen kämpfte der Schmalkaldische Bund?", ["Kaiser Karl V.", "Die Osmanen", "Frankreich", "Die Hanse"], 0, "Der Kaiser besiegte den protestantischen Bund 1547 bei Mühlberg."),
        q("Welche Konfession wurde erst 1648 reichsrechtlich anerkannt?", ["Lutheraner", "Katholiken", "Reformierte (Calvinisten)", "Täufer"], 2, "Der Westfälische Friede schloss die Reformierten ein."),
        q("Wann fand der Deutsche Bauernkrieg statt?", ["1476", "1524/25", "1555", "1618"], 1, "Er endete 1525 u. a. mit der Niederlage bei Frankenhausen."),
      ],
    }],
  },
  { id: "epoche-05", num: "05", title: "Absolutismus & Aufstieg Preußens", period: "1648 – 1806", image: IMG.castle, focus: "Aufstieg Preußens, Friedrich der Große, Aufklärung", overview: "Nach 1648 bauten Fürsten ihre Macht aus. Brandenburg-Preußen stieg zur Großmacht auf, Friedrich II. führte Kriege um Schlesien und gab sich als aufgeklärter Herrscher. Kant, Lessing und Mendelssohn prägten die Aufklärung.", articles: [], films: [], quests: [{ id: "q05-1", title: "Quest: Sanssouci", status: "demnaechst", questions: [] }] },
  { id: "epoche-06", num: "06", title: "Napoleon & Deutsche Einigung", period: "1806 – 1871", image: IMG.map, focus: "Rheinbund, Deutscher Bund, 1848, Bismarck, Reichsgründung", overview: "Napoleon beendete 1806 das Alte Reich. Nach den Befreiungskriegen entstand der Deutsche Bund, die Revolution 1848/49 scheiterte, doch Bismarcks Einigungskriege führten 1871 zur Gründung des Deutschen Kaiserreichs.", articles: [], films: [], quests: [{ id: "q06-1", title: "Quest: Paulskirche", status: "demnaechst", questions: [] }] },
  { id: "epoche-07", num: "07", title: "Deutsches Kaiserreich", period: "1871 – 1918", image: IMG.castle2, focus: "Industrialisierung, Kolonialismus, Erster Weltkrieg", overview: "Das Kaiserreich erlebte rasante Industrialisierung und Sozialgesetzgebung, betrieb aber auch Kolonialismus – einschließlich des Völkermords an Herero und Nama – und mündete in den Ersten Weltkrieg.", articles: [], films: [], quests: [{ id: "q07-1", title: "Quest: Kaiser und Kanonen", status: "demnaechst", questions: [] }] },
  { id: "epoche-08", num: "08", title: "Weimarer Republik", period: "1918 – 1933", image: IMG.doc, focus: "Revolution, Hyperinflation, Krise der Demokratie", overview: "Die erste deutsche Demokratie kämpfte mit Versailler Vertrag, Putschversuchen, Hyperinflation 1923 und Weltwirtschaftskrise – und erlebte zugleich eine kulturelle Blüte.", articles: [], films: [], quests: [{ id: "q08-1", title: "Quest: Goldene Zwanziger", status: "demnaechst", questions: [] }] },
  { id: "epoche-09", num: "09", title: "NS-Zeit & Zweiter Weltkrieg", period: "1933 – 1945", image: IMG.library, sensitive: true, focus: "Machtübernahme, Holocaust, Zweiter Weltkrieg – faktisch und kritisch", overview: "Diese Epoche wird faktisch, quellenbasiert und kritisch behandelt. Die nationalsozialistische Diktatur verfolgte politische Gegner, entrechtete und ermordete sechs Millionen europäische Jüdinnen und Juden sowie Sinti und Roma und weitere Opfergruppen und entfesselte den verheerendsten Krieg der Geschichte. Ziel ist Erinnerung, Aufklärung und Verantwortung.", articles: [], films: [], quests: [{ id: "q09-1", title: "Quest: Erinnern & Verstehen", status: "demnaechst", questions: [] }] },
  {
    id: "epoche-10", num: "10", title: "Teilung & Wiedervereinigung", period: "1945 – 1990", image: IMG.map,
    focus: "Besatzung, BRD/DDR, Berliner Mauer, Wiedervereinigung",
    overview: "Nach der bedingungslosen Kapitulation 1945 teilten die Alliierten Deutschland in vier Besatzungszonen. 1949 entstanden die Bundesrepublik und die DDR. Der Mauerbau 1961 zementierte die Teilung – bis die Friedliche Revolution 1989 die Mauer zu Fall brachte und am 3. Oktober 1990 die Einheit folgte.",
    articles: [
      { id: "besatzung", parent: null, title: "Besatzungszonen und Gründung zweier Staaten", summary: "Von der Stunde Null zu BRD und DDR.", body: ["Auf der Potsdamer Konferenz 1945 legten die USA, Großbritannien und die Sowjetunion die Grundsätze der Besatzung fest; Frankreich erhielt eine eigene Zone.", "Am 23. Mai 1949 trat das Grundgesetz in Kraft, am 7. Oktober 1949 wurde die DDR gegründet."], sources: ["Bundeszentrale für politische Bildung: Deutschland 1945–1949"] },
      { id: "luftbruecke", parent: "besatzung", title: "Berlin-Blockade und Luftbrücke", summary: "„Rosinenbomber“ versorgen West-Berlin.", body: ["Von Juni 1948 bis Mai 1949 blockierte die Sowjetunion die Zugangswege nach West-Berlin. Die Westalliierten versorgten die Stadt über eine Luftbrücke.", "Über 270.000 Flüge brachten Lebensmittel, Kohle und Medikamente."], sources: ["Alliiertenmuseum Berlin"] },
      { id: "mauer", parent: null, title: "Der Bau der Berliner Mauer", summary: "13. August 1961.", body: ["Um die Massenflucht zu stoppen, ließ die SED-Führung in der Nacht zum 13. August 1961 die Sektorengrenze abriegeln.", "Mindestens 140 Menschen kamen an der Berliner Mauer ums Leben."], sources: ["Stiftung Berliner Mauer", "Hertle, H.-H.: Die Berliner Mauer, 2011"] },
      { id: "friedliche-revolution", parent: null, title: "Friedliche Revolution und Einheit", summary: "Montagsdemonstrationen, Mauerfall, 3. Oktober.", body: ["Im Herbst 1989 gingen Hunderttausende auf die Straße, besonders bei den Leipziger Montagsdemonstrationen am 9. Oktober.", "Am 9. November 1989 fiel die Mauer. Nach dem Zwei-plus-Vier-Vertrag trat die DDR am 3. Oktober 1990 der Bundesrepublik bei."], sources: ["Kowalczuk, I.-S.: Endspiel, 2015"] },
    ],
    films: [{ title: "Die Nacht, in der die Mauer fiel", status: "in Produktion" }],
    quests: [{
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
    }],
  },
  { id: "epoche-11", num: "11", title: "Bundesrepublik heute", period: "1990 – heute", image: IMG.castle, focus: "EU, Euro, moderne Politik und Gesellschaft", overview: "Das vereinte Deutschland wuchs zusammen, verlegte Parlament und Regierung nach Berlin, führte den Euro ein und spielt eine zentrale Rolle in der Europäischen Union – mit Herausforderungen von Migration bis Klimawandel.", articles: [], films: [], quests: [{ id: "q11-1", title: "Quest: Berliner Republik", status: "demnaechst", questions: [] }] },
];

export const SIDE_TRACKS = [
  { id: "preussen", title: "Preußen im Längsschnitt", desc: "Vom Herzogtum zur Großmacht – und seine Auflösung 1947." },
  { id: "habsburg", title: "Österreich & Habsburg", desc: "Die Perspektive aus Wien auf Reich und Bund." },
  { id: "religion", title: "Religion", desc: "Katholiken, Protestanten und jüdisches Leben in Deutschland." },
  { id: "wirtschaft", title: "Wirtschaft & Industrialisierung", desc: "Von der Hanse bis zum Wirtschaftswunder." },
  { id: "kultur", title: "Kultur", desc: "Literatur, Musik und Philosophie von Walther bis Brecht." },
  { id: "regional", title: "Regionalgeschichte", desc: "Bayern, Sachsen, Rheinland und mehr." },
];

export const LEADERBOARD = [
  { name: "Kaiserin_Theophanu", region: "Sachsen", points: 4820, conquered: 3, streak: 41 },
  { name: "HanseKapitän", region: "Hamburg", points: 4310, conquered: 3, streak: 22 },
  { name: "Lessing_Fan", region: "Niedersachsen", points: 3975, conquered: 2, streak: 18 },
  { name: "Barbarossa1152", region: "Bayern", points: 3540, conquered: 2, streak: 30 },
  { name: "Leipzig89", region: "Sachsen", points: 3210, conquered: 2, streak: 12 },
  { name: "Wartburg_Wanderer", region: "Thüringen", points: 2890, conquered: 2, streak: 9 },
  { name: "Rheinländerin", region: "NRW", points: 2455, conquered: 1, streak: 7 },
  { name: "Limes_Läufer", region: "Hessen", points: 1980, conquered: 1, streak: 5 },
  { name: "Kurfürst_K", region: "Rheinland-Pfalz", points: 1520, conquered: 1, streak: 3 },
];

export const BADGES = [
  { id: "first", title: "Erster Schritt", desc: "Erstes Quiz abgeschlossen", test: (s) => s.quizzesPlayed >= 1 },
  { id: "conqueror", title: "Eroberer", desc: "Erste Epoche erobert", test: (s) => s.conquered >= 1 },
  { id: "triple", title: "Dreifacher Feldherr", desc: "Drei Epochen erobert", test: (s) => s.conquered >= 3 },
  { id: "perfect", title: "Makellos", desc: "Ein Quiz fehlerfrei", test: (s) => s.perfect },
  { id: "streak3", title: "Feuer & Flamme", desc: "3 Tage Serie", test: (s) => s.streak >= 3 },
  { id: "scholar", title: "Gelehrter", desc: "5 Artikel gelesen", test: (s) => s.articlesRead >= 5 },
  { id: "daily", title: "Tagesbeste", desc: "Tagesquiz gespielt", test: (s) => s.dailyPlayed },
  { id: "points1000", title: "Tausendsassa", desc: "1.000 Punkte gesammelt", test: (s) => s.points >= 1000 },
];

export const QUIZ_TYPES = {
  taeglich: { label: "Tagesquiz", count: 5, seconds: 60, points: 20 },
  woechentlich: { label: "Wochenpokal", count: 8, seconds: 60, points: 30 },
  monatlich: { label: "Monatsprobe", count: 12, seconds: 60, points: 40 },
};
