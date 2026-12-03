export function ArticleHeader({
  eyebrow,
  title,
  summary,
  published,
  readingMinutes,
  accent,
}) {
  const dateLabel = published
    ? new Date(published).toLocaleDateString("de-DE", { day: "numeric", month: "long", year: "numeric" })
    : null;

  return (
    <header className="border-b border-[#D4C4A0] pb-8">
      {eyebrow && (
        <p className="text-xs font-extrabold uppercase tracking-widest" style={{ color: accent }} data-testid="article-episode-label">
          {eyebrow}
        </p>
      )}
      <h1 data-testid="article-title" className="font-display font-extrabold text-3xl sm:text-4xl lg:text-[2.75rem] leading-[1.15] mt-3 text-[#2A1E14]">
        {title}
      </h1>
      {summary && (
        <p className="text-lg sm:text-xl text-[#6B5A45] font-semibold mt-4 leading-relaxed">{summary}</p>
      )}
      <div className="mt-5 flex flex-wrap items-center gap-x-3 gap-y-1 text-sm font-bold text-[#8F7C62]">
        <span>Deutsche Eroberung</span>
        {dateLabel && <><span aria-hidden>·</span><time dateTime={published}>{dateLabel}</time></>}
        {readingMinutes != null && <><span aria-hidden>·</span><span>{readingMinutes} Min. Lesezeit</span></>}
      </div>
    </header>
  );
}
