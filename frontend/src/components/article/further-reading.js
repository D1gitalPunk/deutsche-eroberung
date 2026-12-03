import { Link } from "react-router-dom";

export function FurtherReading({ era, articles }) {
  if (!articles?.length) return null;
  return (
    <section className="mt-10" data-testid="article-further">
      <p className="text-xs font-extrabold uppercase tracking-widest text-[#B8692A] mb-3">Vertiefung</p>
      <div className="space-y-2">
        {articles.map((c) => (
          <Link
            key={c.id}
            to={`/spiel/epoche/${era.id}/artikel/${c.id}`}
            data-testid={`subarticle-link-${c.id}`}
            className="block rounded-lg border-2 border-[#B89B6A] px-4 py-3 font-bold hover:bg-[#EFE3C4]"
          >
            {c.title}
          </Link>
        ))}
      </div>
    </section>
  );
}
