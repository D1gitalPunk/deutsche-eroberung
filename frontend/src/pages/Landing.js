import { Link } from "react-router-dom";
import { motion, useReducedMotion } from "framer-motion";
import {
  GiPlayButton, GiHearts, GiOpenBook, GiOpenTreasureChest, GiKnightBanner, GiTreasureMap, GiStarsStack,
  GiCheckMark, GiPadlock, GiFlame, GiCrossedSwords, GiCardPickup, GiSwapBag, GiScrollUnfurled,
  GiHelp, GiPlainArrow,
} from "react-icons/gi";
import heroImg from "@/assets/landing-hero.jpg";
import mapImg from "@/assets/map.jpg";
import { ERAS } from "@/data/eras";
import { SEASON_STYLE, RANKS, levelsFor } from "@/lib/game";
import { seasonArt } from "@/assets/seasons";
import { RankEmblem } from "@/components/Rank";
import { GUIDE_IMG_CLASS } from "@/components/Guide";
import { guideSrc } from "@/lib/guide";
import { SHOP_CATALOG, formatMoney } from "@/data/shop-catalog";
import { SHOP_ENABLED } from "@/lib/features";
import { SiteFooter, SiteLogo } from "@/components/site/brand";
import { LandingDemoQuiz } from "@/components/site/landing-demo-quiz";

export default function Landing() {
  return (
    <div className="bg-[#F0E5C9] text-[#2A1E14]">
      <LandingHeader />
      {/* Sticky hero stays pinned; parchment deck scrolls over it (Lovable fixed-bg + reveal). */}
      <HeroSlide />
      <div className="relative z-20 overflow-hidden rounded-t-[1.75rem] border-t-2 border-[#D9B45E] bg-[#F0E5C9] shadow-[0_-24px_60px_rgba(0,0,0,.45)] sm:rounded-t-[2.5rem]">
        <Reveal>
          <HowItPlays />
        </Reveal>
        <Reveal>
          <SeasonSelect />
        </Reveal>
        <Reveal>
          <Reichskarte />
        </Reveal>
        {SHOP_ENABLED ? (
          <Reveal>
            <ShopTeaser />
          </Reveal>
        ) : null}
        <Reveal>
          <RankRoad />
        </Reveal>
        <Reveal>
          <Faq />
        </Reveal>
        <SiteFooter />
      </div>
    </div>
  );
}

function Reveal({ children, className = "" }) {
  const reduceMotion = useReducedMotion();
  if (reduceMotion) return <div className={className}>{children}</div>;
  return (
    <motion.div
      className={className}
      initial={{ opacity: 0, y: 36 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.18, margin: "0px 0px -8% 0px" }}
      transition={{ duration: 0.55, ease: [0.22, 1, 0.36, 1] }}
    >
      {children}
    </motion.div>
  );
}

function LandingHeader() {
  return (
    <header className="chrome chrome-trim-b sticky top-0 z-30">
      <div className="mx-auto flex h-16 max-w-6xl items-center justify-between gap-4 px-4 sm:px-6">
        <SiteLogo testId="landing-logo" />
        <nav className="hidden items-center gap-6 font-display text-[17px] font-bold uppercase tracking-[0.06em] text-[#D8D0C2] md:flex">
          {NAV_LINKS.map(([href, label]) => <a key={href} href={href} className="hover:text-[#F7DA8A]">{label}</a>)}
        </nav>
        <div className="flex items-center gap-2">
          <Link to="/anmelden?next=%2Fspiel" className="hidden text-sm font-semibold text-[#D8D0C2] hover:text-[#F7DA8A] sm:inline">Anmelden</Link>
          {SHOP_ENABLED ? (
            <Link to="/shop" data-testid="landing-nav-shop" className="chrome-btn hidden px-3 py-2 text-sm font-semibold sm:inline-flex"><GiSwapBag className="h-4 w-4" />Shop</Link>
          ) : null}
          <Link to="/registrieren?next=%2Fspiel" data-testid="landing-nav-play" className="btn3d bg-[#4F7A3A] px-5 py-2.5 text-sm text-white [--edge:#34522A]">Spielen</Link>
        </div>
      </div>
    </header>
  );
}

