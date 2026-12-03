import { ChevronRight } from "lucide-react";
import { Inline } from "@/components/article/inline";

export function ArticleFaq({ items }) {
  if (!items?.length) return null;
  return (
    <section data-testid="article-faq" className="mt-12">
      <h2 className="font-display font-extrabold text-2xl sm:text-3xl text-[#2A1E14]">Häufige Fragen</h2>
      <div className="mt-5 space-y-3">
        {items.map((item) => (
          <details key={item.q} className="group rounded-xl border-2 border-[#B89B6A] bg-[#FBF6E8] p-4 sm:p-5">
            <summary className="font-display font-extrabold cursor-pointer list-none flex items-center justify-between gap-3 text-[#2A1E14]">
              {item.q}
              <ChevronRight className="w-5 h-5 shrink-0 text-[#8F7C62] group-open:rotate-90 transition-transform" />
            </summary>
            <p className="mt-3 text-[16px] font-semibold text-[#5A4A38] leading-relaxed">
              <Inline text={item.a} />
            </p>
          </details>
        ))}
      </div>
    </section>
  );
}
