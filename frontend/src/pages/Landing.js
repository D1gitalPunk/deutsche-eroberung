import { Link } from "react-router-dom";
import { Play, Heart, Flame, BookOpen, Swords, Trophy, ChevronRight, ScrollText, Shield, ShoppingBag } from "lucide-react";
import heroImg from "@/assets/landing-hero.jpg";
import mapImg from "@/assets/map.jpg";
import { ERAS } from "@/data/eras";
import { SEASON_STYLE, RANKS, levelsFor } from "@/lib/game";
import { RankEmblem } from "@/components/Rank";
import { SHOP_CATALOG, formatMoney } from "@/data/shop-catalog";
import { SHOP_ENABLED } from "@/lib/features";
import { SiteFooter, SiteLogo } from "@/components/site/brand";

const totalLevels = ERAS.reduce((n, e) => n + levelsFor(e).length, 0);
const totalQuestions = ERAS.reduce((n, e) => n + e.quests.reduce((m, x) => m + x.questions.length, 0), 0);
const totalArticles = ERAS.reduce((n, e) => n + e.articles.length, 0);

const PlayButton = ({ children = "Kostenlos spielen", className = "", testId = "landing-play" }) => (
  <Link to="/registrieren?next=%2Fspiel" data-testid={testId} className={`btn3d inline-flex items-center justify-center gap-2 bg-[#4F7A3A] [--edge:#34522A] text-white px-8 py-4 text-lg ${className}`}>
    <Play className="w-5 h-5 fill-white" />{children}
  </Link>
);

const SectionHead = ({ kicker, title, sub }) => (
  <div className="text-center max-w-2xl mx-auto">
    <p className="text-xs font-extrabold uppercase tracking-[0.25em] text-[#8A2F2F]">{kicker}</p>
    <h2 className="font-display font-extrabold text-3xl sm:text-4xl mt-2">{title}</h2>
    {sub && <p className="font-semibold text-[#6B5A45] mt-3">{sub}</p>}
  </div>
);

