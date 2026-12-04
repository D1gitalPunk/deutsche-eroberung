import { Link } from "react-router-dom"
import { reelsByEpisode } from "@/lib/films"

/** Compact portrait reel card for the season gallery. */
function ReelCard({ reel, eraId, accent }) {
  const articlePath = `/spiel/epoche/${eraId}/artikel/${reel.articleId}`

  return (
    <article
      data-testid={`season-reel-${reel.articleId}`}
      className="flex w-[220px] shrink-0 flex-col overflow-hidden rounded-xl border-2 border-[#B89B6A] bg-[#1A110A] text-[#F6ECD2] sm:w-[240px]"
    >
      <div className="flex flex-1 flex-col gap-2 px-3.5 pb-2 pt-3.5">
        <p className="text-[9px] font-extrabold uppercase tracking-[0.2em] text-[#C9A45C]">Kurzvideo</p>
        <p className="font-display font-extrabold text-[15px] leading-snug text-[#FBF6E8] line-clamp-2">
          {reel.title}
        </p>
        {reel.caption && (
          <p className="text-[11px] font-semibold leading-snug text-[#D4C4A0] line-clamp-2">{reel.caption}</p>
        )}
      </div>

      <div className="bg-[#120C08] px-3 pb-3">
        <div
          className="mx-auto w-full max-w-[200px] overflow-hidden rounded-lg"
          style={{ aspectRatio: `${reel.width} / ${reel.height}` }}
        >
          <iframe
            src={reel.src}
            title={reel.title}
            width={reel.width}
            height={reel.height}
            className="h-full w-full border-0"
            style={{ border: "none", overflow: "hidden" }}
            scrolling="no"
            frameBorder="0"
            allowFullScreen
            allow="autoplay; clipboard-write; encrypted-media; picture-in-picture; web-share"
            loading="lazy"
          />
        </div>
      </div>

      <div className="flex flex-col gap-1 border-t border-[#3A2A1C] px-3.5 py-3">
        <Link
          to={articlePath}
          className="text-xs font-extrabold hover:underline underline-offset-2"
          style={{ color: accent || "#E8C56A" }}
        >
          Zum Artikel →
        </Link>
        {reel.href && (
          <a
            href={reel.href}
            target="_blank"
            rel="noopener noreferrer"
            className="text-[11px] font-bold text-[#C9A45C] hover:underline underline-offset-2"
          >
            Auf Facebook öffnen →
          </a>
        )}
      </div>
    </article>
  )
}

/**
 * Season film hub: article Facebook reels grouped by Folge.
 * Falls back to null when no article videos exist (caller may show planned films).
 */
const PARCHMENT_TAG = "inline-block rounded-[10px] border-2 border-[#7A5A30] bg-[#F6ECD2]/[0.96] px-3 py-1.5 shadow-[0_3px_0_#5A3E1E]"

export function SeasonReels({ era, accent }) {
  const groups = reelsByEpisode(era)
  if (!groups.length) return null

  return (
    <section data-testid="season-reels" className="mt-10">
      <div className={`${PARCHMENT_TAG} mb-5`}>
        <h2 className="font-display font-extrabold text-2xl">Saisonfilme</h2>
        <p className="text-sm font-semibold text-[#7D6A52]">
          Kurzvideos zu den Lexikon-Artikeln — nach Folge sortiert.
        </p>
      </div>

      <div className="space-y-8">
        {groups.map(({ episode, reels }) => (
          <div key={episode?.id || "other"}>
            {episode ? (
              <div className={`${PARCHMENT_TAG} mb-3`}>
                <p className="text-[11px] font-extrabold uppercase tracking-widest" style={{ color: accent }}>
                  Folge {episode.num}
                  {episode.period ? ` · ${episode.period}` : ""}
                </p>
                <p className="font-display font-extrabold text-lg leading-tight mt-0.5">{episode.title}</p>
              </div>
            ) : (
              <p className={`${PARCHMENT_TAG} mb-3 font-display font-extrabold text-lg`}>Weitere Videos</p>
            )}

            <div className="-mx-4 flex gap-3 overflow-x-auto px-4 pb-2 sm:mx-0 sm:px-0 snap-x snap-mandatory">
              {reels.map((reel) => (
                <div key={reel.articleId} className="snap-start">
                  <ReelCard reel={reel} eraId={era.id} accent={accent} />
                </div>
              ))}
            </div>
          </div>
        ))}
      </div>
    </section>
  )
}
