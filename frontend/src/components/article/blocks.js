import { useEffect, useRef, useState } from "react";
import { Inline } from "@/components/article/inline";
import { PromoCard } from "@/components/article/promo";
import { useAuth } from "@/lib/auth";
import { VIDEO_XP } from "@/lib/game";
import { useStore } from "@/lib/store";

function facebookWatchUrl(block) {
  if (block?.href) return block.href;
  try {
    const embed = new URL(block.src);
    const target = embed.searchParams.get("href");
    return target || null;
  } catch {
    return null;
  }
}

/**
 * Portrait reel as a designed feature band (not a lonely tower in the text column).
 * md+: copy left + player right. Mobile: short pitch, then centered player.
 */
function videoSeconds(block) {
  if (Number.isFinite(block?.durationSec) && block.durationSec > 0) return block.durationSec;
  const match = String(block?.caption || "").match(/(\d+)\s*Sekunden/i);
  return match ? Number(match[1]) : 90;
}

function messageSaysEnded(data) {
  const text = typeof data === "string" ? data : JSON.stringify(data || "");
  return /finishedPlaying|video_ended|videoEnded/i.test(text);
}

export function ArticleVideo({ block, articleId }) {
  const { isAuthenticated } = useAuth();
  const { player, rewardVideo } = useStore();
  const frameRef = useRef(null);
  const granted = useRef(false);
  const rewardRef = useRef(rewardVideo);
  rewardRef.current = rewardVideo;
  const [loaded, setLoaded] = useState(false);
  const alreadyWatched = Boolean(articleId && (player.watched || []).includes(articleId));
  const seconds = videoSeconds(block);

  useEffect(() => {
    if (!isAuthenticated || !articleId || alreadyWatched || !loaded) return undefined;
    const node = frameRef.current;
    if (!node) return undefined;
    let visible = false;
    let elapsed = 0;
    let last = 0;
    let timer = 0;

    const claim = () => {
      if (granted.current) return;
      granted.current = true;
      rewardRef.current(articleId);
    };

    const tick = (now) => {
      if (last && visible && document.visibilityState === "visible") elapsed += (now - last) / 1000;
      last = now;
      if (elapsed >= seconds) claim();
      else timer = window.requestAnimationFrame(tick);
    };

    const observer = new IntersectionObserver(([entry]) => {
      visible = Boolean(entry?.isIntersecting && entry.intersectionRatio >= 0.5);
    }, { threshold: [0, 0.5, 1] });
    observer.observe(node);
    timer = window.requestAnimationFrame(tick);

    const onMessage = (event) => {
      if (!String(event.origin || "").includes("facebook.com")) return;
      if (messageSaysEnded(event.data)) claim();
    };
    window.addEventListener("message", onMessage);

    return () => {
      observer.disconnect();
      window.cancelAnimationFrame(timer);
      window.removeEventListener("message", onMessage);
    };
  }, [alreadyWatched, articleId, isAuthenticated, loaded, seconds]);

  if (!block?.src) return null;
  const width = block.width || 267;
  const height = block.height || 476;
  const watchUrl = facebookWatchUrl(block);

  return (
    <aside
      data-testid="article-video"
      className="my-8 overflow-hidden rounded-xl border-2 border-[#B89B6A] bg-[#1A110A] text-[#F6ECD2]"
    >
      <div className="grid md:grid-cols-[1fr_minmax(200px,240px)] md:items-stretch">
        <div className="flex flex-col justify-center gap-3 px-5 py-6 sm:px-7 sm:py-8">
          <p className="text-[10px] font-extrabold uppercase tracking-[0.22em] text-[#C9A45C]">Kurzvideo</p>
          <p className="font-display font-extrabold text-2xl sm:text-[1.65rem] leading-tight text-[#FBF6E8]">
            {block.title || "Zum Einstieg ansehen"}
          </p>
          <p className="text-sm sm:text-[15px] font-semibold leading-relaxed text-[#D4C4A0]">
            {block.caption || "Ein kurzer Einstieg in den Artikel — danach geht’s weiter mit den Fakten."}
          </p>
          {watchUrl && (
            <a
              href={watchUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="mt-1 inline-flex w-fit items-center gap-2 text-sm font-extrabold text-[#E8C56A] hover:underline underline-offset-2"
            >
              Auf Facebook öffnen →
            </a>
          )}
          {block.credit && (
            <p className="text-xs font-semibold text-[#8F7C62]">{block.credit}</p>
          )}
          {isAuthenticated && articleId ? (
            <p className="text-sm font-extrabold text-[#E8C56A]" data-testid="video-reward">
              {alreadyWatched ? `Video zu Ende gesehen · +${VIDEO_XP} XP` : `Sieh es bis zum Ende · +${VIDEO_XP} XP`}
            </p>
          ) : null}
        </div>

        <div className="flex justify-center md:justify-end bg-[#120C08] px-4 pb-5 pt-1 md:p-0">
          <div
            ref={frameRef}
            className="w-full max-w-[240px] overflow-hidden rounded-lg md:rounded-none md:max-w-none"
            style={{ aspectRatio: `${width} / ${height}` }}
          >
            <iframe
              src={block.src}
              onLoad={() => setLoaded(true)}
              title={block.title || "Video"}
              width={width}
              height={height}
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
      </div>
    </aside>
  );
}

export function ArticleBlocks({ blocks, promoProducts, basePath, skipVideo = false, articleId }) {
  if (!blocks?.length) return null;
  let h2Index = 0;
  const nodes = [];

  blocks.forEach((block, i) => {
    if (skipVideo && block.type === "video") return;
    if (block.type === "h2") {
      h2Index += 1;
      nodes.push(
        <h2 key={i} id={block.id || undefined} className="font-display font-extrabold text-2xl sm:text-3xl mt-12 mb-4 text-[#2A1E14] scroll-mt-24">
          {block.text}
        </h2>,
      );
      if (h2Index === 1 && promoProducts?.[1]) {
        nodes.push(<PromoCard key={`promo-in-text-${i}`} product={promoProducts[1]} basePath={basePath} slot="in-text" />);
      }
      return;
    }

    if (block.type === "promo") {
      const product = promoProducts?.[block.index ?? 2];
      if (product) nodes.push(<PromoCard key={i} product={product} basePath={basePath} slot={block.slot || "mid"} />);
      return;
    }

    if (block.type === "h3") {
      nodes.push(
        <h3 key={i} className="font-display font-extrabold text-xl mt-8 mb-3 text-[#2A1E14]">
          {block.text}
        </h3>,
      );
      return;
    }

    if (block.type === "p") {
      nodes.push(
        <p key={i} className="text-[17px] leading-[1.8] text-[#4A3A2A] font-medium mb-5">
          <Inline text={block.text} />
        </p>,
      );
      return;
    }

    if (block.type === "callout") {
      nodes.push(
        <aside key={i} className="my-6 rounded-lg border-l-4 border-[#8A2F2F] bg-[#FBF6E8] px-5 py-4 text-[16px] leading-relaxed font-semibold text-[#4A3A2A]">
          <Inline text={block.text} />
        </aside>,
      );
      return;
    }

    if (block.type === "table") {
      nodes.push(
        <div key={i} className="my-8 overflow-x-auto rounded-xl border-2 border-[#B89B6A]">
          {block.caption && <p className="bg-[#EFE3C4] px-4 py-2 text-xs font-extrabold uppercase tracking-widest text-[#7D6A52]">{block.caption}</p>}
          <table className="w-full text-left text-sm">
            {block.headers?.length > 0 && (
              <thead>
                <tr className="bg-[#EADBB5]">
                  {block.headers.map((h) => (
                    <th key={h} className="px-4 py-3 font-extrabold text-[#2A1E14]">{h}</th>
                  ))}
                </tr>
              </thead>
            )}
            <tbody>
              {(block.rows || []).map((row, ri) => (
                <tr key={ri} className={ri % 2 ? "bg-[#FBF6E8]" : "bg-[#F6ECD2]"}>
                  {row.map((cell, ci) => (
                    <td key={ci} className="px-4 py-3 font-semibold text-[#4A3A2A] align-top">
                      <Inline text={cell} />
                    </td>
                  ))}
                </tr>
              ))}
            </tbody>
          </table>
        </div>,
      );
      return;
    }

    if (block.type === "stats") {
      nodes.push(
        <div key={i} className="my-8 grid grid-cols-2 sm:grid-cols-3 gap-3">
          {(block.items || []).map((item) => (
            <div key={item.label} className="rounded-xl border-2 border-[#B89B6A] bg-[#FBF6E8] p-4 text-center">
              <p className="font-display font-extrabold text-xl sm:text-2xl text-[#8A2F2F] leading-tight">{item.value}</p>
              <p className="text-xs font-bold text-[#6B5A45] mt-1">{item.label}</p>
            </div>
          ))}
        </div>,
      );
      return;
    }

    if (block.type === "figure") {
      nodes.push(
        <figure key={i} className="my-8">
          <img
            src={block.src}
            alt={block.alt || ""}
            width={block.width}
            height={block.height}
            className="w-full rounded-xl border-2 border-[#B89B6A] object-cover"
            loading="lazy"
          />
          {(block.caption || block.credit) && (
            <figcaption className="mt-2 text-sm font-semibold text-[#7D6A52]">
              {block.caption}
              {block.credit && <span className="block text-xs mt-0.5 opacity-80">{block.credit}</span>}
            </figcaption>
          )}
        </figure>,
      );
      return;
    }

    if (block.type === "video") {
      nodes.push(<ArticleVideo key={i} block={block} articleId={articleId} />);
      return;
    }

    if (block.type === "timeline") {
      nodes.push(
        <ol key={i} className="my-8 space-y-4 border-l-2 border-[#C9A45C] pl-5">
          {(block.items || []).map((item) => (
            <li key={item.year} className="relative">
              <span className="absolute -left-[1.4rem] top-1.5 h-2.5 w-2.5 rounded-full bg-[#8A2F2F] border-2 border-[#F6ECD2]" />
              <p className="text-xs font-extrabold uppercase tracking-widest text-[#8A2F2F]">{item.year}</p>
              <p className="text-[16px] font-semibold text-[#4A3A2A] mt-1 leading-relaxed"><Inline text={item.text} /></p>
            </li>
          ))}
        </ol>,
      );
    }
  });

  return <div data-testid="article-body">{nodes}</div>;
}
