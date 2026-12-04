import { q } from "@/data/helpers";

const step = (id, title, sections, questions) => ({ id, title, sections, questions });

/** Four lesson steps per Saison-05 long article. Questions reuse the article's existing eight. */
export const SEASON_05_CHECKPOINTS = {
  "westfaelischer-friede": [
    step("steckbrief", "Steckbrief und Verhandlungen", ["steckbrief", "verhandlungen"], [
      q("In welchem Jahr wurde der Westfälische Friede geschlossen?", ["1555", "1618", "1648", "1701"], 2, "Er beendete den Dreißigjährigen Krieg."),
      q("In welchen Städten wurde der Westfälische Friede geschlossen?", ["Köln und Bonn", "Münster und Osnabrück", "Augsburg und Ulm", "Prag und Wien"], 1, "Verhandlungen ab 1643 in beiden Städten."),
      q("Wann begannen die Verhandlungen etwa?", ["1618", "1643", "1685", "1740"], 1, "Ab 1643 in Münster und Osnabrück."),
    ]),
    step("landeshoheit", "Landeshoheit der Fürsten", ["landeshoheit"], [
      q("Was stärkte der Westfälische Friede besonders?", ["Nur den Papst", "Die Landeshoheit der Reichsstände", "Nur die Hanse", "Nur Frankreichs König"], 1, "Grundlage für Absolutismus in den Territorien."),
      q("Wofür legte Westfalen den Rahmen?", ["Für die Hanse", "Für Absolutismus in den Territorien", "Für den Bauernkrieg", "Für die Goldene Bulle"], 1, "Fürsten bauten Heer und Verwaltung aus."),
    ]),
    step("konfession", "Konfessionen", ["konfession"], [
      q("Welche Konfession wurde 1648 reichsrechtlich anerkannt?", ["Nur Lutheraner", "Nur Katholiken", "Reformierte (Calvinisten)", "Nur Täufer"], 2, "1555 noch ausgeschlossen."),
      q("Welches Normaljahr galt für den Konfessionsbesitz?", ["1555", "1618", "1624", "1648"], 2, "Besitzstand in Religionssachen."),
    ]),
    step("weiter", "Ausblick", ["weiter"], [
      q("Welchen Krieg beendete der Westfälische Friede?", ["Siebenjährigen Krieg", "Dreißigjährigen Krieg", "Ersten Schlesischen Krieg", "Bauernkrieg"], 1, "1618–1648."),
    ]),
  ],
  "grosser-kurfuerst": [
    step("steckbrief", "Steckbrief und Heer", ["steckbrief", "heer"], [
      q("Wie hieß der „Große Kurfürst“ mit Vornamen?", ["Friedrich Wilhelm", "Friedrich II.", "Wilhelm I.", "August der Starke"], 0, "Kurfürst von Brandenburg 1640–1688."),
      q("Wann regierte der Große Kurfürst?", ["1517–1546", "1640–1688", "1701–1713", "1740–1786"], 1, "Nach und während des Dreißigjährigen Kriegs."),
      q("Was baute er dauerhaft auf?", ["Nur eine Flotte", "Ein stehendes Heer", "Nur Universitäten", "Nur die Hanse"], 1, "Kern späterer preußischer Militärmacht."),
    ]),
    step("peuplierung", "Peuplierung und Hugenotten", ["peuplierung"], [
      q("Was bedeutet Peuplierung?", ["Nur Steuererhöhung", "Ansiedlung von Siedlern zur Bevölkerungsförderung", "Abschaffung der Armee", "Papstwahl"], 1, "Nach der Kriegsverwüstung."),
      q("Wann wurde das Edikt von Potsdam erlassen?", ["1648", "1675", "1685", "1701"], 2, "Aufnahme französischer Hugenotten."),
      q("Wen nahm das Edikt von Potsdam besonders auf?", ["Nur Osmanen", "Französische Hugenotten", "Nur Schweden", "Nur Habsburger"], 1, "Nach Aufhebung des Edikts von Nantes."),
    ]),
    step("fehrbellin", "Fehrbellin 1675", ["fehrbellin"], [
      q("Wo siegte Brandenburg 1675?", ["Bei Lützen", "Bei Fehrbellin", "Bei Rossbach", "Bei Leuthen"], 1, "Gegen schwedische Truppen."),
    ]),
    step("weiter", "Ausblick", ["weiter"], [
      q("Welches Territorium prägte er entscheidend?", ["Bayern allein", "Brandenburg-Preußen", "Nur die Schweiz", "Nur Sachsen"], 1, "Basis für den späteren Aufstieg."),
    ]),
  ],
  "koenig-in-preussen": [
    step("steckbrief", "Steckbrief und Krönung", ["steckbrief", "kroenung"], [
      q("Wann wurde Friedrich I. zum König in Preußen gekrönt?", ["1648", "1685", "1701", "1740"], 2, "Am 18. Januar 1701."),
      q("Wo fand die Krönung statt?", ["Berlin", "Königsberg", "Potsdam", "Breslau"], 1, "Im Herzogtum Preußen."),
      q("Wie hieß der Kurfürst vor der Krönung?", ["Friedrich II.", "Friedrich III. von Brandenburg", "Wilhelm I.", "August II."], 1, "Er wurde König Friedrich I."),
    ]),
    step("titel", "König in Preußen", ["titel"], [
      q("Wie lautete der Titel von 1701?", ["Kaiser von Deutschland", "König in Preußen", "König von Brandenburg", "Herzog von Österreich"], 1, "Bezug auf Preußen außerhalb des Reichs."),
      q("Warum „in“ Preußen?", ["Weil Preußen im Reich lag", "Weil der Titel das Herzogtum Preußen außerhalb des Reichs meinte", "Weil der Papst es so wollte", "Weil es nur ein Scherz war"], 1, "Innerhalb des Reichs blieb er Kurfürst."),
      q("Was blieb Friedrich innerhalb des Reichs?", ["Papst", "Kurfürst von Brandenburg", "Nur Bürger", "Nur Herzog von Bayern"], 1, "Doppelrolle König/Kurfürst."),
    ]),
    step("bedeutung", "Rang und Dynastie", ["bedeutung"], [
      q("Wer folgte 1713 auf dem Thron?", ["Friedrich II.", "Friedrich Wilhelm I.", "Leopold I.", "Maria Theresia"], 1, "Der Soldatenkönig."),
    ]),
    step("weiter", "Ausblick", ["weiter"], [
      q("Welcher Kaiser stimmte dem Königstitel zu?", ["Karl V.", "Leopold I.", "Napoleon", "Maximilian I."], 1, "Im Kontext des Spanischen Erbfolgekriegs."),
    ]),
  ],
  soldatenkoenig: [
    step("steckbrief", "Steckbrief und Armee", ["steckbrief", "armee"], [
      q("Wann regierte Friedrich Wilhelm I.?", ["1640–1688", "1701–1713", "1713–1740", "1740–1786"], 2, "Beiname Soldatenkönig."),
      q("Welchen Beinamen trägt Friedrich Wilhelm I.?", ["Großer Kurfürst", "Soldatenkönig", "Alter Fritz", "Barbarossa"], 1, "Wegen Heerespolitik und Disziplin."),
      q("Was ist das Kantonsystem?", ["Nur ein Steuersystem", "Rekrutierung nach Landeskantonen", "Eine Universität", "Ein Friedensvertrag"], 1, "Regimenter wurden Kantonen zugeordnet."),
      q("Wen sammelte der König als „Lange Kerls“?", ["Nur Gelehrte", "Besonders große Soldaten", "Nur Kaufleute", "Nur Bauern"], 1, "Potsdamer Riesengarde."),
    ]),
    step("verwaltung", "Beamtenstaat", ["verwaltung"], [
      q("Was kürzte er besonders?", ["Die Armee", "Die Hofausgaben", "Nur die Kirchen", "Nur die Schulen"], 1, "Sparsamkeit am Hof."),
      q("Was prägte seine Herrschaft innen?", ["Nur Anarchie", "Einen strengen Beamtenstaat", "Nur Demokratie", "Nur die Hanse"], 1, "Zentrale Verwaltung und Disziplin."),
    ]),
    step("erbe", "Erbe für Friedrich II.", ["erbe"], [
      q("Führte er große Angriffskriege?", ["Ja, um ganz Europa", "Nein, er stärkte vor allem Heer und Staat", "Nur gegen China", "Nur zur See"], 1, "Das Erbe nutzte Friedrich II."),
    ]),
    step("weiter", "Ausblick", ["weiter"], [
      q("Wer folgte ihm 1740?", ["Friedrich I.", "Friedrich II.", "Leopold I.", "Joseph II."], 1, "Beginn der Schlesischen Kriege."),
    ]),
  ],
  "friedrich-ii-schlesien": [
    step("steckbrief", "Steckbrief und Erster Krieg", ["steckbrief", "erster-krieg"], [
      q("Wann wurde Friedrich II. König?", ["1701", "1713", "1740", "1756"], 2, "Tod des Soldatenkönigs."),
      q("Wann fand der Erste Schlesische Krieg statt?", ["1648–1650", "1740–1742", "1756–1763", "1813–1815"], 1, "Eroberung Schlesiens."),
      q("Welche Provinz eroberte Friedrich 1740ff.?", ["Bayern", "Schlesien", "Sachsen allein", "Nur Ostfriesland"], 1, "Wirtschaftlich und strategisch wichtig."),
    ]),
    step("zweiter", "Zweiter Krieg und Dresden", ["zweiter-krieg"], [
      q("Wann war der Zweite Schlesische Krieg?", ["1740–1742", "1744–1745", "1756–1763", "1701–1713"], 1, "Verteidigung gegen Maria Theresia."),
      q("Welcher Frieden bestätigte 1745 Schlesien für Preußen?", ["Westfälischer Friede", "Frieden von Dresden", "Hubertusburg", "Augsburger Religionsfriede"], 1, "Vorläufige Sicherung des Besitzes."),
      q("Gegen wen kämpfte Friedrich um Schlesien?", ["Nur gegen Frankreich", "Gegen Maria Theresia / Österreich", "Nur gegen Schweden", "Nur gegen die Hanse"], 1, "Habsburgisches Erbe."),
    ]),
    step("aufklaerung", "Aufgeklärter Absolutismus", ["aufklaerung"], [
      q("Was kennzeichnet aufgeklärten Absolutismus?", ["Abschaffung der Monarchie", "Reformen von oben bei bleibender Alleinherrschaft", "Nur Demokratie", "Nur Kirchenstaat"], 1, "König als „erster Diener des Staates“."),
    ]),
    step("weiter", "Ausblick", ["weiter"], [
      q("Welches Schloss steht für seine Hofkultur?", ["Versailles allein", "Sanssouci", "Speyerer Dom", "Wartburg"], 1, "Potsdam; Vertiefungsartikel."),
    ]),
  ],
  sanssouci: [
    step("steckbrief", "Steckbrief und Bau", ["steckbrief", "bau"], [
      q("Wo liegt Schloss Sanssouci?", ["Königsberg", "Potsdam", "Breslau", "Wien"], 1, "Residenzstadt nahe Berlin."),
      q("Wann begann der Bau von Sanssouci?", ["1648", "1701", "1745", "1763"], 2, "Unter Friedrich II."),
      q("Wer ließ Sanssouci erbauen?", ["Friedrich Wilhelm I.", "Friedrich II.", "Maria Theresia", "Kant"], 1, "Nach den ersten Schlesischen Kriegen."),
    ]),
    step("name", "Ohne Sorge", ["name"], [
      q("Was bedeutet „Sanssouci“?", ["Große Festung", "Ohne Sorge", "König von Preußen", "Stehendes Heer"], 1, "Aus dem Französischen."),
      q("Wozu diente Sanssouci vor allem?", ["Als Festung", "Als Sommerresidenz", "Als Universität", "Als Hansekontor"], 1, "Privater Sommersitz."),
    ]),
    step("kultur", "Park und Hofkultur", ["kultur"], [
      q("Was prägt die Anlage vor dem Schloss?", ["Nur ein Flughafen", "Weinbergterrassen und Park", "Nur Fabriken", "Nur ein Dom"], 1, "Gartenarchitektur."),
      q("Welche Sprache prägte den Hof Friedrichs II. stark?", ["Nur Latein", "Französisch", "Nur Russisch", "Nur Altnordisch"], 1, "Bildungssprache des 18. Jahrhunderts."),
    ]),
    step("weiter", "Ausblick", ["weiter"], [
      q("Zu welchem Parent-Thema gehört Sanssouci?", ["Westfälischer Friede", "Friedrich II. und Schlesien", "Kant allein", "Luther"], 1, "Vertiefung von Folge 4."),
    ]),
  ],
  "siebenjaehriger-krieg": [
    step("steckbrief", "Steckbrief und Koalition", ["steckbrief", "koalition"], [
      q("Wann fand der Siebenjährige Krieg statt?", ["1648–1655", "1740–1745", "1756–1763", "1813–1815"], 2, "Europäischer Großkonflikt."),
      q("Gegen wen kämpfte Preußen unter anderem?", ["Nur gegen die Hanse", "Gegen Österreich, Frankreich und Russland", "Nur gegen England", "Nur gegen die Osmanen"], 1, "Große Koalition."),
      q("Wohin marschierte Friedrich 1756 zuerst ein?", ["Nach Frankreich", "Nach Sachsen", "Nach Spanien", "Nach Rom"], 1, "Präventivschlag."),
    ]),
    step("krisen", "Krisen und Behauptung", ["krisen"], [
      q("Wer war preußischer König im Krieg?", ["Friedrich Wilhelm I.", "Friedrich II.", "Friedrich I.", "Wilhelm I."], 1, "Seit 1740."),
      q("Welches politische Ergebnis hatte der Krieg für Preußen?", ["Untergang", "Anerkennung als Großmacht", "Verlust aller Provinzen", "Ende der Monarchie"], 1, "Neben den anderen Großmächten."),
    ]),
    step("hubertusburg", "Hubertusburg 1763", ["hubertusburg"], [
      q("Welcher Frieden beendete den Krieg in Mitteleuropa?", ["Westfälischer Friede", "Frieden von Dresden", "Hubertusburg", "Versailles 1919"], 2, "15. Februar 1763."),
      q("Was blieb nach Hubertusburg bei Preußen?", ["Nur Bayern", "Schlesien", "Nur Elsass", "Nur die Schweiz"], 1, "Status quo ante."),
    ]),
    step("weiter", "Ausblick", ["weiter"], [
      q("In welchem Jahr wurde Hubertusburg geschlossen?", ["1745", "1756", "1763", "1786"], 2, "Ende des Krieges in Mitteleuropa."),
    ]),
  ],
  "aufklaerung-deutschland": [
    step("steckbrief", "Steckbrief und Köpfe", ["steckbrief", "kant-lessing"], [
      q("Wo wirkte Immanuel Kant?", ["Weimar", "Königsberg", "Wien", "Paris"], 1, "Ostpreußen."),
      q("Was bedeutet „Sapere aude“?", ["Gehorche dem König", "Wage es, dich deines eigenen Verstandes zu bedienen", "Nur Krieg führen", "Nur Latein lernen"], 1, "Motto der Aufklärung bei Kant 1784."),
      q("Welches Drama Lessings thematisiert Toleranz?", ["Faust", "Nathan der Weise", "Die Räuber", "Wilhelm Tell"], 1, "1779; Ringparabel."),
      q("Wann erschien „Nathan der Weise“?", ["1648", "1701", "1779", "1848"], 2, "Lessing."),
    ]),
    step("mendelssohn", "Mendelssohn und Toleranz", ["mendelssohn"], [
      q("Wer war Moses Mendelssohn?", ["Nur ein General", "Philosoph der Haskala / jüdischen Aufklärung", "Nur ein Kurfürst", "Nur ein Papst"], 1, "Freund Lessings."),
      q("Was betonte die Aufklärung besonders?", ["Nur Aberglaube", "Vernunft, Kritik und Bildung", "Nur Feudalrecht", "Nur Kreuzzüge"], 1, "Europäische Bewegung des 18. Jh."),
    ]),
    step("absolutismus", "Aufklärung und Fürstenmacht", ["absolutismus"], [
      q("Was ist aufgeklärter Absolutismus?", ["Ende jeder Herrschaft", "Reformen von oben bei bleibender Fürstenmacht", "Nur Demokratie", "Nur Anarchie"], 1, "Parallel zur Geistesbewegung."),
    ]),
    step("weiter", "Bilanz", ["weiter"], [
      q("In welchem Jahr erschien Kants Aufklärungsaufsatz mit „Sapere aude“?", ["1740", "1756", "1784", "1815"], 2, "Beantwortung der Frage: Was ist Aufklärung?"),
    ]),
  ],
  kant: [
    step("steckbrief", "Steckbrief und Königsberg", ["steckbrief", "koenigsberg"], [
      q("Wann lebte Immanuel Kant?", ["1640–1688", "1724–1804", "1815–1898", "1517–1546"], 1, "Philosoph der Aufklärung."),
      q("Wo wirkte Kant?", ["Berlin allein", "Königsberg", "Paris", "Rom"], 1, "Ostpreußen."),
      q("Verließ Kant Königsberg oft für große Reisen?", ["Ja, ständig um die Welt", "Nein, er blieb weitgehend in Königsberg", "Nur als König", "Nur als General"], 1, "Lokale Wirkung, europäische Ausstrahlung."),
    ]),
    step("kritik", "Kritik der reinen Vernunft", ["kritik"], [
      q("Wann erschien die Kritik der reinen Vernunft?", ["1648", "1740", "1781", "1848"], 2, "Hauptwerk zur Erkenntnistheorie."),
    ]),
    step("aufklaerung", "Was ist Aufklärung?", ["aufklaerung"], [
      q("Wann erschien Kants Aufklärungsaufsatz?", ["1701", "1756", "1784", "1763"], 2, "Mit dem Motto Sapere aude."),
      q("Was bedeutet Sapere aude?", ["Nur gehorchen", "Wage es, dich deines eigenen Verstandes zu bedienen", "Nur Krieg", "Nur beten"], 1, "Motto der Aufklärung."),
      q("Wie definiert Kant Aufklärung?", ["Als bloßes Hofzeremoniell", "Als Ausgang aus selbstverschuldeter Unmündigkeit", "Als nur Steuerreform", "Als nur Heeresdrill"], 1, "Aufsatz 1784."),
    ]),
    step("weiter", "Ausblick", ["weiter"], [
      q("Zu welchem Parent-Artikel gehört Kant?", ["Westfälischer Friede", "Deutsche Aufklärung", "Siebenjähriger Krieg", "Luther"], 1, "Vertiefung Folge 6."),
    ]),
  ],
};

export function withCheckpoints(article) {
  const checkpoints = article.checkpoints?.length ? article.checkpoints : SEASON_05_CHECKPOINTS[article.id];
  if (!checkpoints?.length) return article;
  return {
    ...article,
    checkpoints,
    questions: checkpoints.flatMap((item) => item.questions),
  };
}
