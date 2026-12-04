import { q } from "@/data/helpers";

/** SEO long-form article: Ermächtigungsgesetz (Saison 09 / Folge 1 Vertiefung) */
export const ARTICLE_ERMAECHTIGUNGSGESETZ = {
  id: "ermaechtigungsgesetz",
  episode: "e09-1",
  parent: "machtuebertragung-1933",
  title: "Ermächtigungsgesetz",
  headline: "23. März 1933 und das Ende der parlamentarischen Gesetzgebung",
  summary:
    "Das Ermächtigungsgesetz vom 23. März 1933 übertrug der Reichsregierung die Befugnis, Gesetze ohne Reichstag zu erlassen. Es war ein zentraler Schritt zur NS-Diktatur.",
  seo: {
    title: "Ermächtigungsgesetz 1933 | Deutsche Eroberung",
    description:
      "Was das Ermächtigungsgesetz vom 23. März 1933 bedeutete – faktische Kernfakten zur Ausschaltung des Parlaments.",
    image: "/articles/ermaechtigungsgesetz/hero.svg",
    published: "2026-12-04",
    updated: "2026-12-04",
  },
  answer: {
    heading: "Was war das Ermächtigungsgesetz?",
    text:
      "Am 23. März 1933 beschloss der Reichstag das Ermächtigungsgesetz. Es erlaubte der Reichsregierung, Gesetze ohne Zustimmung des Parlaments zu erlassen. Damit war die Gewaltenteilung der Weimarer Verfassung faktisch beendet; die Diktatur erhielt eine gesetzliche Fassade.",
  },
  takeaways: [
    "Datum: 23. März 1933.",
    "Inhalt: Regierung darf Gesetze ohne Reichstag erlassen.",
    "Abstimmung unter Druck und Einschüchterung.",
    "SPD stimmte dagegen; KPD-Abgeordnete waren bereits verfolgt/ausgeschaltet.",
    "Zentrale Stufe zur NS-Diktatur.",
  ],
  glossary: [
    { term: "Ermächtigungsgesetz", text: "Gesetz vom 23. März 1933 mit weitreichender Gesetzgebungsvollmacht für die Regierung." },
    { term: "Gewaltenteilung", text: "Trennung von Legislative, Exekutive und Judikative; hier ausgehebelt." },
    { term: "Reichstag", text: "Parlament des Deutschen Reiches; nach 1933 entmachtet." },
    { term: "Gleichschaltung", text: "Gleichzeitige Unterwerfung von Staat und Gesellschaft unter die NSDAP." },
  ],
  promo: {
    products: ["chronistin-tee", "reichskarte-hoodie", "banner-poster", "kaiser-tasse"],
  },
  blocks: [
    {
      type: "p",
      text: "Das **Ermächtigungsgesetz** ist ein Schlüsselgesetz der Machtübernahme: Es ersetzt parlamentarische Kontrolle durch die **Gesetzgebungsvollmacht der Regierung**.",
    },
    {
      type: "p",
      text: "Vertiefung zu [Machtübertragung 1933](/spiel/epoche/epoche-09/artikel/machtuebertragung-1933).",
    },
    { type: "h2", id: "steckbrief", text: "Steckbrief: Ermächtigungsgesetz" },
    {
      type: "table",
      caption: "Daten fürs Quiz",
      headers: ["Feld", "Angabe"],
      rows: [
        ["Datum", "23. März 1933"],
        ["Ort", "Krolloper (Berlin)"],
        ["Kern", "Gesetze ohne Reichstag"],
        ["Opposition", "SPD dagegen; KPD ausgeschaltet"],
        ["Wirkung", "Ende der Gewaltenteilung"],
        ["Kontext", "Nach Reichstagsbrandverordnung"],
      ],
    },
    {
      type: "p",
      text: "Die Abstimmung fand unter **Druck und Einschüchterung** statt. Das ändert nichts daran, dass das Gesetz ein **politischer Bruch** mit der Demokratie war.",
    },
    { type: "h2", id: "inhalt", text: "Inhalt und Wirkung" },
    {
      type: "p",
      text: "Das Gesetz ermächtigte die **Reichsregierung**, Gesetze zu erlassen – auch solche, die von der Verfassung abweichen konnten. Das Parlament verlor seine Kernfunktion.",
    },
    {
      type: "p",
      text: "Damit entstand eine **diktatorische Rechtsordnung**: Unrecht konnte in Gesetzesform gekleidet werden. Historisch ist das ein klassisches Beispiel für die Zerstörung der Demokratie von innen.",
    },
    { type: "h2", id: "abstimmung", text: "Abstimmung unter Druck" },
    {
      type: "p",
      text: "Die Sitzung fand in der **Krolloper** statt. Kommunistische Abgeordnete waren bereits verhaftet oder flohen. Die **SPD** stimmte als einzige Fraktion geschlossen dagegen.",
    },
    {
      type: "p",
      text: "Zentrum und andere bürgerliche Parteien stimmten zu – unter Druck und mit der Illusion, Kontrolle behalten zu können. Das war eine **politische Fehlkalkulation** mit verheerenden Folgen.",
    },
    { type: "h2", id: "weiter", text: "Ausblick" },
    {
      type: "p",
      text: "Mit dem Ermächtigungsgesetz war der Weg zur **Gleichschaltung** und zur offenen Diktatur frei. Folge 2 behandelt Terror und die Ausschaltung der Opposition.",
    },
  ],
  faq: [
    { q: "Wann wurde das Ermächtigungsgesetz beschlossen?", a: "Am 23. März 1933." },
    { q: "Was erlaubte es der Regierung?", a: "Gesetze ohne Zustimmung des Reichstags zu erlassen." },
    { q: "Wer stimmte dagegen?", a: "Die SPD; kommunistische Abgeordnete waren bereits ausgeschaltet." },
    { q: "Warum ist das Gesetz zentral?", a: "Es beendete faktisch die parlamentarische Demokratie." },
  ],
  sources: [
    "Bracher, K. D.: Die deutsche Diktatur, 1969",
    "Evans, R. J.: Das Dritte Reich, Bd. 1, 2004",
    "Deutsche Eroberung Lexikon: Saison 09 / Ermächtigungsgesetz",
  ],
  questions: [
    q("Wann wurde das Ermächtigungsgesetz beschlossen?", ["1919", "23. März 1933", "1939", "1945"], 1, "Schlüsselgesetz der Machtübernahme."),
    q("Was erlaubte das Ermächtigungsgesetz der Regierung?", ["Nur Schulferien", "Gesetze ohne Reichstag zu erlassen", "Nur die Hanse", "Nur den Euro"], 1, "Aushebelung des Parlaments."),
    q("Wo tagte der Reichstag bei der Abstimmung?", ["Nur in Weimar", "In der Krolloper (Berlin)", "Nur in Versailles", "Nur in London"], 1, "Nach dem Reichstagsbrand."),
    q("Welche Fraktion stimmte geschlossen dagegen?", ["Nur die NSDAP", "Die SPD", "Nur die DNVP allein ohne Druck", "Nur der Adel ohne Partei"], 1, "Demokratische Opposition."),
    q("Was war mit den KPD-Abgeordneten?", ["Sie regierten mit", "Sie waren bereits verfolgt bzw. ausgeschaltet", "Sie gründeten nur die Hanse", "Sie führten den Euro ein"], 1, "Nach Reichstagsbrandverordnung."),
    q("Was wurde durch das Gesetz faktisch beendet?", ["Nur der Kirchenbau", "Die parlamentarische Gewaltenteilung", "Nur der Wiener Kongress", "Nur 1848"], 1, "Demokratiezerstörung."),
    q("Zu welchem Parent-Thema gehört dieser Artikel?", ["Nur Goldene Zwanziger", "Machtübertragung 1933", "Nur Bandkeramik", "Nur 1815"], 1, "Vertiefung Folge 1."),
    q("Wie ist das Gesetz historisch einzuordnen?", ["Als neutrales Wetterphänomen", "Als zentralen Schritt zur NS-Diktatur", "Als Schulgesetz ohne Politik", "Als Hanseprivileg"], 1, "Kritische Bewertung."),
  ],
  body: [
    "Am 23. März 1933 beschloss der Reichstag das Ermächtigungsgesetz.",
    "Die Regierung konnte fortan ohne Parlament Gesetze erlassen – Ende der Gewaltenteilung.",
  ],
};
