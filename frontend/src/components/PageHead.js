export const PageHead = ({ eyebrow, title, children, compact }) => (
  <div className={`max-w-5xl mx-auto px-4 sm:px-6 ${compact ? "pt-5 pb-3 md:pt-8 md:pb-6" : "pt-8 pb-6"}`}>
    <p className="text-xs font-extrabold uppercase tracking-[0.2em] text-[#B8692A]">{eyebrow}</p>
    <h1 className="font-display font-extrabold text-4xl sm:text-5xl mt-1 text-[#2A1E14] leading-tight">{title}</h1>
    {children && <div className="mt-2 text-[#6B5A45] font-semibold max-w-2xl">{children}</div>}
  </div>
);
