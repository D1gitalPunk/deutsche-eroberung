import { Link } from "react-router-dom";

/** Next-article links (replaces navigation FAQs). */
export function Weiterlesen({ eraId, links }) {
  if (!links?.length) return null;
  return (
    <section className="mt-10" data-testid="article-weiterlesen">
      <p className="text-xs font-extrabold uppercase tracking-widest text-[#B8692A] mb-3">Weiterlesen</p>
      <div className="space-y-2">
        {links.map((link) => (
          <Link
            key={link.id}
            to={`/spiel/epoche/${eraId}/artikel/${link.id}`}
            data-testid={`weiterlesen-link-${link.id}`}
            className="block rounded-lg border-2 border-[#B89B6A] px-4 py-3 font-bold hover:bg-[#EFE3C4]"
          >
            {link.label}
          </Link>
        ))}
      </div>
    </section>
  );
}
