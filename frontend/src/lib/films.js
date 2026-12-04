/** Collect Facebook reel embeds from lexicon article video blocks. */

export function facebookWatchUrl(block) {
  if (block?.href) return block.href
  try {
    const embed = new URL(block.src)
    const target = embed.searchParams.get("href")
    return target || null
  } catch {
    return null
  }
}

/**
 * First video block on an article, if any.
 * @returns {{ articleId: string, articleTitle: string, episode: string|null, parent: string|null, title: string, caption: string, credit: string, src: string, href: string|null, width: number, height: number }|null}
 */
export function articleReel(article) {
  const block = article?.blocks?.find((b) => b.type === "video" && b.src)
  if (!block) return null
  return {
    articleId: article.id,
    articleTitle: article.title,
    episode: article.episode || null,
    parent: article.parent || null,
    title: block.title || article.title,
    caption: block.caption || "",
    credit: block.credit || "",
    src: block.src,
    href: facebookWatchUrl(block),
    width: block.width || 267,
    height: block.height || 476,
  }
}

/** All reels on an era, article order preserved. */
export function reelsFromArticles(articles = []) {
  return articles.map(articleReel).filter(Boolean)
}

/**
 * Group reels by Folge using era.episodes order.
 * Episodes without reels are omitted. Orphans (no episode match) go last.
 */
export function reelsByEpisode(era) {
  const reels = reelsFromArticles(era?.articles || [])
  if (!reels.length) return []

  const episodes = era.episodes || []
  if (!episodes.length) {
    return [{ episode: null, reels }]
  }

  const groups = episodes
    .map((ep) => ({
      episode: ep,
      reels: reels.filter((r) => r.episode === ep.id),
    }))
    .filter((g) => g.reels.length > 0)

  const known = new Set(episodes.map((ep) => ep.id))
  const orphans = reels.filter((r) => !r.episode || !known.has(r.episode))
  if (orphans.length) groups.push({ episode: null, reels: orphans })

  return groups
}
