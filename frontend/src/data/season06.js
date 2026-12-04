import { IMG, q, articleQuestsFrom } from "@/data/helpers";
import { withCheckpoints } from "@/data/articles/season06-checkpoints";
import { ARTICLE_ENDE_ALTES_REICH } from "@/data/articles/ende-altes-reich";
import { ARTICLE_BEFREIUNGSKRIEGE } from "@/data/articles/befreiungskriege";
import { ARTICLE_LEIPZIG_1813 } from "@/data/articles/leipzig-1813";
import { ARTICLE_DEUTSCHER_BUND } from "@/data/articles/deutscher-bund";
import { ARTICLE_KARLSBADER_BESCHLUESSE } from "@/data/articles/karlsbader-beschluesse";
import { ARTICLE_REVOLUTION_1848 } from "@/data/articles/revolution-1848";
import { ARTICLE_PAULSKIRCHE } from "@/data/articles/paulskirche";
import { ARTICLE_BISMARCK_EINIGUNG } from "@/data/articles/bismarck-einigung";
import { ARTICLE_REICHSGRUENDUNG_1871 } from "@/data/articles/reichsgruendung-1871";

const SEO_ARTICLES = [
  ARTICLE_ENDE_ALTES_REICH,
  ARTICLE_BEFREIUNGSKRIEGE,
  ARTICLE_LEIPZIG_1813,
  ARTICLE_DEUTSCHER_BUND,
  ARTICLE_KARLSBADER_BESCHLUESSE,
  ARTICLE_REVOLUTION_1848,
  ARTICLE_PAULSKIRCHE,
  ARTICLE_BISMARCK_EINIGUNG,
  ARTICLE_REICHSGRUENDUNG_1871,
].map(withCheckpoints);

const ep = (id, num, title, period, summary) => ({ id, num, title, period, summary });

