export function ArticleSources({ sources }) {
  if (!sources?.length) return null;
  return (
    <section data-testid="article-sources" className="mt-10 rounded-xl bg-[#E3D4B0] p-5 sm:p-6">
      <p className="text-xs font-extrabold uppercase tracking-widest text-[#7D6A52] mb-2">Quellen & Literatur</p>
      <ul className="text-sm text-[#4A3A2A] font-semibold space-y-1.5 list-disc pl-5">
        {sources.map((x, i) => <li key={i}>{x}</li>)}
      </ul>
    </section>
  );
}
