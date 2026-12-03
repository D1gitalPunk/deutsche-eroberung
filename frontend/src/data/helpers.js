export const IMG = {
  castle: "https://images.unsplash.com/photo-1514539079130-25950c84af65?crop=entropy&cs=srgb&fm=jpg&q=85&w=1600",
  castle2: "https://images.unsplash.com/photo-1554072676-3ea1cdcb2c44?crop=entropy&cs=srgb&fm=jpg&q=85&w=1200",
  map: "https://images.unsplash.com/photo-1543191878-2baa4ff8a570?crop=entropy&cs=srgb&fm=jpg&q=85&w=1200",
  doc: "https://images.unsplash.com/photo-1520299607509-dcd935f9a839?crop=entropy&cs=srgb&fm=jpg&q=85&w=1200",
  library: "https://images.unsplash.com/photo-1534289855405-ab820a118fc1?crop=entropy&cs=srgb&fm=jpg&q=85&w=1200",
  books: "https://images.unsplash.com/photo-1600181982553-ce7d36051c01?crop=entropy&cs=srgb&fm=jpg&q=85&w=1200",
  forest: "https://images.unsplash.com/photo-1685955192099-bc7a058ec777?crop=entropy&cs=srgb&fm=jpg&q=85&w=1200",
};

export const q = (question, options, answer, explanation) => ({ question, options, answer, explanation });

/** Build a playable quest from an article that carries its own questions[]. */
export function articleQuestFrom(art) {
  if (!art?.id || !art.questions?.length) return null;
  return {
    id: `qa-${art.id}`,
    article: art.id,
    episode: art.episode || null,
    title: `Quiz: ${art.title}`,
    status: "aktiv",
    questions: art.questions,
  };
}

export function articleQuestsFrom(articles = []) {
  return articles.map(articleQuestFrom).filter(Boolean);
}
