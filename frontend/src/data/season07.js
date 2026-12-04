import { IMG, q, articleQuestsFrom } from "@/data/helpers";
import { withCheckpoints } from "@/data/articles/season07-checkpoints";
import { ARTICLE_INDUSTRIE_SOZIALSTAAT } from "@/data/articles/industrie-sozialstaat";
import { ARTICLE_SOZIALGESETZGEBUNG } from "@/data/articles/sozialgesetzgebung";
import { ARTICLE_KULTURKAMPF_SOZIALISTENGESETZ } from "@/data/articles/kulturkampf-sozialistengesetz";
import { ARTICLE_WILHELMINISCHES_ZEITALTER } from "@/data/articles/wilhelminisches-zeitalter";
import { ARTICLE_FLOTTENPOLITIK } from "@/data/articles/flottenpolitik";
import { ARTICLE_KOLONIALISMUS } from "@/data/articles/kolonialismus";
import { ARTICLE_HERERO_NAMA } from "@/data/articles/herero-nama";
import { ARTICLE_WEG_WELTKRIEG } from "@/data/articles/weg-weltkrieg";
import { ARTICLE_ERSTER_WELTKRIEG } from "@/data/articles/erster-weltkrieg";

const SEO_ARTICLES = [
  ARTICLE_INDUSTRIE_SOZIALSTAAT,
  ARTICLE_SOZIALGESETZGEBUNG,
  ARTICLE_KULTURKAMPF_SOZIALISTENGESETZ,
  ARTICLE_WILHELMINISCHES_ZEITALTER,
  ARTICLE_FLOTTENPOLITIK,
  ARTICLE_KOLONIALISMUS,
  ARTICLE_HERERO_NAMA,
  ARTICLE_WEG_WELTKRIEG,
  ARTICLE_ERSTER_WELTKRIEG,
].map(withCheckpoints);

const ep = (id, num, title, period, summary) => ({ id, num, title, period, summary });

