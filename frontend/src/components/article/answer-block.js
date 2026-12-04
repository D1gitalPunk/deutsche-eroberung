import { Inline } from "@/components/article/inline";

/** Quotable 40–60 word answer block (H2 + paragraph) before „Das Wichtigste“. */
export function AnswerBlock({ heading, text }) {
  if (!heading || !text) return null;
  return (
    <section data-testid="article-answer" className="mt-8 mb-2">
      <h2 className="font-display font-extrabold text-2xl leading-snug text-[#2A1E14]">{heading}</h2>
      <p className="mt-3 text-[17px] leading-[1.8] text-[#4A3A2A] font-medium">
        <Inline text={text} />
      </p>
    </section>
  );
}