/** Header is h-16 + 2px gold trim → 4.125rem. Hero fills the rest of the viewport. */
const HERO_VIEWPORT = "min-h-[calc(100svh-4.125rem)] md:sticky md:top-[4.125rem] md:h-[calc(100svh-4.125rem)] md:min-h-0";

/** Full-viewport first slide. Sticky from md up so the parchment deck slides over it on scroll. */
function HeroSlide() {
  return (
    <section
      data-testid="landing-hero-slide"
      className={`relative z-0 flex flex-col overflow-x-clip ${HERO_VIEWPORT}`}
    >
      <img src={heroImg} alt="Gemaltes Tal mit Burg, Dorf und Kathedrale im Morgenlicht" className="absolute inset-0 h-full w-full object-cover" />
      <div className="absolute inset-0 bg-gradient-to-b from-[#0F0C0A]/80 via-[#0F0C0A]/35 to-[#0F0C0A]/95" />
      <div className="relative mx-auto flex w-full max-w-6xl flex-1 flex-col justify-center gap-5 px-4 py-6 sm:gap-6 sm:px-6 sm:py-8 lg:grid lg:grid-cols-[1.05fr_1fr] lg:items-center lg:gap-12 lg:py-6">
        <div className="text-center text-[#F6ECD2] lg:text-left">
          <p className="inline-flex items-center gap-2 rounded-full border border-[#E8C46A]/50 bg-[#0F0C0A]/60 px-3 py-1 text-[11px] font-semibold uppercase tracking-[0.1em] text-[#F2D27A] sm:text-xs sm:tracking-[0.2em]">
            <GiCrossedSwords className="h-4 w-4" />Kostenloses Browser-Spiel · Deutsche Geschichte
          </p>
          <h1 className="mt-3 leading-[0.9] drop-shadow-[0_4px_0_rgba(0,0,0,.6)] sm:mt-4">
            <span className="block bg-gradient-to-b from-[#FFF1C4] via-[#F2D27A] to-[#C9973F] bg-clip-text font-gothic text-5xl font-extrabold text-transparent sm:text-7xl lg:text-8xl">Deutsche</span>
            <span className="mt-1 block font-display text-3xl font-black uppercase tracking-[0.12em] text-[#F6ECD2] sm:text-5xl lg:text-6xl">Eroberung</span>
          </h1>
          <p className="mx-auto mt-3 max-w-xl text-sm font-medium text-[#F6ECD2]/95 sm:mt-5 sm:text-base lg:mx-0 lg:text-lg">
            Erobere dich Folge für Folge durch über 2.000 Jahre Geschichte – vom Neandertaler bis zur Wiedervereinigung. Mit Herzen, Combos, Truhen und einem Begleiter aus jeder Epoche an deiner Seite.
          </p>
          <div className="mt-4 flex flex-wrap justify-center gap-3 sm:mt-5 lg:justify-start" data-testid="landing-play-card">
            <PlayButton />
            <Link to="/anmelden?next=%2Fspiel" className="chrome-btn px-6 py-4 font-semibold">Schon Konto? Anmelden</Link>
          </div>
          <ul className="mt-3 flex flex-wrap justify-center gap-x-5 gap-y-2 text-sm font-semibold text-[#D8D0C2] sm:mt-4 lg:justify-start">
            {TRUST.map((t) => <li key={t} className="flex items-center gap-1.5"><GiCheckMark className="h-4 w-4 text-[#9BD07A]" />{t}</li>)}
          </ul>
        </div>
        <div className="mx-auto w-full max-w-lg lg:mx-0">
          <LandingDemoQuiz />
        </div>
      </div>
      <LootStrip />
    </section>
  );
}