export const SEASON_07 = {
  id: "epoche-07", num: "07", title: "Deutsches Kaiserreich", period: "1871 – 1918", image: IMG.castle2,
  focus: "Industrialisierung, Kolonialismus, Erster Weltkrieg",
  overview: "Das Kaiserreich erlebte rasante Industrialisierung und Sozialgesetzgebung, betrieb aber auch Kolonialismus – einschließlich des Völkermords an Herero und Nama – und mündete in den Ersten Weltkrieg.",
  episodes: [
    ep("e07-1", 1, "Industrie & Sozialstaat", "1871 – 1890", "Industrialisierung, Sozialgesetzgebung unter Bismarck, Arbeiterbewegung."),
    ep("e07-2", 2, "Kulturkampf & Sozialistengesetz", "1871 – 1890", "Innenpolitik Bismarcks gegen Kirche und Sozialdemokratie."),
    ep("e07-3", 3, "Wilhelminisches Zeitalter", "1888 – 1914", "Wilhelm II., Flottenpolitik, Weltpolitik."),
    ep("e07-4", 4, "Kolonialismus", "1884 – 1918", "Deutsche Kolonien; Völkermord an Herero und Nama."),
    ep("e07-5", 5, "Weg in den Weltkrieg", "1914", "Julikrise 1914, Bündnisse."),
    ep("e07-6", 6, "Erster Weltkrieg", "1914 – 1918", "Westfront/Ostfront, Niederlage 1918, Novemberrevolution."),
  ],
  articles: [
    ...SEO_ARTICLES,
  ],
  films: [{ title: "Industrie & Sozialstaat", status: "geplant" }, { title: "Sarajevo 1914", status: "geplant" }],
  quests: [
    ...articleQuestsFrom(SEO_ARTICLES),
    { id: "q07-1", episode: "e07-1", title: "Quest: Industrie & Sozialstaat", status: "aktiv", questions: [
      q("Was kennzeichnete die Wirtschaft im Kaiserreich besonders?", ["Nur Agrarstillstand", "Industrialisierung und Urbanisierung", "Nur Hansehandel wie im Mittelalter", "Nur Rückkehr zur Naturalwirtschaft"], 1, "Kohle, Stahl, Fabriken, Städtewachstum."),
      q("Wann wurde die Krankenversicherung eingeführt?", ["1871", "1883", "1914", "1918"], 1, "Teil der Bismarckschen Sozialgesetzgebung."),
      q("Wann entstand die Unfallversicherung?", ["1883", "1884", "1889", "1890"], 1, "Ein Jahr nach der Krankenversicherung."),
      q("Wann kam die Invaliditäts- und Altersversicherung?", ["1878", "1883", "1889", "1914"], 2, "Dritte große Säule der 1880er Jahre."),
      q("Wer prägte die Sozialgesetzgebung der 1880er Jahre?", ["Wilhelm II. allein", "Otto von Bismarck", "Nur die SPD ohne Staat", "Nur Frankreich"], 1, "Als Reichskanzler."),
      q("Was wuchs trotz Sozialpolitik weiter?", ["Nur der Rheinbund", "Arbeiterbewegung und SPD", "Nur der Deutsche Bund", "Nur die Hanse"], 1, "Organisation der Industriearbeiterschaft."),
      q("Was bedeutet Urbanisierung hier?", ["Nur Bau von Burgen", "Wachstum der Städte durch Zuzug", "Nur Kirchenbau", "Nur Kolonialkriege"], 1, "Landflucht in Industriezentren."),
      q("Wozu diente die Sozialpolitik Bismarcks auch politisch?", ["Nur zur Abschaffung des Kaisers", "Zur Bindung der Arbeiter und Schwächung der Sozialdemokratie", "Nur zur Gründung der EU", "Nur zur Abschaffung aller Fabriken"], 1, "Zuckerbrot neben Repression."),
    ] },
    { id: "q07-2", episode: "e07-2", title: "Quest: Kulturkampf & Sozialistengesetz", status: "aktiv", questions: [
      q("In welchen Jahren lag der Kulturkampf vor allem?", ["1848/49", "1870er Jahre", "1914–1918", "1933–1945"], 1, "Konflikt mit der katholischen Kirche."),
      q("Gegen wen richtete sich der Kulturkampf politisch auch?", ["Nur gegen die Hanse", "Gegen den politischen Katholizismus / das Zentrum", "Nur gegen Frankreichs Bauern", "Nur gegen die SPD allein"], 1, "Zentrumspartei."),
      q("Wann wurde das Sozialistengesetz erlassen?", ["1871", "1878", "1890", "1914"], 1, "Nach Attentaten auf Wilhelm I."),
      q("Bis wann galt das Sozialistengesetz?", ["1878", "1883", "1890", "1918"], 2, "Danach nicht verlängert."),
      q("Was verbot das Sozialistengesetz u. a.?", ["Nur den Reichstag", "Sozialdemokratische Vereine, Versammlungen und Presse", "Nur die Eisenbahn", "Nur alle Kirchen"], 1, "Repression gegen die Arbeiterbewegung."),
      q("Was blieb trotz Verbote formal möglich?", ["Nur Königswahl", "Reichstagsmandate der Sozialdemokratie", "Nur Kolonialämter", "Nur Papstwahl in Berlin"], 1, "Partei unter Druck, aber nicht ausgelöscht."),
      q("Wer war treibende Kraft hinter beiden Konflikten?", ["Nur Marx allein", "Otto von Bismarck", "Nur Wilson", "Nur Clemenceau"], 1, "Reichskanzler bis 1890."),
      q("Was geschah mit der SPD nach 1890?", ["Sie verschwand für immer", "Sie wuchs weiter", "Sie gründete nur den Rheinbund", "Sie wurde zur Zentrumspartei"], 1, "Gesetz endete; Bewegung erstarkte."),
    ] },
    { id: "q07-3", episode: "e07-3", title: "Quest: Wilhelminisches Zeitalter", status: "aktiv", questions: [
      q("Ab wann war Wilhelm II. Deutscher Kaiser?", ["1871", "1888", "1890", "1914"], 1, "Nach Friedrich III."),
      q("Wann entließ Wilhelm II. Bismarck?", ["1871", "1878", "1890", "1918"], 2, "Ende der Bismarck-Ära."),
      q("Was bezeichnet „Weltpolitik“ im Kaiserreich?", ["Nur Agrarreform", "Globale Macht- und Mitgestaltungsansprüche", "Nur den Wiener Kongress", "Nur die Hanse"], 1, "Kolonien, Flotte, internationale Krisen."),
      q("Welche Waffe steigerte den Gegensatz zu Großbritannien?", ["Nur die Landwehr 1813", "Die Schlachtflotte / Flottenrüstung", "Nur die Paulskirche", "Nur die Zensur 1819"], 1, "Tirpitzsche Flottenpolitik."),
      q("Was endete 1890 personell an der Reichsspitze der Regierung?", ["Das Kaiserreich selbst", "Bismarcks Kanzlerschaft", "Nur der Reichstag", "Nur alle Kolonien"], 1, "Entlassung durch Wilhelm II."),
      q("Welchen Regierungsstil verband man mit Wilhelm II.?", ["Nur absolute Demokratie", "Persönliche Herrschaftsansprüche und Inszenierung", "Nur Klosterleben", "Nur Schweiz-Modell"], 1, "Wilhelminischer Stil."),
      q("Wann endete die Herrschaft Wilhelms II.?", ["1890", "1914", "November 1918", "1933"], 2, "Thronverzicht / Revolution."),
      q("Was folgte auf Bismarcks Entlassung oft genannt?", ["Der Rheinbund", "Der „Neue Kurs“", "Nur die Goldene Bulle", "Nur Karlsbad 1819"], 1, "Politik nach 1890."),
    ] },
    { id: "q07-4", episode: "e07-4", title: "Quest: Kolonialismus", status: "aktiv", questions: [
      q("Ab wann erwarb das Reich intensiv Kolonien?", ["1815", "1880er Jahre", "1848", "1990"], 1, "Hochphase europäischer Aufteilung Afrikas."),
      q("Welche Region gehörte u. a. zu den deutschen Kolonien?", ["Nur Kanada", "Deutsch-Südwestafrika", "Nur die Schweiz", "Nur Bayern allein als Kolonie"], 1, "Heutiges Namibia."),
      q("Welche Motive trieben den Kolonialismus?", ["Nur Klosterreform", "Wirtschaft, Prestige und Weltpolitik", "Nur Abschaffung der Industrie", "Nur Rückkehr zum Rheinbund"], 1, "Rohstoffe, Märkte, Macht."),
      q("Wann begann der Herero-Aufstand?", ["1871", "1904", "1914", "1918"], 1, "Gegen die Kolonialherrschaft."),
      q("Wer erließ 1904 einen Vernichtungsbefehl?", ["Bismarck", "Lothar von Trotha", "Tirpitz allein", "Metternich"], 1, "Deutscher General in Südwestafrika."),
      q("Wie bewerten Historiker die Tat an Herero und Nama?", ["Nur als Handelsstreit", "Als Völkermord", "Nur als Schulreform", "Nur als zufällige Naturkatastrophe"], 1, "Systematische Vernichtungspolitik."),
      q("Welches heutige Land entspricht Deutsch-Südwestafrika?", ["Schweiz", "Namibia", "Kanada", "Japan"], 1, "Ort des Völkermords."),
      q("Was kennzeichnete die Kolonialherrschaft?", ["Nur gleichberechtigte Partnerschaft", "Zwang, Ungleichheit und Gewalt", "Nur freiwillige EU-Beitritte", "Nur reine Demokratie"], 1, "Unterdrückung und Ausbeutung."),
    ] },
    { id: "q07-5", episode: "e07-5", title: "Quest: Weg in den Weltkrieg", status: "aktiv", questions: [
      q("Wann wurde Franz Ferdinand in Sarajevo ermordet?", ["1871", "28. Juni 1914", "9. November 1918", "1888"], 1, "Auslöser der Julikrise."),
      q("Was war die Julikrise?", ["Nur eine Handelsmesse", "Diplomatische Eskalation zum Kriegsausbruch 1914", "Nur die Reichsgründung", "Nur der Kulturkampf"], 1, "Juli/August 1914."),
      q("Welche Mächte zählten zur Triple Entente?", ["Nur Deutschland und Österreich", "Frankreich, Russland und Großbritannien", "Nur Italien und die Schweiz", "Nur das Osmanische Reich allein"], 1, "Gegenblock zu den Mittelmächten."),
      q("Mit wem war Deutschland besonders eng verbündet?", ["Nur mit Serbien", "Mit Österreich-Ungarn", "Nur mit Japan 1914 sofort", "Nur mit den USA 1914"], 1, "Doppelbündnis / Mittelmächte."),
      q("Wann begann der europäische Krieg weitgehend?", ["März 1848", "August 1914", "Januar 1871", "Juni 1888"], 1, "Nach der Julikrise."),
      q("Was bezeichnet man als „Blankoscheck“?", ["Nur einen Bahnfahrschein", "Deutsche Rückendeckung für Österreich-Ungarn", "Nur ein Schulgesetz", "Nur die Goldene Bulle"], 1, "Juli 1914."),
      q("Welches Attentatsopfer war Franz Ferdinand?", ["Deutscher Kaiser", "Österreichisch-ungarischer Thronfolger", "Nur französischer Premier", "Nur britischer König"], 1, "In Sarajevo."),
      q("Was erhöhte das Eskalationsrisiko vor 1914?", ["Nur Agrarromantik", "Bündnisse, Wettrüsten und Mobilmachungspläne", "Nur Klosterbau", "Nur die Hanse"], 1, "Explosive Staatenordnung."),
    ] },
    { id: "q07-6", episode: "e07-6", title: "Quest: Erster Weltkrieg", status: "aktiv", questions: [
      q("In welchen Jahren fand der Erste Weltkrieg statt?", ["1870–1871", "1914–1918", "1939–1945", "1848–1849"], 1, "Vier Jahre Weltkrieg."),
      q("Was prägte die Westfront besonders?", ["Nur Seeschlachten ohne Landkrieg", "Stellungskrieg und Materialschlachten", "Nur Turniere", "Nur Handelsmessen"], 1, "Schützengräben in Frankreich/Belgien."),
      q("Wann traten die USA in den Krieg ein?", ["1914", "1917", "1918 erst nach Waffenstillstand", "1890"], 1, "Auf Seiten der Entente."),
      q("Wann trat der Waffenstillstand mit Deutschland in Kraft?", ["28. Juni 1914", "11. November 1918", "18. Januar 1871", "9. Mai 1945"], 1, "Ende der Kampfhandlungen."),
      q("Was begann innenpolitisch Anfang November 1918?", ["Nur der Kulturkampf", "Die Novemberrevolution", "Nur die Reichsgründung", "Nur der Flottenbau Tirpitz’"], 1, "Sturz der Monarchie."),
      q("Welcher Frieden entlastete die Ostfront 1918 kurz?", ["Versailles 1919 sofort", "Brest-Litowsk", "Nur Westfälischer Friede 1648", "Nur Wiener Kongress"], 1, "Mit Sowjetrussland."),
      q("Wer verlor 1918 den deutschen Kaiserthron?", ["Wilhelm I.", "Wilhelm II.", "Franz II.", "Friedrich III. erneut"], 1, "Ende des Kaiserreichs."),
      q("Was folgte auf das Kaiserreich politisch?", ["Sofort die EU", "Der Weg zur Weimarer Republik", "Nur der Rheinbund", "Nur der Deutsche Bund 1815 erneut"], 1, "Nach Novemberrevolution."),
    ] },
  ],
};
