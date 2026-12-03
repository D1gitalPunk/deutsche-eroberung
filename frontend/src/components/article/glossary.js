export function Glossary({ items }) {
  if (!items?.length) return null;
  return (
    <section data-testid="article-glossary" className="my-8 rounded-xl bg-[#EFE3C4] p-5 sm:p-6">
      <p className="text-[11px] font-extrabold uppercase tracking-[0.2em] text-[#7D6A52]">Begriffe in diesem Artikel</p>
      <dl className="mt-3 space-y-3">
        {items.map((item) => (
          <div key={item.term}>
            <dt className="font-display font-extrabold text-[#2A1E14]">{item.term}</dt>
            <dd className="text-sm font-semibold text-[#5A4A38] mt-0.5 leading-relaxed">{item.text}</dd>
          </div>
        ))}
      </dl>
    </section>
  );
}