function LootStrip() {
  return (
    <div className="chrome relative z-10 mt-auto border-t-2 border-[#D9B45E]">
      <dl className="mx-auto grid max-w-6xl grid-cols-2 gap-3 px-4 py-4 sm:grid-cols-4 sm:px-6 sm:py-5" data-testid="landing-stats">
        {STATS.map(({ value, label, Icon }) => (
          <div key={label} className="flex items-center gap-3 rounded-xl border border-white/10 bg-[#050403]/40 px-3 py-2.5 shadow-[inset_0_1px_2px_rgba(0,0,0,.4)]">
            <Icon className="icon-glint h-9 w-9 shrink-0 text-[#E8C46A]" />
            <div className="min-w-0">
              <dt className="sr-only">{label}</dt>
              <dd className="font-display text-2xl font-extrabold leading-none text-[#F2D27A]">{value}</dd>
              <dd className="mt-1 text-[11px] font-semibold uppercase leading-tight tracking-wider text-[#D8D0C2]">{label}</dd>
            </div>
          </div>
        ))}
      </dl>
    </div>
  );
}

function HowItPlays() {
  return (
    <section id="spiel" className="mx-auto max-w-6xl scroll-mt-20 px-4 py-16 sm:px-6">
      <SectionHead kicker="Das Spiel" title="Lernen wie ein Feldzug" sub="Jede Saison ist ein Pfad aus Leveln. Bestehe ein Quiz, sammle Sterne und schalte die nächste Folge frei – bis die ganze Saison auf der Reichskarte in deiner Bannerfarbe leuchtet." />
      <ol className="relative mt-10 grid gap-6 sm:grid-cols-4 sm:gap-4">
        <span aria-hidden className="absolute left-7 top-7 bottom-7 border-l-[3px] border-dashed border-[#B8862A]/60 sm:left-[12.5%] sm:right-[12.5%] sm:top-7 sm:bottom-auto sm:border-l-0 sm:border-t-[3px]" />
        {STEPS.map(({ text, Icon }, i) => (
          <li key={text} className="relative flex items-center gap-4 sm:flex-col sm:text-center">
            <span className="relative grid h-14 w-14 shrink-0 place-items-center rounded-full border-[3px] border-[#F6ECD2] text-white shadow-[0_0_0_3px_#B8862A,0_5px_0_3px_#5A3E1E]" style={{ background: STEP_COLORS[i] }}>
              <Icon className="icon-glint h-7 w-7" />
              <span className="absolute -right-1.5 -top-1.5 grid h-6 w-6 place-items-center rounded-full border-2 border-[#F6ECD2] bg-[#1A1613] font-display text-sm font-extrabold text-[#F2D27A]">{i + 1}</span>
            </span>
            <span className="font-display text-lg font-bold leading-tight">{text}</span>
          </li>
        ))}
      </ol>
      <div className="mt-12 grid gap-5 sm:grid-cols-3">
        {FEATURES.map(({ Icon, color, title, text }) => (
          <article key={title} className="card-game p-5 sm:p-6">
            <div className="flex items-center gap-4 sm:block">
              <span className="grid h-14 w-14 shrink-0 place-items-center rounded-xl border-2 border-[#2A1E14]/40 shadow-[inset_0_1px_0_rgba(255,255,255,.35),0_3px_0_rgba(42,30,20,.45)]" style={{ background: color }}><Icon className="icon-glint h-8 w-8 text-white" /></span>
              <h3 className="font-display text-2xl font-extrabold leading-tight sm:mt-4">{title}</h3>
            </div>
            <p className="mt-2 font-medium text-[#6B5A45]">{text}</p>
          </article>
        ))}
      </div>
    </section>
  );
}

