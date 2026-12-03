import { Inline } from "@/components/article/inline";

export function Takeaways({ items }) {
  if (!items?.length) return null;
  return (
    <section data-testid="article-takeaways" className="my-8 rounded-xl border-2 border-[#C9A45C] bg-[#FBF6E8] p-5 sm:p-6">
      <p className="text-[11px] font-extrabold uppercase tracking-[0.2em] text-[#8A2F2F]">Das Wichtigste</p>
      <ol className="mt-3 space-y-2.5 list-decimal pl-5 text-[16px] leading-relaxed text-[#4A3A2A] font-medium">
        {items.map((item, i) => (
          <li key={i}><Inline text={item} /></li>
        ))}
      </ol>
    </section>
  );
}
