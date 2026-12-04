import { q } from "@/data/helpers";

const step = (id, title, sections, questions) => ({ id, title, sections, questions });

/** Four lesson steps per Saison-06 long article. Questions reuse the article's existing eight. */
export const SEASON_06_CHECKPOINTS = {
  "ende-altes-reich": [
    step("steckbrief", "Steckbrief und Rheinbund", ["steckbrief", "rheinbund"], [
      q("In welchem Jahr endete das Heilige Römische Reich?", ["1648", "1806", "1815", "1871"], 1, "Niederlegung der Kaiserkrone durch Franz II."),
      q("Was war der Rheinbund?", ["Ein Bündnis unter Napoleons Protektorat", "Das Deutsche Kaiserreich", "Der Deutsche Bund von 1815", "Die Paulskirchenversammlung"], 0, "Ab 1806; Mitglieder traten aus dem Reich aus."),
      q("Wer war Protektor des Rheinbunds?", ["Metternich", "Bismarck", "Napoleon", "Wilhelm I."], 2, "Französische Hegemonie."),
    ]),
    step("franz", "Niederlegung der Kaiserkrone", ["franz"], [
      q("Wann legte Franz II. die Kaiserkrone nieder?", ["18. Januar 1701", "6. August 1806", "18. Juni 1815", "18. Januar 1871"], 1, "Ende des Alten Reichs."),
      q("Wer war der letzte Kaiser des Heiligen Römischen Reichs?", ["Karl V.", "Franz II.", "Wilhelm I.", "Friedrich II."], 1, "Danach Kaiser von Österreich als Franz I."),
    ]),
    step("neuordnung", "Napoleonische Neuordnung", ["neuordnung"], [
      q("Was bedeutet Mediatisierung um 1803/1806?", ["Wahl des Papstes", "Verlust der Reichsunmittelbarkeit kleiner Herrschaften", "Gründung der Hanse", "Bau der Berliner Mauer"], 1, "Zugunsten größerer Staaten."),
      q("Welches Gesetz von 1803 bereitete die Neuordnung vor?", ["Goldene Bulle", "Reichsdeputationshauptschluss", "Karlsbader Beschlüsse", "Versailles 1871"], 1, "Säkularisation und Mediatisierung."),
    ]),
    step("weiter", "Ausblick", ["weiter"], [
      q("Was blieb Franz nach 1806?", ["Papst", "Kaiser von Österreich", "König von Preußen", "Präsident der Paulskirche"], 1, "Als Franz I."),
    ]),
  ],
  befreiungskriege: [
    step("steckbrief", "Steckbrief", ["steckbrief"], [
      q("Wann fanden die Befreiungskriege statt?", ["1806–1807", "1813–1815", "1848–1849", "1864–1871"], 1, "Gegen Napoleon nach dem Russlandfeldzug."),
      q("Gegen wen kämpften die Verbündeten?", ["Gegen Bismarck", "Gegen Napoleon", "Gegen Wilhelm I.", "Gegen die Hanse"], 1, "Französische Vorherrschaft."),
    ]),
    step("leipzig", "Leipzig 1813", ["leipzig"], [
      q("Wann war die Völkerschlacht bei Leipzig?", ["1806", "Oktober 1813", "Juni 1815", "März 1848"], 1, "16.–19. Oktober 1813."),
      q("Welcher preußische Feldherr war bei Leipzig und Waterloo entscheidend?", ["Bismarck", "Blücher", "Metternich", "Moltke"], 1, "Feldmarschall Gebhard Leberecht von Blücher."),
    ]),
    step("waterloo", "Waterloo 1815", ["waterloo"], [
      q("Wann fand die Schlacht bei Waterloo statt?", ["6. August 1806", "18. Juni 1815", "18. Januar 1871", "3. Juli 1866"], 1, "Ende der Herrschaft der Hundert Tage."),
      q("Mit wem siegten die Preußen bei Waterloo gemeinsam?", ["Nur mit Österreich allein", "Mit britischen Truppen unter Wellington", "Nur mit Dänemark", "Nur mit der Schweiz"], 1, "Gemeinsamer Sieg."),
    ]),
    step("weiter", "Ausblick", ["weiter"], [
      q("Was war ein politisches Ziel vieler Deutscher 1813ff.?", ["Wiederherstellung des Rheinbunds", "Befreiung von französischer Vorherrschaft", "Sofortige EU", "Nur Kolonialreich"], 1, "Nationale und freiheitliche Hoffnungen."),
      q("Welche Konferenz ordnete Europa nach Napoleon neu?", ["Karlsbader Beschlüsse", "Wiener Kongress", "Paulskirche", "Versailles 1871"], 1, "1814/15."),
    ]),
  ],
  "leipzig-1813": [
    step("steckbrief", "Steckbrief", ["steckbrief"], [
      q("Wann fand die Völkerschlacht bei Leipzig statt?", ["1806", "16.–19. Oktober 1813", "18. Juni 1815", "März 1848"], 1, "Höhepunkt der Befreiungskriege."),
      q("Wo lag das Schlachtfeld?", ["Bei Waterloo", "Bei Leipzig", "Bei Königgrätz", "Bei Sedan"], 1, "In Sachsen."),
      q("Warum heißt sie Völkerschlacht?", ["Weil nur ein Volk kämpfte", "Wegen der vielen beteiligten Völker/Armeen", "Weil sie im Mittelalter lag", "Weil Bismarck sie so nannte"], 1, "Internationale Koalition."),
    ]),
    step("verlauf", "Verlauf", ["verlauf"], [
      q("Wer unterlag bei Leipzig?", ["Blücher", "Napoleon", "Wellington allein", "Metternich"], 1, "Rückzug aus Deutschland."),
      q("Wann räumte Napoleon Leipzig etwa?", ["Am 6. August 1806", "Am 19. Oktober 1813", "Am 18. Januar 1871", "Am 3. Juli 1866"], 1, "Letzter Schlachttag."),
    ]),
    step("folgen", "Folgen", ["folgen"], [
      q("Welche Mächte kämpften u. a. gegen Napoleon?", ["Nur Dänemark allein", "Preußen, Österreich, Russland, Schweden", "Nur die Schweiz", "Nur die Hanse"], 1, "Große Koalition."),
      q("Was geschah mit dem Rheinbund nach Leipzig?", ["Er wurde zum Kaiserreich", "Er brach zusammen", "Er annektierte Frankreich", "Er gründete die EU"], 1, "Viele Staaten wechselten die Seiten."),
    ]),
    step("weiter", "Ausblick", ["weiter"], [
      q("Zu welchem Parent-Thema gehört Leipzig 1813?", ["Paulskirche", "Befreiungskriege", "Reichsgründung 1871", "Kant"], 1, "Vertiefung Folge 2."),
    ]),
  ],
  "deutscher-bund": [
    step("steckbrief", "Steckbrief und Wiener Kongress", ["steckbrief", "wiener-kongress"], [
      q("Wann wurde der Deutsche Bund gegründet?", ["1806", "1815", "1848", "1871"], 1, "Beschluss des Wiener Kongresses."),
      q("Welche Form hatte der Deutsche Bund?", ["Einheitsstaat mit Kaiser", "Staatenbund", "Nur eine Stadtrepublik", "Nur Militärbündnis ohne Staaten"], 1, "Souveräne Mitglieder, gemeinsamer Bundestag."),
      q("Wer führte den Vorsitz im Deutschen Bund?", ["Preußen allein ab 1815", "Österreich", "Frankreich", "Die Schweiz"], 1, "Präsidialmacht Österreich."),
    ]),
    step("vormaerz", "Burschenschaften und Vormärz", ["vormaerz"], [
      q("Was forderten viele Burschenschaften?", ["Nur Rückkehr Napoleons", "Nationale Einheit und Freiheit/Verfassung", "Nur Abschaffung aller Schulen", "Nur Kolonien"], 1, "Wartburgfest 1817 als Symbol."),
      q("Was kennzeichnet den Vormärz?", ["Nur Kriegsjubel 1870", "Zensur, Überwachung und wachsende Opposition vor 1848", "Nur die Reichsgründung", "Nur den Rheinbund"], 1, "Vor der Märzrevolution."),
    ]),
    step("zensur", "Zensur und Karlsbad", ["zensur"], [
      q("Wann fanden die Karlsbader Beschlüsse statt?", ["1806", "1819", "1848", "1866"], 1, "Zensur und Universitätskontrolle."),
      q("Wo tagte der Bundestag des Deutschen Bundes?", ["Berlin allein", "Frankfurt am Main", "Paris", "Rom"], 1, "Sitz des Bundestags."),
    ]),
    step("weiter", "Ausblick", ["weiter"], [
      q("Wer galt als Leitfigur der Restauration?", ["Bismarck", "Metternich", "Blücher", "Kant"], 1, "Österreichischer Staatskanzler."),
    ]),
  ],
  "karlsbader-beschluesse": [
    step("steckbrief", "Steckbrief", ["steckbrief"], [
      q("In welchem Jahr wurden die Karlsbader Beschlüsse gefasst?", ["1806", "1815", "1819", "1848"], 2, "Nach dem Kotzebue-Mord."),
      q("Wo wurden die Beschlüsse beraten?", ["In Versailles", "In Karlsbad", "In Sedan", "In Königsberg"], 1, "Böhmen; danach Bundestag."),
    ]),
    step("anlass", "Anlass", ["anlass"], [
      q("Was war der Anlass der Beschlüsse?", ["Schlacht bei Leipzig", "Ermordung Kotzebues", "Reichsgründung", "Bau der Mauer"], 1, "Durch Karl Ludwig Sand."),
      q("Wer galt als treibende Kraft hinter den Beschlüssen?", ["Bismarck", "Metternich", "Blücher", "Wilhelm I."], 1, "Österreichischer Staatskanzler."),
    ]),
    step("massnahmen", "Zensur und Kontrolle", ["massnahmen"], [
      q("Welche Maßnahme gehörte zentral dazu?", ["Abschaffung aller Fürsten", "Pressezensur", "Sofortige Demokratie", "Anschluss an Frankreich"], 1, "Kontrolle der Öffentlichkeit."),
      q("Wen betraf die Kontrolle besonders an den Hochschulen?", ["Nur Soldaten", "Universitäten und verdächtige Lehrende", "Nur Bauern", "Nur Kaufleute"], 1, "Aufsicht und Disziplinierung."),
      q("Gegen wen richteten sich Maßnahmen auch?", ["Nur gegen Napoleon", "Gegen Burschenschaften", "Nur gegen die Hanse", "Nur gegen Preußen"], 1, "Nationale studentische Bewegung."),
    ]),
    step("weiter", "Ausblick", ["weiter"], [
      q("Zu welchem Parent-Thema gehören die Karlsbader Beschlüsse?", ["Befreiungskriege", "Deutscher Bund & Vormärz", "Reichsgründung 1871", "Sanssouci"], 1, "Vertiefung Folge 3."),
    ]),
  ],
  "revolution-1848": [
    step("steckbrief", "Steckbrief und März", ["steckbrief", "maerz"], [
      q("Wann begann die Märzrevolution in Deutschland?", ["1815", "März 1848", "1866", "1871"], 1, "Teil der europäischen Revolutionswelle."),
      q("Was forderten viele Revolutionäre?", ["Nur Rückkehr Napoleons", "Verfassung, Grundrechte und nationale Einheit", "Nur Abschaffung aller Schulen", "Nur Kolonien"], 1, "Einheit und Freiheit."),
      q("Welches Farbsymbol prägte die Bewegung?", ["Nur Weiß-Blau", "Schwarz-Rot-Gold", "Nur Schwarz-Weiß", "Nur Grün"], 1, "Nationale Farben."),
    ]),
    step("paulskirche", "Paulskirche", ["paulskirche"], [
      q("Wo tagte die Frankfurter Nationalversammlung?", ["Im Berliner Schloss", "In der Paulskirche", "In Versailles", "In Wien allein"], 1, "Frankfurt am Main."),
      q("Was bedeutet kleindeutsche Lösung?", ["Einheit mit Österreich", "Einheit ohne Österreich unter preußischer Führung", "Nur der Rheinbund", "Nur die Schweiz"], 1, "Später 1871 verwirklicht."),
    ]),
    step("scheitern", "Scheitern 1849", ["scheitern"], [
      q("Wer lehnte 1849 die Kaiserkrone ab?", ["Metternich", "Friedrich Wilhelm IV.", "Napoleon III.", "Blücher"], 1, "König von Preußen."),
      q("Wie endete die Revolution 1848/49 weitgehend?", ["Mit sofortiger Demokratie für immer", "Mit Scheitern und Fürstenrestauration", "Mit der EU", "Mit dem Rheinbund"], 1, "Militärische Niederschlagung."),
    ]),
    step("weiter", "Ausblick", ["weiter"], [
      q("In welchem Jahr scheiterte die Kaiserwahl praktisch?", ["1815", "1849", "1864", "1806"], 1, "Ablehnung durch Friedrich Wilhelm IV."),
    ]),
  ],
  paulskirche: [
    step("steckbrief", "Steckbrief", ["steckbrief"], [
      q("Wo tagte die Frankfurter Nationalversammlung?", ["In Versailles", "In der Paulskirche", "In Sedan", "In Königsberg"], 1, "Frankfurt am Main."),
      q("Wann begann die Nationalversammlung?", ["1815", "Mai 1848", "1866", "1871"], 1, "Nach der Märzrevolution."),
      q("Was erarbeitete die Paulskirche u. a.?", ["Nur ein Heergesetz Napoleons", "Grundrechte und eine Reichsverfassung", "Nur den Rheinbund", "Nur die Goldene Bulle"], 1, "Liberal-nationale Verfassungsarbeit."),
    ]),
    step("arbeit", "Grundrechte und Verfassung", ["arbeit"], [
      q("Welcher Konflikt prägte die Einigungsfrage?", ["Nur Hanse vs. Bund", "kleindeutsch vs. großdeutsch", "Nur Stadt vs. Land ohne Politik", "Nur Papst vs. Sultan"], 1, "Mit oder ohne Österreich."),
      q("Wem sollte die Kaiserwürde kleindeutsch angeboten werden?", ["Napoleon", "Dem König von Preußen", "Dem Papst", "Dem Zaren allein"], 1, "Friedrich Wilhelm IV."),
    ]),
    step("machtfrage", "Die Machtfrage", ["machtfrage"], [
      q("Was fehlte der Paulskirche entscheidend?", ["Nur Bücher", "Eigene Macht über Heer und Verwaltung", "Nur eine Stadt", "Nur eine Flagge"], 1, "Abhängigkeit von den Fürsten."),
      q("Wann scheiterte das Verfassungsprojekt praktisch?", ["1806", "1849", "1813", "1701"], 1, "Ablehnung der Krone und Niederschlagung."),
    ]),
    step("weiter", "Ausblick", ["weiter"], [
      q("Zu welchem Parent-Thema gehört die Paulskirche?", ["Ende des Alten Reichs", "Revolution 1848/49", "Sanssouci", "Kant"], 1, "Vertiefung Folge 4."),
    ]),
  ],
  "bismarck-einigung": [
    step("steckbrief", "Steckbrief und Dänemark", ["steckbrief", "daenemark"], [
      q("Ab wann war Bismarck preußischer Ministerpräsident?", ["1848", "1862", "1871", "1815"], 1, "Berufungsjahr durch Wilhelm I."),
      q("Wann fand der Deutsch-Dänische Krieg statt?", ["1848", "1864", "1870", "1806"], 1, "Um Schleswig und Holstein."),
      q("Wofür steht Bismarcks Formel „Blut und Eisen“?", ["Nur für Teehandel", "Für Machtpolitik mit Militär statt nur Reden", "Nur für Zensur 1819", "Nur für Sanssouci"], 1, "Rede 1862."),
    ]),
    step("koeniggraetz", "Königgrätz 1866", ["koeniggraetz"], [
      q("Wann siegte Preußen bei Königgrätz?", ["1813", "1849", "3. Juli 1866", "18. Januar 1871"], 2, "Gegen Österreich."),
      q("Was endete nach dem Krieg von 1866?", ["Das Kaiserreich", "Der Deutsche Bund", "Nur die Hanse", "Nur der Rheinbund erneut"], 1, "Österreich schied aus der deutschen Frage aus."),
    ]),
    step("sedan", "Sedan 1870", ["sedan"], [
      q("Wann kapitulierte Napoleons III. Armee bei Sedan?", ["1864", "1866", "1./2. September 1870", "März 1848"], 2, "Deutsch-Französischer Krieg."),
      q("Welche Einigungslösung setzte sich durch?", ["großdeutsch mit Österreich", "kleindeutsch ohne Österreich", "Nur Rheinbund", "Nur Stadtstaatenbund"], 1, "Unter preußischer Führung."),
    ]),
    step("weiter", "Ausblick", ["weiter"], [
      q("Was gründete Preußen 1867 nach dem Sieg über Österreich?", ["Den Rheinbund", "Den Norddeutschen Bund", "Die EU", "Nur die Paulskirche erneut"], 1, "Vorstufe des Kaiserreichs."),
    ]),
  ],
  "reichsgruendung-1871": [
    step("steckbrief", "Steckbrief und Versailles", ["steckbrief", "versailles"], [
      q("Wann wurde Wilhelm I. zum Deutschen Kaiser proklamiert?", ["1848", "1866", "18. Januar 1871", "9. November 1918"], 2, "Im Spiegelsaal von Versailles."),
      q("Wo fand die Kaiserproklamation statt?", ["In der Paulskirche", "Im Spiegelsaal von Versailles", "In Königsberg 1701 erneut", "In Wien"], 1, "Während des Kriegs gegen Frankreich."),
      q("Wer wurde 1871 Deutscher Kaiser?", ["Franz II.", "Wilhelm I.", "Napoleon III.", "Friedrich Wilhelm IV."], 1, "Zugleich König von Preußen."),
    ]),
    step("verfassung", "Verfassungsskizze", ["verfassung"], [
      q("Wer wurde Reichskanzler?", ["Metternich", "Otto von Bismarck", "Blücher", "Kant"], 1, "Architekt der Einigungskriege."),
      q("Welche Staatsform hatte das Kaiserreich?", ["Nur absolutistische Stadtrepublik", "Bundesstaat mit Kaiser, Bundesrat und Reichstag", "Nur reine Demokratie ohne Fürsten", "Nur Rheinbund"], 1, "Auf Basis des Norddeutschen Bundes."),
    ]),
    step("kleindeutsch", "Kleindeutsche Lösung", ["kleindeutsch"], [
      q("Was bedeutet kleindeutsche Lösung 1871?", ["Reich mit Österreich", "Reich ohne Österreich unter Preußen", "Nur der Deutsche Bund erneut", "Nur Stadtstaaten"], 1, "Seit 1866 vorbereitet."),
      q("Welcher Gliedstaat dominierte das Reich?", ["Bayern allein ohne Gewicht", "Preußen", "Nur Luxemburg", "Nur die Schweiz"], 1, "Größe, Heer, Verfassungspraxis."),
    ]),
    step("weiter", "Ausblick", ["weiter"], [
      q("An welches Datum erinnerte der 18. Januar bewusst?", ["Leipzig 1813", "Preußische Königskrönung 1701", "Karlsbad 1819", "Wartburg 1817"], 1, "Gleicher Kalendertag."),
    ]),
  ],
};

export function withCheckpoints(article) {
  const checkpoints = article.checkpoints?.length ? article.checkpoints : SEASON_06_CHECKPOINTS[article.id];
  if (!checkpoints?.length) return article;
  return {
    ...article,
    checkpoints,
    questions: checkpoints.flatMap((item) => item.questions),
  };
}