function SeasonSelect() {
  return (
    <section id="epochen" className="chrome scroll-mt-16 py-16">
      <div className="mx-auto max-w-6xl px-4 sm:px-6">
        <div className="mx-auto max-w-2xl text-center">
          <p className="text-xs font-semibold uppercase tracking-[0.25em] text-[#F2D27A]">12 Saisons</p>
          <h2 className="mt-2 font-display text-4xl font-extrabold text-[#F6ECD2] sm:text-5xl">Von der Steinzeit bis heute</h2>
          <p className="mt-3 font-medium text-[#D8D0C2]">Vier Saisons sind bereits voll spielbar, weitere folgen. Die NS-Zeit wird faktisch, quellenbasiert und kritisch behandelt.</p>
        </div>
        <div className="mt-10 grid grid-cols-2 gap-3 sm:grid-cols-3 sm:gap-5 lg:grid-cols-4">
          {ERAS.map((era) => <SeasonCard key={era.id} era={era} />)}
        </div>
      </div>
    </section>
  );
}

function SeasonCard({ era }) {
  const levels = levelsFor(era);
  const isPlayable = levels.length > 0;
  const style = SEASON_STYLE[era.num];
  const art = seasonArt(era.num);
  return (
    <Link
      to={`/spiel/epoche/${era.id}`}
      data-testid={`landing-era-${era.id}`}
      aria-label={`Saison ${era.num}: ${era.title} – ${isPlayable ? "Saison öffnen" : "Überblick ansehen"}`}
      className="group relative block aspect-[3/4] overflow-hidden rounded-xl border-2 border-[#D9B45E] bg-[#0F0C0A] bg-cover bg-center shadow-[0_4px_0_#050403,0_14px_24px_-10px_rgba(0,0,0,.7)] transition-transform hover:-translate-y-1"
      style={{ backgroundImage: `url(${art.phoneLqip})` }}
    >
      <img src={art.phone} alt="" loading="lazy" className={`absolute inset-0 h-full w-full object-cover transition-transform duration-500 group-hover:scale-105 ${isPlayable ? "" : "grayscale-[.65] brightness-75"}`} />
      <div className="absolute inset-0 bg-gradient-to-b from-[#050403]/10 via-transparent to-[#050403]/95" />
      <span className="absolute left-2 top-2 grid h-11 w-10 place-items-center rounded-b-lg rounded-t-sm border-2 border-[#F6ECD2] font-display text-lg font-extrabold text-white shadow-[0_3px_0_rgba(0,0,0,.45)]" style={{ background: style.c }}>{era.num}</span>
      {isPlayable ? (
        <span className="absolute right-2 top-2 flex items-center gap-1 rounded-full border border-[#CFE8B8] bg-[#4F7A3A] px-2 py-0.5 text-[11px] font-semibold uppercase tracking-wider text-white"><GiTreasureMap className="h-3.5 w-3.5" />{levels.length} Level</span>
      ) : (
        <span className="absolute right-2 top-2 flex items-center gap-1 rounded-full bg-[#050403]/85 px-2 py-0.5 text-[11px] font-semibold uppercase tracking-wider text-[#D8D0C2]"><GiPadlock className="h-3.5 w-3.5" />Demnächst</span>
      )}
      <div className="absolute inset-x-0 bottom-0 p-3 sm:p-4">
        <p className="text-[11px] font-semibold uppercase tracking-widest text-[#F2D27A]">{era.period}</p>
        <h3 className="mt-0.5 font-display text-lg font-extrabold leading-tight text-[#F6ECD2] sm:text-xl">{era.title}</h3>
        <p className="mt-1 hidden text-sm font-medium leading-snug text-[#D8D0C2] line-clamp-2 sm:block">{era.focus}</p>
        <span className={`mt-2 inline-flex items-center gap-1 text-sm font-semibold ${isPlayable ? "text-[#F7DA8A]" : "text-[#A79E90]"}`}>
          {isPlayable ? "Saison öffnen" : "Überblick ansehen"}<GiPlainArrow className="h-3.5 w-3.5 -rotate-90 transition-transform group-hover:translate-x-0.5" />
        </span>
      </div>
    </Link>
  );
}

