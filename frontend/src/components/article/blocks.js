import { Inline } from "@/components/article/inline";
import { PromoCard } from "@/components/article/promo";

export function ArticleBlocks({ blocks, promoProducts, basePath }) {
  if (!blocks?.length) return null;
  let h2Index = 0;
  const nodes = [];

  blocks.forEach((block, i) => {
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