export const SEASON_06 = {
  id: "epoche-06", num: "06", title: "Napoleon & Deutsche Einigung", period: "1806 – 1871", image: IMG.map,
  focus: "Rheinbund, Deutscher Bund, 1848, Bismarck, Reichsgründung",
  overview: "Napoleon beendete 1806 das Alte Reich. Nach den Befreiungskriegen entstand der Deutsche Bund, die Revolution 1848/49 scheiterte, doch Bismarcks Einigungskriege führten 1871 zur Gründung des Deutschen Kaiserreichs.",
  episodes: [
    ep("e06-1", 1, "Ende des Alten Reichs", "1806", "Rheinbund, Franz II. legt die Kaiserkrone nieder, napoleonische Neuordnung."),
    ep("e06-2", 2, "Befreiungskriege", "1813 – 1815", "Leipzig, Waterloo aus deutscher Sicht, Weg zum Wiener Kongress."),
    ep("e06-3", 3, "Deutscher Bund & Vormärz", "1815 – 1848", "Wiener Kongress, Karlsbader Beschlüsse, Burschenschaften, Zensur."),
    ep("e06-4", 4, "Revolution 1848/49", "1848 – 1849", "Märzrevolution, Paulskirche, Scheitern von Einheit und Freiheit."),
    ep("e06-5", 5, "Bismarcks Einigungskriege", "1864 – 1871", "Deutsch-Dänisch, Königgrätz, Sedan – Einigung von oben."),
    ep("e06-6", 6, "Kaiserreich gegründet", "1871", "Versailles-Proklamation, Verfassungsskizze, kleindeutsche Lösung."),
  ],
  articles: [
    ...SEO_ARTICLES,
  ],
  films: [{ title: "Leipzig 1813", status: "geplant" }, { title: "Versailles 1871", status: "geplant" }],
  quests: [
    ...articleQuestsFrom(SEO_ARTICLES),
    { id: "q06-1", episode: "e06-1", title: "Quest: Ende des Alten Reichs", status: "aktiv", questions: [
      q("In welchem Jahr endete das Heilige Römische Reich?", ["1648", "1806", "1815", "1871"], 1, "Niederlegung der Kaiserkrone durch Franz II."),
      q("Wann legte Franz II. die Kaiserkrone nieder?", ["18. Januar 1701", "6. August 1806", "18. Juni 1815", "18. Januar 1871"], 1, "Ende des Alten Reichs."),
      q("Was war der Rheinbund?", ["Ein Bündnis unter Napoleons Protektorat", "Das Deutsche Kaiserreich", "Der Deutsche Bund von 1815", "Die Paulskirchenversammlung"], 0, "Ab 1806; Mitglieder traten aus dem Reich aus."),
      q("Wer war Protektor des Rheinbunds?", ["Metternich", "Bismarck", "Napoleon", "Wilhelm I."], 2, "Französische Hegemonie."),
      q("Wer war der letzte Kaiser des Heiligen Römischen Reichs?", ["Karl V.", "Franz II.", "Wilhelm I.", "Friedrich II."], 1, "Danach Kaiser von Österreich als Franz I."),
      q("Was bedeutet Mediatisierung um 1803/1806?", ["Wahl des Papstes", "Verlust der Reichsunmittelbarkeit kleiner Herrschaften", "Gründung der Hanse", "Bau der Berliner Mauer"], 1, "Zugunsten größerer Staaten."),
      q("Welches Gesetz von 1803 bereitete die Neuordnung vor?", ["Goldene Bulle", "Reichsdeputationshauptschluss", "Karlsbader Beschlüsse", "Versailles 1871"], 1, "Säkularisation und Mediatisierung."),
      q("Was blieb Franz nach 1806?", ["Papst", "Kaiser von Österreich", "König von Preußen", "Präsident der Paulskirche"], 1, "Als Franz I."),
    ] },
    { id: "q06-2", episode: "e06-2", title: "Quest: Befreiungskriege", status: "aktiv", questions: [
      q("Wann fanden die Befreiungskriege statt?", ["1806–1807", "1813–1815", "1848–1849", "1864–1871"], 1, "Gegen Napoleon nach dem Russlandfeldzug."),
      q("Wann war die Völkerschlacht bei Leipzig?", ["1806", "Oktober 1813", "Juni 1815", "März 1848"], 1, "16.–19. Oktober 1813."),
      q("Gegen wen kämpften die Verbündeten?", ["Gegen Bismarck", "Gegen Napoleon", "Gegen Wilhelm I.", "Gegen die Hanse"], 1, "Französische Vorherrschaft."),
      q("Welcher preußische Feldherr war bei Leipzig und Waterloo entscheidend?", ["Bismarck", "Blücher", "Metternich", "Moltke"], 1, "Feldmarschall Gebhard Leberecht von Blücher."),
      q("Wann fand die Schlacht bei Waterloo statt?", ["6. August 1806", "18. Juni 1815", "18. Januar 1871", "3. Juli 1866"], 1, "Ende der Herrschaft der Hundert Tage."),
      q("Mit wem siegten die Preußen bei Waterloo gemeinsam?", ["Nur mit Österreich allein", "Mit britischen Truppen unter Wellington", "Nur mit Dänemark", "Nur mit der Schweiz"], 1, "Gemeinsamer Sieg."),
      q("Was war ein politisches Ziel vieler Deutscher 1813ff.?", ["Wiederherstellung des Rheinbunds", "Befreiung von französischer Vorherrschaft", "Sofortige EU", "Nur Kolonialreich"], 1, "Nationale und freiheitliche Hoffnungen."),
      q("Welche Konferenz ordnete Europa nach Napoleon neu?", ["Karlsbader Beschlüsse", "Wiener Kongress", "Paulskirche", "Versailles 1871"], 1, "1814/15."),
    ] },
    { id: "q06-3", episode: "e06-3", title: "Quest: Deutscher Bund", status: "aktiv", questions: [
      q("Wann wurde der Deutsche Bund gegründet?", ["1806", "1815", "1848", "1871"], 1, "Beschluss des Wiener Kongresses."),
      q("Welche Form hatte der Deutsche Bund?", ["Einheitsstaat mit Kaiser", "Staatenbund", "Nur eine Stadtrepublik", "Nur Militärbündnis ohne Staaten"], 1, "Souveräne Mitglieder, gemeinsamer Bundestag."),
      q("Wer führte den Vorsitz im Deutschen Bund?", ["Preußen allein ab 1815", "Österreich", "Frankreich", "Die Schweiz"], 1, "Präsidialmacht Österreich."),
      q("Was forderten viele Burschenschaften?", ["Nur Rückkehr Napoleons", "Nationale Einheit und Freiheit/Verfassung", "Nur Abschaffung aller Schulen", "Nur Kolonien"], 1, "Wartburgfest 1817 als Symbol."),
      q("Wann fanden die Karlsbader Beschlüsse statt?", ["1806", "1819", "1848", "1866"], 1, "Zensur und Universitätskontrolle."),
      q("Was kennzeichnet den Vormärz?", ["Nur Kriegsjubel 1870", "Zensur, Überwachung und wachsende Opposition vor 1848", "Nur die Reichsgründung", "Nur den Rheinbund"], 1, "Vor der Märzrevolution."),
      q("Wo tagte der Bundestag des Deutschen Bundes?", ["Berlin allein", "Frankfurt am Main", "Paris", "Rom"], 1, "Sitz des Bundestags."),
      q("Wer galt als Leitfigur der Restauration?", ["Bismarck", "Metternich", "Blücher", "Kant"], 1, "Österreichischer Staatskanzler."),
    ] },
    { id: "q06-4", episode: "e06-4", title: "Quest: Revolution 1848", status: "aktiv", questions: [
      q("Wann begann die Märzrevolution in Deutschland?", ["1815", "März 1848", "1866", "1871"], 1, "Teil der europäischen Revolutionswelle."),
      q("Wo tagte die Frankfurter Nationalversammlung?", ["Im Berliner Schloss", "In der Paulskirche", "In Versailles", "In Wien allein"], 1, "Frankfurt am Main."),
      q("Was forderten viele Revolutionäre?", ["Nur Rückkehr Napoleons", "Verfassung, Grundrechte und nationale Einheit", "Nur Abschaffung aller Schulen", "Nur Kolonien"], 1, "Einheit und Freiheit."),
      q("Wer lehnte 1849 die Kaiserkrone ab?", ["Metternich", "Friedrich Wilhelm IV.", "Napoleon III.", "Blücher"], 1, "König von Preußen."),
      q("Was bedeutet kleindeutsche Lösung?", ["Einheit mit Österreich", "Einheit ohne Österreich unter preußischer Führung", "Nur der Rheinbund", "Nur die Schweiz"], 1, "Später 1871 verwirklicht."),
      q("Wie endete die Revolution 1848/49 weitgehend?", ["Mit sofortiger Demokratie für immer", "Mit Scheitern und Fürstenrestauration", "Mit der EU", "Mit dem Rheinbund"], 1, "Militärische Niederschlagung."),
      q("Welches Farbsymbol prägte die Bewegung?", ["Nur Weiß-Blau", "Schwarz-Rot-Gold", "Nur Schwarz-Weiß", "Nur Grün"], 1, "Nationale Farben."),
      q("In welchem Jahr scheiterte die Kaiserwahl praktisch?", ["1815", "1849", "1864", "1806"], 1, "Ablehnung durch Friedrich Wilhelm IV."),
    ] },
    { id: "q06-5", episode: "e06-5", title: "Quest: Einigungskriege", status: "aktiv", questions: [
      q("Ab wann war Bismarck preußischer Ministerpräsident?", ["1848", "1862", "1871", "1815"], 1, "Berufungsjahr durch Wilhelm I."),
      q("Wann fand der Deutsch-Dänische Krieg statt?", ["1848", "1864", "1870", "1806"], 1, "Um Schleswig und Holstein."),
      q("Wann siegte Preußen bei Königgrätz?", ["1813", "1849", "3. Juli 1866", "18. Januar 1871"], 2, "Gegen Österreich."),
      q("Was endete nach dem Krieg von 1866?", ["Das Kaiserreich", "Der Deutsche Bund", "Nur die Hanse", "Nur der Rheinbund erneut"], 1, "Österreich schied aus der deutschen Frage aus."),
      q("Wann kapitulierte Napoleons III. Armee bei Sedan?", ["1864", "1866", "1./2. September 1870", "März 1848"], 2, "Deutsch-Französischer Krieg."),
      q("Welche Einigungslösung setzte sich durch?", ["großdeutsch mit Österreich", "kleindeutsch ohne Österreich", "Nur Rheinbund", "Nur Stadtstaatenbund"], 1, "Unter preußischer Führung."),
      q("Was gründete Preußen 1867 nach dem Sieg über Österreich?", ["Den Rheinbund", "Den Norddeutschen Bund", "Die EU", "Nur die Paulskirche erneut"], 1, "Vorstufe des Kaiserreichs."),
      q("Wofür steht Bismarcks Formel „Blut und Eisen“?", ["Nur für Teehandel", "Für Machtpolitik mit Militär statt nur Reden", "Nur für Zensur 1819", "Nur für Sanssouci"], 1, "Rede 1862."),
    ] },
    { id: "q06-6", episode: "e06-6", title: "Quest: Reichsgründung 1871", status: "aktiv", questions: [
      q("Wann wurde Wilhelm I. zum Deutschen Kaiser proklamiert?", ["1848", "1866", "18. Januar 1871", "9. November 1918"], 2, "Im Spiegelsaal von Versailles."),
      q("Wo fand die Kaiserproklamation statt?", ["In der Paulskirche", "Im Spiegelsaal von Versailles", "In Königsberg 1701 erneut", "In Wien"], 1, "Während des Kriegs gegen Frankreich."),
      q("Wer wurde 1871 Deutscher Kaiser?", ["Franz II.", "Wilhelm I.", "Napoleon III.", "Friedrich Wilhelm IV."], 1, "Zugleich König von Preußen."),
      q("Wer wurde Reichskanzler?", ["Metternich", "Otto von Bismarck", "Blücher", "Kant"], 1, "Architekt der Einigungskriege."),
      q("Was bedeutet kleindeutsche Lösung 1871?", ["Reich mit Österreich", "Reich ohne Österreich unter Preußen", "Nur der Deutsche Bund erneut", "Nur Stadtstaaten"], 1, "Seit 1866 vorbereitet."),
      q("Welche Staatsform hatte das Kaiserreich?", ["Nur absolutistische Stadtrepublik", "Bundesstaat mit Kaiser, Bundesrat und Reichstag", "Nur reine Demokratie ohne Fürsten", "Nur Rheinbund"], 1, "Auf Basis des Norddeutschen Bundes."),
      q("Welcher Gliedstaat dominierte das Reich?", ["Bayern allein ohne Gewicht", "Preußen", "Nur Luxemburg", "Nur die Schweiz"], 1, "Größe, Heer, Verfassungspraxis."),
      q("An welches Datum erinnerte der 18. Januar bewusst?", ["Leipzig 1813", "Preußische Königskrönung 1701", "Karlsbad 1819", "Wartburg 1817"], 1, "Gleicher Kalendertag."),
    ] },
  ],
};