function Reichskarte() {
  return (
    <section className="mx-auto grid max-w-6xl items-center gap-10 px-4 py-16 sm:px-6 lg:grid-cols-2">
      <div className="map-bg relative p-3">
        <img src={mapImg} alt="Handgezeichnete Karte Deutschlands als Spielbrett" className="w-full rounded-lg" loading="lazy" />
        <span className="absolute left-6 top-6 flex items-center gap-1.5 rounded-full border-2 border-[#F6ECD2] bg-[#5B7A3A] px-3 py-1 text-sm font-semibold text-white shadow-[0_3px_0_rgba(0,0,0,.35)]"><GiKnightBanner className="h-4 w-4" />Saison 00 erobert</span>
      </div>
      <div>
        <p className="text-xs font-semibold uppercase tracking-[0.25em] text-[#8A2F2F]">Reichskarte</p>
        <h2 className="mt-2 font-display text-4xl font-extrabold sm:text-5xl">Deine Eroberungen auf einen Blick</h2>
        <p className="mt-3 font-medium text-[#6B5A45]">Jede eroberte Saison färbt ihr Territorium auf der Karte in deiner Bannerfarbe – wählbar von Karmesin bis Königsblau. Dazu kommen Tagesmissionen, eine Spielserie mit Flammen-Zähler und Serien-Schutz.</p>
        <ul className="mt-6 space-y-3">
          {PERKS.map(({ Icon, text, color }) => (
            <li key={text} className="flex items-center gap-3 font-semibold">
              <span className="grid h-11 w-11 shrink-0 place-items-center rounded-lg border-2 border-[#D9B45E] bg-[#1A1613] shadow-[0_3px_0_#050403]"><Icon className="icon-glint h-6 w-6" style={{ color }} /></span>
              {text}
            </li>
          ))}
        </ul>
        <PlayButton className="mt-7" testId="landing-play-map" />
      </div>
    </section>
  );
}

function ShopTeaser() {
  return (
    <section id="shop" className="mx-auto max-w-6xl scroll-mt-20 px-4 pb-16 sm:px-6">
      <SectionHead kicker="Webshop" title="Merch für den Feldzug" sub="On-demand über Printful: Shirts, Hoodies, Poster und mehr – frisch gedruckt nach Bestellung. Kein Lager, voller Feldzugs-Stil." />
      <div className="mt-10 grid grid-cols-2 gap-4 md:grid-cols-4 md:gap-5" data-testid="landing-shop">
        {SHOP_CATALOG.slice(0, 4).map((p) => (
          <Link key={p.id} to={`/shop/${p.slug}`} className="card-game group overflow-hidden transition-transform hover:-translate-y-1">
            <div className="aspect-[4/5] overflow-hidden bg-[#E8DCC0]">
              <img src={p.image} alt={p.name} className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-[1.04]" loading="lazy" />
            </div>
            <div className="p-3 sm:p-4">
              <p className="font-display text-lg font-extrabold leading-tight">{p.name}</p>
              <p className="mt-1 text-sm font-semibold text-[#8A2F2F]">ab {formatMoney(p.fromPrice, p.currency)}</p>
            </div>
          </Link>
        ))}
      </div>
      <div className="mt-8 flex flex-wrap justify-center gap-3">
        <Link to="/shop" data-testid="landing-shop-cta" className="btn3d inline-flex items-center gap-2 bg-[#8A2F2F] px-7 py-3.5 text-white [--edge:#5E1E1E]"><GiSwapBag className="h-5 w-5" />Zum Webshop</Link>
        <Link to="/spiel/shop" className="btn3d plain inline-flex items-center gap-2 bg-[#F5EAD0] px-7 py-3.5 text-[#6B5A45]">Shop im Spiel öffnen</Link>
      </div>
    </section>
  );
}

