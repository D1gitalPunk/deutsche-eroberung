import { q } from "@/data/helpers";

/** SEO long-form article: Bonifatius (Saison 01 / Folge 2) */
export const ARTICLE_BONIFATIUS = {
  id: "bonifatius",
  episode: "e01-2",
  parent: null,
  title: "Bonifatius – „Apostel der Deutschen“",
  headline: "Bonifatius: Donareiche, Fulda und der Apostel der Deutschen",
  summary:
    "Der angelsächsische Mönch Bonifatius missionierte in Hessen und Thüringen, ließ 723 bei Geismar die Donareiche fällen, förderte 744 die Gründung Fuldas und wurde 754 in Friesland erschlagen. Sein Grab liegt in Fulda.",
  seo: {
    title: "Bonifatius: Donareiche 723, Fulda 744 | Deutsche Eroberung",
    description:
      "Bonifatius – Apostel der Deutschen: Mission in Hessen und Thueringen, Faellung der Donareiche 723 bei Geismar, Kloster Fulda 744, Tod 754 in Friesland.",
    image: "/articles/bonifatius/hero.jpg",
    published: "2026-12-03",
    updated: "2026-12-05",
  },
  takeaways: [
    "Bonifatius war ein angelsächsischer Mönch und gilt als „Apostel der Deutschen“.",
    "Er missionierte vor allem in Hessen und Thüringen und organisierte Bistümer.",
    "723 ließ er bei Geismar die dem Gott Donar geweihte Eiche fällen.",
    "744 wurde das Kloster Fulda gegründet; dort liegt sein Grab.",
    "754 wurde er in Friesland erschlagen.",
  ],
  glossary: [
    { term: "Bonifatius", text: "Angelsächsischer Missionar und Kirchenorganisator († 754); Beiname „Apostel der Deutschen“." },
    { term: "Donareiche", text: "Dem Gott Donar geweihte Eiche bei Geismar; 723 von Bonifatius gefällt – symbolischer Akt gegen den alten Kult." },
    { term: "Geismar", text: "Ort der Donareichen-Faellung (723), im Raum Fritzlar/Hessen." },
    { term: "Fulda", text: "Klostergründung 744; geistiges Zentrum; Grab des Bonifatius." },
  ],
  promo: {
    products: ["chronistin-tee", "lexikon-tote", "banner-poster", "feldzug-cap"],
  },
  blocks: [
    {
      type: "figure",
      src: "/articles/bonifatius/hero.jpg",
      alt: "Bonifatius als Missionar mit Kreuz und Buch in einem hessischen Wald",
      width: 1200,
      height: 675,
      caption: "Mission zwischen Waldkult und Bischofssitz.",
      credit: "Illustration · Deutsche Eroberung",
    },
    {
      type: "p",
      text: "Während [Karl Martell](/spiel/epoche/epoche-01/artikel/hausmeier) die weltliche Macht der Hausmeier festigt, baut jemand anderes die Kirche im Osten um: **Bonifatius**. Angelsächsischer Mönch. Organisator. Märtyrer. Später genannt: **Apostel der Deutschen**.",
    },
    {
      type: "p",
      text: "Dieser Artikel steht in Folge 2 der [Saison Frankenreich & Karolinger](/spiel/epoche/epoche-01) neben Hausmeier und [Pippin](/spiel/epoche/epoche-01/artikel/pippin): ohne kirchliche Infrastruktur keine stabile Herrschaft über Hessen, Thüringen und angrenzende Räume.",
    },
    {
      type: "p",
      text: "Drei Bilder merken: **Donareiche 723**, **Fulda 744**, **Tod in Friesland 754**. Der Rest ordnet sich darum.",
    },
    { type: "h2", id: "steckbrief", text: "Steckbrief: Bonifatius" },
    {
      type: "table",
      caption: "Quiz-Fakten auf einen Blick",
      headers: ["Feld", "Angabe"],
      rows: [
        ["Herkunft", "Angelsachsischer Mönch"],
        ["Beiname", "Apostel der Deutschen"],
        ["Räume", "vor allem Hessen und Thueringen"],
        ["723", "Faellung der Donareiche bei Geismar"],
        ["744", "Foerderung der Gruendung des Klosters Fulda"],
        ["754", "Erschlagen in Friesland"],
        ["Grab", "Fulda"],
      ],
    },
    {
      type: "p",
      text: "Der Beiname ist Programm und Propaganda zugleich: Er bündelt Mission, Bistumsgründung und Romtreue zu einer Figur, an der sich später deutsche Kirchengeschichte festmacht.",
    },
    { type: "h2", id: "mission", text: "Mission und Kirchenorganisation" },
    {
      type: "p",
      text: "Bonifatius kommt aus der angelsächsischen Kirche – eng an Rom gebunden – und arbeitet im fränkischen Einflussgebiet. Er predigt, tauft, setzt Bischöfe ein und knüpft Strukturen, die länger halten als ein Feldzug.",
    },
    {
      type: "p",
      text: "Hessen und Thüringen sind Kernräume seiner Arbeit. Dort treffen alte Kultpraxis, lokale Herrschaft und fränkischer Anspruch aufeinander. Mission ist hier immer auch Politik: Wer die Kirche organisiert, sortiert Loyalitäten.",
    },
    {
      type: "p",
      text: "Quiz-Kern: Beiname = **Apostel der Deutschen**. Räume = **Hessen und Thueringen**. Nicht verwechseln mit Remigius (Taufe Chlodwigs) oder Bonifatius als „nur Prediger ohne Organisation“.",
    },
    {
      type: "callout",
      title: "Rom und Regel",
      text: "Bonifatius sucht päpstliche Legitimation und benediktinische Ordnung. Das unterscheidet seine Mission von rein lokalen Bekehrungsgeschichten – und macht Fulda spaeter so wirksam.",
    },
    { type: "h2", id: "geismar", text: "723: Die Donareiche bei Geismar" },
    {
      type: "figure",
      src: "/articles/bonifatius/geismar.jpg",
      alt: "Fällung der Donareiche bei Geismar 723 unter Bonifatius",
      width: 1200,
      height: 675,
      caption: "723 Geismar: Die dem Gott Donar geweihte Eiche fällt – ein öffentlicher Bruch mit dem alten Kult.",
      credit: "Illustration · Deutsche Eroberung · keine historische Aufnahme",
    },
    {
      type: "p",
      text: "**723** lässt Bonifatius bei **Geismar** die **Donareiche** fällen – dem Gott **Donar** geweiht. Der Akt ist Theater und Theologie: Wenn der Baum fällt und niemand vom Himmel bestraft wird, bricht die Aura des Kultorts.",
    },
    {
      type: "p",
      text: "Quellen erzählen den Stoff dramatisch (Willibalds Vita). Für Schule und Quiz reicht die harte Kante: Jahr **723**, Ort **Geismar**, Objekt **Donareiche**, Akteur **Bonifatius**.",
    },
    {
      type: "p",
      text: "Nicht verwechseln mit der **Irminsul** (Sachsenkriege unter Karl dem Großen, 772). Andere Zeit, anderer Raum, anderes Heiligtum.",
    },
    { type: "h2", id: "fulda", text: "744: Fulda – Kloster und Grab" },
    {
      type: "figure",
      src: "/articles/bonifatius/fulda.jpg",
      alt: "Gründung des Klosters Fulda 744 mit Mönchen und Abteikirche im Bau",
      width: 1200,
      height: 675,
      caption: "744: Fulda wird gegründet – später Grab und geistiges Zentrum.",
      credit: "Illustration · Deutsche Eroberung",
    },
    {
      type: "p",
      text: "**744** fördert Bonifatius die Gründung des Klosters **Fulda**. Aus dem Konvent wird eines der wichtigsten geistigen Zentren des Frankenreichs – Schule, Liturgie, Schriftkultur, Besitz.",
    },
    {
      type: "p",
      text: "Nach seinem Tod kommt sein **Grab** nach Fulda. Der Ort bindet Erinnerung: Missionar, Märtyrer, Klosterheiliger. Wer Fulda sagt, sagt oft auch Bonifatius.",
    },
    {
      type: "p",
      text: "Quiz-Fallen: Fulda ≠ Lorsch allein, und 744 ≠ 754. Gründung und Tod sind zwei Jahreszahlen.",
    },
    { type: "h2", id: "tod", text: "754: Tod in Friesland" },
    {
      type: "p",
      text: "**754** wird Bonifatius in **Friesland** erschlagen – auf einer weiteren Missionsreise. Der gewaltsame Tod macht ihn zum Märtyrer und verstärkt den Kult um sein Grab in Fulda.",
    },
    {
      type: "p",
      text: "Damit schließt sich der Bogen: Organisation zu Lebzeiten, Heiligkeit im Tod, Institution Fulda als Speicher.",
    },
    { type: "h2", id: "karolinger", text: "Warum das zu den Karolingern passt" },
    {
      type: "p",
      text: "Hausmeier brauchen eine Kirche, die mitzieht. Bonifatius liefert Romnähe und Bistumsnetz. Pippin und später Karl erben nicht nur Schwerter – sie erben eine kirchliche Landkarte.",
    },
    {
      type: "p",
      text: "Drei Punkte zum Mitnehmen: Erstens – Apostel der Deutschen, Mission in Hessen/Thueringen. Zweitens – Donareiche 723 bei Geismar. Drittens – Fulda 744, Tod 754, Grab in Fulda. Dann: Wissen beweisen.",
    },
    {
      type: "p",
      text: "Bereit fürs Quiz? Die Fragen prüfen Beiname, Eiche, Fulda und Friesland – und trennen Bonifatius von Remigius und von der Irminsul.",
    },
  ],
  faq: [
    {
      q: "Wer war Bonifatius?",
      a: "Ein angelsächsischer Mönch, Missionar und Kirchenorganisator; genannt „Apostel der Deutschen“.",
    },
    {
      q: "Welchen Beinamen trägt Bonifatius?",
      a: "Apostel der Deutschen.",
    },
    {
      q: "Wo missionierte er vor allem?",
      a: "In Hessen und Thüringen.",
    },
    {
      q: "Was ließ Bonifatius 723 bei Geismar fällen?",
      a: "Die Donareiche – dem Gott Donar geweiht.",
    },
    {
      q: "Welches Kloster wurde 744 gegründet und birgt sein Grab?",
      a: "Fulda.",
    },
    {
      q: "Wann und wo starb Bonifatius?",
      a: "754 in Friesland; er wurde erschlagen.",
    },
    {
      q: "Wie hängt Bonifatius mit den Karolingern zusammen?",
      a: "Seine Kirchenorganisation stützte die fränkische Herrschaft im Osten; Pippin und Karl nutzten dieses Netz.",
    },
  ],
  sources: [
    "Willibald, Vita Bonifatii",
    "Padberg, L. v.: Bonifatius, 2003",
    "Überblicksdarstellungen zu Mission und Kloster Fulda",
    "Deutsche Eroberung Lexikon: Saison 01 / Folge 2",
  ],
  questions: [
    q("Welchen Beinamen trägt Bonifatius?", ["Apostel der Deutschen", "Hammer Gottes", "Vater Europas", "Loewe von Fulda"], 0, "Er organisierte die Kirche in weiten Teilen Germaniens."),
    q("Was ließ Bonifatius 723 bei Geismar fällen?", ["Eine Linde", "Die Donareiche", "Die Irminsul", "Einen Maibaum"], 1, "Ein symbolischer Akt gegen den alten Glauben."),
    q("Welches Kloster wurde 744 gegründet und birgt sein Grab?", ["Lorsch", "Fulda", "Reichenau", "St. Gallen"], 1, "Fulda wurde zu einem geistigen Zentrum."),
    q("Woher stammte Bonifatius?", ["Aus Rom", "Aus dem Angelsaechsischen", "Aus Byzanz", "Aus Skandinavien"], 1, "Angelsächsischer Mönch."),
    q("In welchen Räumen missionierte er vor allem?", ["Nur in Italien", "Hessen und Thueringen", "Nur in Spanien", "Nur in England"], 1, "Kernräume seiner Arbeit."),
    q("Wann wurde Bonifatius in Friesland erschlagen?", ["723", "744", "754", "800"], 2, "Auf einer Missionsreise."),
    q("Wo liegt das Grab des Bonifatius?", ["Reims", "Fulda", "Aachen", "Rom"], 1, "Im von ihm geförderten Kloster."),
    q("Was war die Donareiche?", ["Ein roemisches Forum", "Ein dem Gott Donar geweihter Baum bei Geismar", "Eine Sachsenburg", "Ein Karolingerpalast"], 1, "Gefällt 723."),
  ],
  body: [
    "Der angelsächsische Mönch Bonifatius missionierte in Hessen und Thüringen. 723 ließ er bei Geismar die dem Gott Donar geweihte Eiche fällen.",
    "Er gründete Bistümer und förderte 744 die Gründung des Klosters Fulda. 754 wurde er in Friesland erschlagen; sein Grab liegt in Fulda.",
  ],
};