export default function Landing() {
  return (
    <div className="min-h-screen bg-[#F0E5C9] text-[#2A1E14]">
      {/* Hero */}
      <section className="relative overflow-hidden">
        <img src={heroImg} alt="Gemaltes Tal mit Burg, Dorf und Kathedrale im Morgenlicht" className="absolute inset-0 w-full h-full object-cover" />
        <div className="absolute inset-0 bg-gradient-to-b from-[#1A110A]/70 via-[#1A110A]/10 to-[#1A110A]/75" />
        <header className="relative z-10 max-w-6xl mx-auto px-4 sm:px-6 pt-5 flex items-center justify-between gap-4">
          <SiteLogo testId="landing-logo" />
          <nav className="hidden md:flex items-center gap-6 font-extrabold text-sm text-[#F6ECD2]">
            <a href="#spiel" className="hover:text-[#E8C46A]">Das Spiel</a>
            <a href="#epochen" className="hover:text-[#E8C46A]">Epochen</a>
            {SHOP_ENABLED ? <a href="#shop" className="hover:text-[#E8C46A]">Shop</a> : null}
            <a href="#raenge" className="hover:text-[#E8C46A]">Ränge</a>
            <a href="#faq" className="hover:text-[#E8C46A]">FAQ</a>
          </nav>
          <div className="flex items-center gap-2">
            <Link to="/anmelden?next=%2Fspiel" className="hidden sm:inline text-sm font-extrabold text-[#F6ECD2] hover:text-[#E8C46A]">Anmelden</Link>
            {SHOP_ENABLED ? (
              <Link to="/shop" data-testid="landing-nav-shop" className="hidden sm:inline-flex items-center gap-1.5 rounded-md border-2 border-[#E8C46A]/50 px-3 py-2 text-sm font-extrabold text-[#F6ECD2] hover:bg-[#2A1E14]/40">
                <ShoppingBag className="w-4 h-4" /> Shop
              </Link>
            ) : null}
            <Link to="/registrieren?next=%2Fspiel" data-testid="landing-nav-play" className="btn3d bg-[#8A2F2F] [--edge:#5E1E1E] text-white px-5 py-2.5 text-sm">Spielen</Link>
          </div>
        </header>

        <div className="relative z-10 max-w-6xl mx-auto px-4 sm:px-6 pt-14 sm:pt-20 pb-40 text-center text-[#F6ECD2]">
          <p className="text-[11px] sm:text-xs font-extrabold uppercase tracking-[0.3em] text-[#E8C46A]">Kostenloses Browser-Spiel · Deutsche Geschichte</p>
          <h1 className="font-display font-black text-5xl sm:text-7xl leading-[0.95] mt-4 drop-shadow-[0_4px_0_rgba(20,12,6,.55)]">
            DEUTSCHE<br /><span className="text-[#E8C46A]">EROBERUNG</span>
          </h1>
          <p className="max-w-xl mx-auto mt-5 font-semibold text-base sm:text-lg text-[#F6ECD2]/95">
            Erobere dich Folge für Folge durch über 2.000 Jahre Geschichte – vom Neandertaler bis zur Wiedervereinigung. Mit Herzen, Combos, Truhen und der Chronistin an deiner Seite.
          </p>
        </div>

        {/* Play card overlapping hero */}
        <div className="relative z-20 max-w-3xl mx-auto px-4 sm:px-6 -mt-32 pb-4">
          <div className="card-game relative overflow-visible p-6 sm:p-8" data-testid="landing-play-card">
            <img src="/guide/happy.png" alt="Die Chronistin, deine Begleiterin im Spiel" className="hidden sm:block absolute -left-10 -bottom-2 h-44 select-none drop-shadow-[0_8px_12px_rgba(42,30,20,.4)]" style={{ WebkitMaskImage: "linear-gradient(to bottom, #000 80%, transparent)", maskImage: "linear-gradient(to bottom, #000 80%, transparent)" }} />
            <div className="sm:pl-32 text-center sm:text-left">
              <p className="text-xs font-extrabold uppercase tracking-[0.25em] text-[#8A2F2F]">Free to play</p>
              <h2 className="font-display font-extrabold text-2xl sm:text-3xl mt-1">Kostenloses Konto – dann Feldzug</h2>
              <p className="font-semibold text-[#6B5A45] mt-2">Das Spiel bleibt kostenlos. Zum Spielen legst du einmal ein kostenloses Konto an. Danach wählst du eine Saison, liest im Lexikon oder springst ins Quiz.</p>
              <div className="flex flex-wrap gap-3 mt-5 justify-center sm:justify-start">
                <PlayButton />
                <Link to="/anmelden?next=%2Fspiel" className="btn3d plain inline-flex items-center gap-2 bg-[#F5EAD0] text-[#6B5A45] px-6 py-4">Schon Konto? Anmelden</Link>
              </div>
            </div>
          </div>
          <dl className="grid grid-cols-2 sm:grid-cols-4 gap-3 mt-5 text-center" data-testid="landing-stats">
            {[["12", "Epochen"], [String(totalLevels), "Spielbare Level"], [`${totalQuestions}+`, "Fragen"], [`${totalArticles}`, "Lexikon-Artikel"]].map(([v, l]) => (
              <div key={l} className="plaque rounded-xl bg-[#2A1E14] text-[#F6ECD2] py-3 px-2">
                <dt className="sr-only">{l}</dt>
                <dd className="font-display font-extrabold text-2xl text-[#E8C46A]">{v}</dd>
                <dd className="text-[11px] font-extrabold uppercase tracking-widest opacity-80">{l}</dd>
              </div>
            ))}
          </dl>
        </div>
      </section>

      {/* How it plays */}
      <section id="spiel" className="max-w-6xl mx-auto px-4 sm:px-6 py-16 scroll-mt-10">
        <SectionHead kicker="Das Spiel" title="Lernen wie ein Feldzug" sub="Jede Saison ist ein Pfad aus Leveln. Bestehe ein Quiz, sammle Sterne und schalte die nächste Folge frei – bis die ganze Saison auf der Reichskarte in deiner Bannerfarbe leuchtet." />
        <div className="grid sm:grid-cols-3 gap-5 mt-10">
          {[
            { Icon: Heart, color: "#9E2F2A", title: "3 Herzen, 20 Sekunden", text: "Jede Frage läuft gegen die Uhr. Falsche Antworten kosten ein Herz – Combos und schnelle Antworten bringen Bonus-XP." },
            { Icon: BookOpen, color: "#2F5D8A", title: "Erst lesen, dann siegen", text: "Kurze Lexikon-Artikel mit Quellen bereiten dich auf jedes Level vor und geben +10 XP. Die Chronistin gibt dir vorher einen Tipp." },
            { Icon: Trophy, color: "#B8862A", title: "Truhen, Karten & Duelle", text: "Für Saisonsiege, Tagesmissionen und Serien gibt es Schatztruhen mit Geschichtskarten. Im Duell trittst du gegen simulierte Gegner an." },
          ].map(({ Icon, color, title, text }) => (
            <article key={title} className="card-game p-6">
              <span className="w-12 h-12 rounded-lg flex items-center justify-center border-2 border-[#2A1E14]/50" style={{ background: color }}><Icon className="w-6 h-6 text-white" /></span>
              <h3 className="font-display font-extrabold text-xl mt-4">{title}</h3>
              <p className="font-semibold text-[#6B5A45] mt-2">{text}</p>
            </article>
          ))}
        </div>
        <ol className="grid sm:grid-cols-4 gap-4 mt-8">
          {["Saison auf der Reichskarte wählen", "Folge öffnen, optional Artikel lesen", "Quiz mit Herzen & Combo bestehen", "Sterne, XP und Truhen sammeln"].map((s, i) => (
            <li key={s} className="flex gap-3 items-start rounded-xl border-2 border-[#B89B6A] bg-[#F6ECD2] p-4">
              <span className="font-display font-black text-2xl text-[#8A2F2F]">{i + 1}</span>
              <span className="font-bold text-sm pt-1">{s}</span>
            </li>
          ))}
        </ol>
      </section>

      {/* Epochs */}
      <section id="epochen" className="wood py-16 scroll-mt-10">
        <div className="max-w-6xl mx-auto px-4 sm:px-6">
          <div className="text-center max-w-2xl mx-auto text-[#F6ECD2]">
            <p className="text-xs font-extrabold uppercase tracking-[0.25em] text-[#E8C46A]">12 Saisons</p>
            <h2 className="font-display font-extrabold text-3xl sm:text-4xl mt-2">Von der Steinzeit bis heute</h2>
            <p className="font-semibold text-[#D9C7A0] mt-3">Vier Saisons sind bereits voll spielbar, weitere folgen. Die NS-Zeit wird faktisch, quellenbasiert und kritisch behandelt.</p>
          </div>
          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-5 mt-10">
            {ERAS.map((era) => {
              const levels = levelsFor(era);
              const s = SEASON_STYLE[era.num];
              return (
                <article key={era.id} className="rounded-xl overflow-hidden border-2 border-[#8A6A3C] bg-[#F6ECD2] shadow-[0_10px_24px_-10px_rgba(0,0,0,.6)] hover:-translate-y-1 transition-transform" data-testid={`landing-era-${era.id}`}>
                  <div className="relative h-36">
                    <img src={era.image} alt="" className="w-full h-full object-cover" loading="lazy" />
                    <span className="absolute top-3 left-3 rounded px-2 py-1 text-[11px] font-extrabold uppercase tracking-widest text-white" style={{ background: s.c }}>Saison {era.num}</span>
                    <span className={`absolute top-3 right-3 rounded px-2 py-1 text-[11px] font-extrabold uppercase tracking-widest ${levels.length ? "bg-[#4F7A3A] text-white" : "bg-[#2A1E14]/85 text-[#D9C7A0]"}`}>{levels.length ? `${levels.length} Level` : "Demnächst"}</span>
                  </div>
                  <div className="p-5">
                    <p className="text-[11px] font-extrabold uppercase tracking-widest text-[#8F7C62]">{era.period}</p>
                    <h3 className="font-display font-extrabold text-xl leading-tight mt-1">{era.title}</h3>
                    <p className="text-sm font-semibold text-[#6B5A45] mt-2 line-clamp-2">{era.focus}</p>
                    <Link to={`/spiel/epoche/${era.id}`} className="inline-flex items-center gap-1 font-extrabold text-sm mt-4" style={{ color: s.d }}>
                      {levels.length ? "Saison öffnen" : "Überblick ansehen"}<ChevronRight className="w-4 h-4" />
                    </Link>
                  </div>
                </article>
              );
            })}
          </div>
        </div>
      </section>

      {/* Map + ranks */}
      <section className="max-w-6xl mx-auto px-4 sm:px-6 py-16 grid lg:grid-cols-2 gap-10 items-center">
        <div className="map-bg p-3">
          <img src={mapImg} alt="Handgezeichnete Karte Deutschlands als Spielbrett" className="rounded-lg w-full" loading="lazy" />
        </div>
        <div>
          <p className="text-xs font-extrabold uppercase tracking-[0.25em] text-[#8A2F2F]">Reichskarte</p>
          <h2 className="font-display font-extrabold text-3xl sm:text-4xl mt-2">Deine Eroberungen auf einen Blick</h2>
          <p className="font-semibold text-[#6B5A45] mt-3">Jede eroberte Saison färbt ihr Territorium auf der Karte in deiner Bannerfarbe – wählbar von Karmesin bis Königsblau. Dazu kommen Tagesmissionen, eine Spielserie mit Flammen-Zähler und Serien-Schutz.</p>
          <ul className="mt-5 space-y-3 font-bold">
            {[[Flame, "Tages- und Serienziele mit Truhen-Belohnung"], [Swords, "Duelle gegen Lena, Max, Theophanu & den Kaiser-Bot"], [ScrollText, "18 sammelbare Geschichtskarten im Profil"]].map(([Icon, t]) => (
              <li key={t} className="flex items-center gap-3"><span className="w-9 h-9 rounded-md bg-[#2A1E14] flex items-center justify-center shrink-0"><Icon className="w-5 h-5 text-[#E8C46A]" /></span>{t}</li>
            ))}
          </ul>
          <PlayButton className="mt-7" testId="landing-play-map" />
        </div>
      </section>

      {/* Merch / Printful webshop teaser — hidden until SHOP_ENABLED */}
      {SHOP_ENABLED ? (
        <section id="shop" className="max-w-6xl mx-auto px-4 sm:px-6 pb-16 scroll-mt-10">
          <SectionHead
            kicker="Webshop"
            title="Merch für den Feldzug"
            sub="On-demand über Printful: Shirts, Hoodies, Poster und mehr – frisch gedruckt nach Bestellung. Kein Lager, voller Feldzugs-Stil."
          />
          <div className="mt-10 grid grid-cols-2 gap-4 md:grid-cols-4 md:gap-5" data-testid="landing-shop">
            {SHOP_CATALOG.slice(0, 4).map((p) => (
              <Link
                key={p.id}
                to={`/shop/${p.slug}`}
                className="group overflow-hidden rounded-2xl border border-[#D4C4A0] bg-[#FBF6E8] shadow-[0_8px_24px_-16px_rgba(42,30,20,.4)] transition-transform hover:-translate-y-1"
              >
                <div className="aspect-[4/5] overflow-hidden bg-[#E8DCC0]">
                  <img src={p.image} alt={p.name} className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-[1.04]" loading="lazy" />
                </div>
                <div className="p-3 sm:p-4">
                  <p className="font-display font-extrabold leading-tight">{p.name}</p>
                  <p className="mt-1 text-sm font-extrabold text-[#8A2F2F]">ab {formatMoney(p.fromPrice, p.currency)}</p>
                </div>
              </Link>
            ))}
          </div>
          <div className="mt-8 flex flex-wrap justify-center gap-3">
            <Link to="/shop" data-testid="landing-shop-cta" className="btn3d inline-flex items-center gap-2 bg-[#8A2F2F] [--edge:#5E1E1E] px-7 py-3.5 text-white">
              <ShoppingBag className="w-5 h-5" /> Zum Webshop
            </Link>
            <Link to="/spiel/shop" className="btn3d plain inline-flex items-center gap-2 bg-[#F5EAD0] px-7 py-3.5 text-[#6B5A45]">
              Shop im Spiel öffnen
            </Link>
          </div>
        </section>
      ) : null}

      <section id="raenge" className="max-w-6xl mx-auto px-4 sm:px-6 pb-16 scroll-mt-10">
        <SectionHead kicker="Ränge" title="Vom Knecht zum Kaiser" sub="Jede richtige Antwort bringt XP. Steig durch zehn Ränge auf – mit Rangaufstiegs-Feier, Abzeichen und wachsender Trophäensammlung." />
        <div className="flex flex-wrap justify-center gap-4 mt-10" data-testid="landing-ranks">
          {RANKS.map((r, i) => (
            <div key={r.name} className="card-game w-36 p-4 text-center">
              <div className="flex justify-center"><RankEmblem index={i} size={52} /></div>
              <p className="font-display font-extrabold mt-2">{r.name}</p>
              <p className="text-xs font-bold text-[#8F7C62]">ab {r.xp.toLocaleString("de-DE")} XP</p>
            </div>
          ))}
        </div>
      </section>

      {/* FAQ */}
      <section id="faq" className="max-w-3xl mx-auto px-4 sm:px-6 pb-16 scroll-mt-10">
        <SectionHead kicker="FAQ" title="Häufige Fragen" />
        <div className="space-y-3 mt-8">
          {[
            ["Kostet Deutsche Eroberung etwas?", "Nein. Das Spiel ist free-to-play. Du brauchst nur ein kostenloses Konto – keine Zahlung, keine Installation."],
            ["Warum muss ich mich registrieren?", "Damit dein Feldzug einem Konto gehört. Startseite und Lexikon-Artikel kannst du ohne Login lesen; zum Spielen reicht die kostenlose Anmeldung."],
            ["Wo wird mein Fortschritt gespeichert?", "In deinem kostenlosen Konto (Supabase): XP, Levels, Missionen und Profil. Zusätzlich wird der Stand im Browser zwischengespeichert."],
            ["Sind die Inhalte geprüft?", "Jeder Artikel nennt seine Quellen, unter anderem Museen und die Bundeszentrale für politische Bildung. Über die Redaktion lassen sich Artikel und Fragen pflegen."],
            ["Für wen ist das Spiel gedacht?", "Für Schüler:innen der Sekundarstufe, Quizfans und alle, die deutsche Geschichte Folge für Folge „erspielen“ wollen."],
          ].map(([q, a]) => (
            <details key={q} className="card-game p-5 group">
              <summary className="font-display font-extrabold cursor-pointer list-none flex items-center justify-between gap-3">{q}<ChevronRight className="w-5 h-5 shrink-0 group-open:rotate-90 transition-transform" /></summary>
              <p className="font-semibold text-[#6B5A45] mt-3">{a}</p>
            </details>
          ))}
        </div>
        <div className="wood rounded-xl mt-12 p-8 text-center text-[#F6ECD2] border-[3px] border-[#8A6A3C]">
          <Shield className="w-8 h-8 mx-auto text-[#E8C46A]" />
          <h2 className="font-display font-extrabold text-3xl mt-3">Bereit für deine erste Eroberung?</h2>
          <p className="font-semibold text-[#D9C7A0] mt-2">Saison 00 wartet: Jäger, Sammler, erste Bauern.</p>
          <PlayButton className="mt-6" testId="landing-play-final" />
        </div>
      </section>

      <SiteFooter />
    </div>
  );
}