function RankRoad() {
  return (
    <section id="raenge" className="scroll-mt-20 pb-16">
      <div className="mx-auto max-w-6xl px-4 sm:px-6">
        <SectionHead kicker="Ränge" title="Vom Knecht zum Kaiser" sub="Jede richtige Antwort bringt XP. Steig durch zehn Ränge auf – mit Rangaufstiegs-Feier, Abzeichen und wachsender Trophäensammlung." />
      </div>
      <div className="mx-auto mt-10 max-w-6xl overflow-x-auto px-4 pb-4 sm:px-6 [scrollbar-width:thin]">
        <ol className="relative flex min-w-max gap-3 pt-2" data-testid="landing-ranks">
          <span aria-hidden className="absolute left-10 right-10 top-[30px] h-2 rounded-full bg-gradient-to-r from-[#8F7C62] via-[#C9A45C] to-[#F2D27A] shadow-[inset_0_1px_2px_rgba(0,0,0,.35)]" />
          {RANKS.map((r, i) => (
            <li key={r.name} className="relative flex w-24 flex-col items-center text-center sm:w-[104px]">
              <RankEmblem index={i} size={i === RANKS.length - 1 ? 64 : 52} />
              <p className="mt-2 font-display text-lg font-extrabold leading-tight">{r.name}</p>
              <p className="text-xs font-semibold text-[#8F7C62]">ab {r.xp.toLocaleString("de-DE")} XP</p>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}

function Faq() {
  return (
    <section id="faq" className="mx-auto max-w-3xl scroll-mt-20 px-4 pb-16 sm:px-6">
      <SectionHead kicker="FAQ" title="Häufige Fragen" />
      <div className="mt-8 space-y-3">
        {FAQ.map(([q, a]) => (
          <details key={q} className="card-game group p-5">
            <summary className="flex cursor-pointer list-none items-center gap-3 font-display text-lg font-extrabold">
              <GiHelp className="h-6 w-6 shrink-0 text-[#B8692A]" />
              <span className="flex-1">{q}</span>
              <GiPlainArrow className="h-4 w-4 shrink-0 -rotate-90 transition-transform group-open:rotate-0" />
            </summary>
            <p className="mt-3 pl-9 font-medium text-[#6B5A45]">{a}</p>
          </details>
        ))}
      </div>
      <div className="chrome relative mt-14 overflow-visible rounded-2xl border-2 border-[#D9B45E] px-6 pb-8 pt-10 text-center shadow-[0_5px_0_#050403,0_18px_30px_-12px_rgba(0,0,0,.6)] sm:px-10">
        <img src={guideSrc({ pose: "celebrating", season: "00" })} alt="" className={`absolute -top-14 left-1/2 h-24 -translate-x-1/2 ${GUIDE_IMG_CLASS}`} />
        <GiOpenTreasureChest className="icon-glint mx-auto mt-4 h-10 w-10 text-[#F2D27A]" />
        <h2 className="mt-2 font-display text-4xl font-extrabold text-[#F6ECD2]">Bereit für deine erste Eroberung?</h2>
        <p className="mt-2 font-medium text-[#D8D0C2]">Saison 00 wartet: Jäger, Sammler, erste Bauern.</p>
        <PlayButton className="mt-6" testId="landing-play-final" />
      </div>
    </section>
  );
}

function PlayButton({ children = "Kostenlos spielen", className = "", testId = "landing-play" }) {
  return (
    <Link to="/registrieren?next=%2Fspiel" data-testid={testId} className={`btn3d inline-flex items-center justify-center gap-2 bg-[#4F7A3A] px-8 py-4 text-lg text-white [--edge:#34522A] ${className}`}>
      <GiPlayButton className="h-6 w-6" />{children}
    </Link>
  );
}

function SectionHead({ kicker, title, sub }) {
  return (
    <div className="mx-auto max-w-2xl text-center">
      <p className="text-xs font-semibold uppercase tracking-[0.25em] text-[#8A2F2F]">{kicker}</p>
      <h2 className="mt-2 font-display text-4xl font-extrabold sm:text-5xl">{title}</h2>
      {sub && <p className="mt-3 font-medium text-[#6B5A45]">{sub}</p>}
    </div>
  );
}

const totalLevels = ERAS.reduce((n, e) => n + levelsFor(e).length, 0);
const totalQuestions = ERAS.reduce((n, e) => n + e.quests.reduce((m, x) => m + x.questions.length, 0), 0);
const totalArticles = ERAS.reduce((n, e) => n + e.articles.length, 0);

const NAV_LINKS = [
  ["#spiel", "Das Spiel"],
  ["#epochen", "Epochen"],
  ...(SHOP_ENABLED ? [["#shop", "Shop"]] : []),
  ["#raenge", "Ränge"],
  ["#faq", "FAQ"],
];

const TRUST = ["Kostenlos", "Keine Installation", "Quellen geprüft"];

const STATS = [
  { value: "12", label: "Epochen", Icon: GiKnightBanner },
  { value: String(totalLevels), label: "Spielbare Level", Icon: GiTreasureMap },
  { value: `${totalQuestions}+`, label: "Fragen", Icon: GiStarsStack },
  { value: String(totalArticles), label: "Lexikon-Artikel", Icon: GiOpenBook },
];

const STEPS = [
  { text: "Saison auf der Reichskarte wählen", Icon: GiTreasureMap },
  { text: "Folge öffnen, optional Artikel lesen", Icon: GiScrollUnfurled },
  { text: "Quiz mit Herzen & Combo bestehen", Icon: GiCrossedSwords },
  { text: "Sterne, XP und Truhen sammeln", Icon: GiOpenTreasureChest },
];
const STEP_COLORS = ["#5B7A3A", "#2F5D8A", "#9E2F2A", "#B8862A"];

const FEATURES = [
  { Icon: GiHearts, color: "#9E2F2A", title: "3 Herzen, 60 Sekunden", text: "Jede Frage läuft gegen die Uhr. Falsche Antworten kosten ein Herz – Combos und schnelle Antworten bringen Bonus-XP." },
  { Icon: GiOpenBook, color: "#2F5D8A", title: "Erst lesen, dann siegen", text: "Kurze Lexikon-Artikel mit Quellen bereiten dich auf jedes Level vor und geben +10 XP. Dein Begleiter aus der Epoche gibt dir vorher einen Tipp." },
  { Icon: GiOpenTreasureChest, color: "#B8862A", title: "Truhen, Karten & Duelle", text: "Für Saisonsiege, Tagesmissionen und Serien gibt es Schatztruhen mit Geschichtskarten. Im Duell trittst du gegen simulierte Gegner an." },
];

const PERKS = [
  { Icon: GiFlame, color: "#FFB25A", text: "Tages- und Serienziele mit Truhen-Belohnung" },
  { Icon: GiCrossedSwords, color: "#F2D27A", text: "Duelle gegen Lena, Max, Theophanu & den Kaiser-Bot" },
  { Icon: GiCardPickup, color: "#E8C46A", text: "18 sammelbare Geschichtskarten im Profil" },
];

const FAQ = [
  ["Kostet Deutsche Eroberung etwas?", "Nein. Das Spiel ist free-to-play. Du brauchst nur ein kostenloses Konto – keine Zahlung, keine Installation."],
  ["Warum muss ich mich registrieren?", "Damit dein Feldzug einem Konto gehört. Startseite und Lexikon-Artikel kannst du ohne Login lesen; zum Spielen reicht die kostenlose Anmeldung."],
  ["Wo wird mein Fortschritt gespeichert?", "In deinem kostenlosen Konto (Supabase): XP, Levels, Missionen und Profil. Zusätzlich wird der Stand im Browser zwischengespeichert."],
  ["Sind die Inhalte geprüft?", "Jeder Artikel nennt seine Quellen, unter anderem Museen und die Bundeszentrale für politische Bildung. Über die Redaktion lassen sich Artikel und Fragen pflegen."],
  ["Für wen ist das Spiel gedacht?", "Für Schüler:innen der Sekundarstufe, Quizfans und alle, die deutsche Geschichte Folge für Folge „erspielen“ wollen."],
];
