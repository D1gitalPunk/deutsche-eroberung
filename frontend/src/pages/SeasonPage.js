import { useEffect, useState } from "react";
import { Link, useParams, useSearchParams } from "react-router-dom";
import { ArrowLeft, Film, AlertTriangle, BookOpen, Check } from "lucide-react";
import { useStore } from "@/lib/store";
import { useAuth } from "@/lib/auth";
import { SEASON_STYLE, levelsFor, passed } from "@/lib/game";
import { reelsFromArticles } from "@/lib/films";
import { LevelPath } from "@/components/LevelPath";
import { LevelDialog } from "@/components/LevelDialog";
import { SeasonReels } from "@/components/season/season-reels";
import { useScene } from "@/components/SceneBackdrop";
import { sceneForEpisode } from "@/lib/scene-for";
import { seasonArt } from "@/assets/seasons";
import { Seo } from "@/components/seo";
import { buildSeasonSeo } from "@/lib/seo";

const SECTION_PILL = "inline-block rounded-[10px] border-2 border-[#7A5A30] bg-[#F6ECD2]/[0.96] px-3 py-1.5 font-display text-2xl font-extrabold shadow-[0_3px_0_#5A3E1E]";

export default function SeasonPage() {
  const { eraId } = useParams();
  const [params] = useSearchParams();
  const { eras, player, isConquered } = useStore();
  const { isAuthenticated } = useAuth();
  const [sel, setSel] = useState(null);
  const era = eras.find((e) => e.id === eraId);
  const levels = era ? levelsFor(era) : [];
  useEffect(() => {
    const l = levels.find((x) => x.id === params.get("level"));
    if (l) {
      const i = levels.indexOf(l);
      setSel({ level: l, unlocked: i === 0 || passed(player.results[levels[i - 1].quest.id]) });
    }
  }, [eraId]); // eslint-disable-line react-hooks/exhaustive-deps
  const levelScene = sel ? sceneForEpisode(sel.level.id, era?.num) : null;
  const seasonScene = era ? { art: seasonArt(era.num), testId: `season-art-${era.num}` } : null;
  const scene = levelScene?.art && levelScene.testId.startsWith("level-art-") ? levelScene : seasonScene;
  useScene(scene?.art || null, scene?.testId);
  if (!era) return <p className="p-10 font-bold">Saison nicht gefunden.</p>;
  const s = SEASON_STYLE[era.num];
  const seo = buildSeasonSeo(era);
  const backTo = isAuthenticated ? "/spiel" : "/";
  const backLabel = isAuthenticated ? "Zur Karte" : "Zur Startseite";

  const episodeGroups = era.episodes?.length
    ? era.episodes.map((ep) => ({
        episode: ep,
        articles: era.articles.filter((a) => a.episode === ep.id),
      })).filter((g) => g.articles.length > 0)
    : [{ episode: null, articles: era.articles }];

  return (
    <div className="max-w-3xl mx-auto px-4 sm:px-6 pt-6">
      <Seo {...seo} />
      <Link to={backTo} data-testid="era-back-link" className="inline-flex items-center gap-2 rounded-[10px] border-2 border-[#7A5A30] bg-[#F6ECD2]/[0.96] px-3 py-1.5 text-sm font-extrabold text-[#5A3E1E] shadow-[0_3px_0_#5A3E1E] hover:text-[#2A1E14]">
        <ArrowLeft className="w-4 h-4" />{backLabel}
      </Link>
      <div
        className="plaque rounded-xl p-6 sm:p-8 text-white mt-4"
        style={{
          background: s.c,
          backgroundImage: `linear-gradient(100deg, ${s.c} 30%, ${s.c}99 70%, transparent), url(${era.image})`,
          backgroundSize: "cover",
          backgroundPosition: "center",
          boxShadow: `0 6px 0 ${s.d}`,
        }}
      >
        <p className="text-xs font-extrabold uppercase tracking-widest opacity-90">Saison {era.num} · {era.period}</p>
        <h1 data-testid="era-title" className="font-display font-extrabold text-4xl sm:text-5xl leading-tight mt-1">{era.title}</h1>
        <p className="font-bold mt-2 opacity-95">{era.focus}</p>
        {isConquered(era) && (
          <span data-testid="conquer-status-badge" className="inline-block mt-4 bg-[#F5EAD0] rounded-full px-3 py-1 text-xs font-extrabold" style={{ color: s.d }}>
            Saison erobert
          </span>
        )}
      </div>
      {era.sensitive && (
        <div data-testid="sensitive-notice" className="flex gap-3 rounded-lg border-2 border-[#D1D5DB] bg-[#F3F4F6] p-4 mt-6 text-sm font-semibold text-[#374151]">
          <AlertTriangle className="w-5 h-5 shrink-0" />
          Diese Saison wird faktisch, quellenbasiert und kritisch behandelt – im Sinne von Erinnerung und Aufklärung, niemals verherrlichend.
        </div>
      )}
      <div className="card-game p-6 mt-6">
        <p className="text-xs font-extrabold uppercase tracking-widest text-[#B8692A]">Überblick</p>
        <p data-testid="era-overview" className="text-lg font-semibold text-[#4A3A2A] leading-relaxed mt-2">{era.overview}</p>
      </div>
      {levels.length > 0 ? (
        <>
          <h2 className="mt-10"><span className={SECTION_PILL}>Level ({levels.length})</span></h2>
          <LevelPath era={era} onOpen={(level, unlocked) => setSel({ level, unlocked })} />
        </>
      ) : (
        <p className="card-game p-6 mt-6 font-bold text-[#7D6A52]" data-testid="season-coming-soon">
          Die Level dieser Saison sind in Arbeit – demnächst spielbar.
        </p>
      )}
      {era.articles.length > 0 && (
        <>
          <h2 className="mt-10 mb-3"><span className={SECTION_PILL}>Lexikon</span></h2>
          <div className="space-y-4" data-testid="era-articles">
            {episodeGroups.map(({ episode, articles }) => (
              <div key={episode?.id || "all"} className="card-game overflow-hidden">
                {episode && (
                  <div className="px-5 py-3 border-b-2 border-[#E3D4B0] bg-[#EFE3C4]/60">
                    <p className="text-[11px] font-extrabold uppercase tracking-widest" style={{ color: s.d }}>
                      Folge {episode.num} · {episode.period}
                    </p>
                    <p className="font-display font-extrabold text-lg leading-tight mt-0.5">{episode.title}</p>
                    {episode.summary && <p className="text-sm font-semibold text-[#6B5A45] mt-1">{episode.summary}</p>}
                  </div>
                )}
                <div className="divide-y-2 divide-[#E3D4B0]">
                  {articles.map((a) => (
                    <Link
                      key={a.id}
                      to={`/spiel/epoche/${era.id}/artikel/${a.id}`}
                      data-testid={`article-link-${a.id}`}
                      className={`flex items-center gap-3 px-5 py-3 hover:bg-[#EFE3C4] ${a.parent ? "pl-10" : ""}`}
                    >
                      {player.read.includes(a.id)
                        ? <Check className="w-4 h-4 text-[#4F7A3A]" strokeWidth={3} />
                        : <BookOpen className="w-4 h-4" style={{ color: s.d }} />}
                      <span className="font-bold flex-1">{a.title}</span>
                      <span className="text-xs text-[#7D6A52] font-semibold hidden sm:inline">{a.summary}</span>
                    </Link>
                  ))}
                </div>
              </div>
            ))}
          </div>
        </>
      )}
      {reelsFromArticles(era.articles).length > 0 ? (
        <SeasonReels era={era} accent={s.d} />
      ) : (
        <>
          <h2 className="mt-10 mb-3"><span className={SECTION_PILL}>Saisonfilme</span></h2>
          {era.films.length ? era.films.map((f, i) => (
            <div key={i} data-testid={`film-item-${i}`} className="card-game flex items-center gap-3 p-4 mb-3">
              <Film className="w-5 h-5" style={{ color: s.d }} />
              <span className="font-bold flex-1">{f.title}</span>
              <span className="text-[11px] font-extrabold uppercase text-[#7D6A52]">{f.status}</span>
            </div>
          )) : <p className="card-game p-4 font-semibold text-[#7D6A52]">Filme in Planung.</p>}
        </>
      )}
      <LevelDialog era={era} level={sel?.level} unlocked={sel?.unlocked} onClose={() => setSel(null)} />
    </div>
  );
}
