import { useEffect } from "react";
import { Link, useParams } from "react-router-dom";
import { ArrowLeft, Swords } from "lucide-react";
import { toast } from "sonner";
import { useStore } from "@/lib/store";
import { useAuth } from "@/lib/auth";
import { SEASON_STYLE, questForArticle } from "@/lib/game";
import { Seo } from "@/components/seo";
import { buildArticleSeo } from "@/lib/seo";
import { resolvePromoProducts, shopBasePath } from "@/lib/promo";
import { ArticleHeader } from "@/components/article/article-header";
import { AnswerBlock } from "@/components/article/answer-block";
import { Takeaways } from "@/components/article/takeaways";
import { Glossary } from "@/components/article/glossary";
import { ArticleBlocks, ArticleVideo } from "@/components/article/blocks";
import { ArticleFaq } from "@/components/article/faq";
import { ArticleSources } from "@/components/article/sources";
import { FurtherReading } from "@/components/article/further-reading";
import { Weiterlesen } from "@/components/article/weiterlesen";
import { PromoStrip, PromoRow } from "@/components/article/promo";
import { ArticleCampaign } from "@/components/article/article-campaign";
import { useScene } from "@/components/SceneBackdrop";
import { sceneForArticle } from "@/lib/scene-for";
import { GuideSeason } from "@/lib/guide";

export default function ArticlePage() {
  const { eraId, articleId } = useParams();
  const { eras, markRead } = useStore();
  const { isAuthenticated } = useAuth();
  const era = eras.find((e) => e.id === eraId);
  const art = era?.articles.find((a) => a.id === articleId);

  const fallbackId = art && !art.episode
    ? era.quests?.find((quest) => quest.status === "aktiv" && !quest.article && quest.questions?.length)?.id
    : null;
  const scene = isAuthenticated && art ? sceneForArticle(art, era.num, fallbackId) : null;
  useScene(scene?.art || null, scene?.testId);

  useEffect(() => {
    if (!art || !isAuthenticated) return;
    if (markRead(art.id)) toast.success("+10 XP fürs Lesen");
  }, [art?.id, isAuthenticated]); // eslint-disable-line react-hooks/exhaustive-deps

  if (!art) return <p className="p-10 font-bold">Artikel nicht gefunden.</p>;

  const s = SEASON_STYLE[era.num];
  const children = era.articles.filter((a) => a.parent === art.id);
  const episode = era.episodes?.find((e) => e.id === art.episode);
  const quest = questForArticle(era, art.id)
    || era.quests.find((x) => !x.article && x.status === "aktiv" && x.questions.length && (!episode || x.episode === episode.id));
  const seo = buildArticleSeo(era, art);
  const isRich = Boolean(art.blocks?.length);
  const featuredVideo = art.blocks?.find((b) => b.type === "video") || null;
  const products = resolvePromoProducts(art.promo, { count: 4 });
  const basePath = shopBasePath(isAuthenticated);
  const questHref = isAuthenticated
    ? `/spiel/epoche/${era.id}/quest/${quest?.id}`
    : `/registrieren?next=${encodeURIComponent(`/spiel/epoche/${era.id}/quest/${quest?.id}`)}`;

  if (isAuthenticated && art.checkpoints?.length) {
    return (
      <GuideSeason num={era.num} episode={art.episode}>
        <ArticleCampaign era={era} art={art} seo={seo} products={products} basePath={basePath} />
      </GuideSeason>
    );
  }

  return (
    <article className="max-w-2xl mx-auto px-4 sm:px-6 pt-6 pb-10">
      <Seo {...seo} />
      <Link
        to={`/spiel/epoche/${era.id}`}
        data-testid="article-back-link"
        className="inline-flex items-center gap-2 text-sm font-extrabold text-[#7D6A52] hover:text-[#2A1E14]"
      >
        <ArrowLeft className="w-4 h-4" />Saison {era.num}: {era.title}
      </Link>

      <div className="card-game overflow-hidden mt-4">
        <div className="h-3" style={{ background: s.c }} />
        <div className="p-6 sm:p-10">
          {isRich ? (
            <>
              <ArticleHeader
                eyebrow={episode ? `Folge ${episode.num} · ${episode.title}` : "Artikel"}
                title={art.headline || art.title}
                summary={art.summary}
                published={art.seo?.published}
                readingMinutes={seo?.readingMinutes}
                accent={s.d}
              />
              <PromoStrip product={products[0]} basePath={basePath} />
              <AnswerBlock heading={art.answer?.heading} text={art.answer?.text} />
              <Takeaways items={art.takeaways} />
              {featuredVideo && <ArticleVideo block={featuredVideo} articleId={art.id} />}
              <Glossary items={art.glossary} />
              <ArticleBlocks blocks={art.blocks} promoProducts={products} basePath={basePath} skipVideo />
              <PromoRow products={products.slice(1)} basePath={basePath} />
              {quest && (
                <Link
                  to={questHref}
                  data-testid="article-quest-cta"
                  className="btn3d mt-2 flex items-center justify-center gap-3 py-4 text-white text-lg"
                  style={{ background: s.c, "--edge": s.d }}
                >
                  <Swords className="w-5 h-5" />Wissen beweisen
                </Link>
              )}
              <ArticleFaq items={art.faq} />
              <Weiterlesen eraId={era.id} links={art.weiterlesen} />
              <FurtherReading era={era} articles={children} />
              <ArticleSources sources={art.sources} />
            </>
          ) : (
            <>
              <p className="text-xs font-extrabold uppercase tracking-widest" style={{ color: s.d }} data-testid="article-episode-label">
                {episode ? `Folge ${episode.num} · ${episode.title}` : "Artikel"}
              </p>
              <h1 data-testid="article-title" className="font-display font-extrabold text-4xl leading-tight mt-2">{art.title}</h1>
              <p className="text-lg text-[#6B5A45] font-bold mt-2">{art.summary}</p>
              <PromoStrip product={products[0]} basePath={basePath} />
              <div className="mt-8 space-y-5 text-[17px] leading-[1.8] text-[#4A3A2A] font-medium" data-testid="article-body">
                {(art.body || []).map((p, i) => <p key={i}>{p}</p>)}
              </div>
              <PromoRow products={products.slice(1)} basePath={basePath} />
              <FurtherReading era={era} articles={children} />
              <ArticleSources sources={art.sources} />
            </>
          )}
        </div>
      </div>

      {!isRich && quest && (
        <Link
          to={questHref}
          data-testid="article-quest-cta"
          className="btn3d mt-6 flex items-center justify-center gap-3 py-4 text-white text-lg"
          style={{ background: s.c, "--edge": s.d }}
        >
          <Swords className="w-5 h-5" />Wissen beweisen
        </Link>
      )}
    </article>
  );
}
