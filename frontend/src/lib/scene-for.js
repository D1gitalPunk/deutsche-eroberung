import { articleArt } from "@/assets/articles";
import { levelArt } from "@/assets/levels";
import { seasonArt } from "@/assets/seasons";

export function sceneForArticle(article, eraNum, fallbackId) {
  const own = articleArt(article?.id);
  if (own) return { art: own, testId: `article-art-${article.id}` };
  const episodeArt = levelArt(article?.episode);
  if (episodeArt) return { art: episodeArt, testId: `level-art-${article.episode}` };
  const fallbackArt = levelArt(fallbackId);
  if (fallbackArt) return { art: fallbackArt, testId: `level-art-${fallbackId}` };
  return { art: seasonArt(eraNum), testId: `season-art-${eraNum}` };
}

export function sceneForEpisode(episodeId, eraNum) {
  const level = levelArt(episodeId);
  if (level) return { art: level, testId: `level-art-${episodeId}` };
  return { art: seasonArt(eraNum), testId: `season-art-${eraNum}` };
}
