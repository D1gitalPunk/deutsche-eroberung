import { useState } from "react";
import { toast } from "sonner";
import { Plus, Trash2 } from "lucide-react";
import { useStore } from "@/lib/store";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Button } from "@/components/ui/button";

const blank = (era) => ({
  id: `artikel-${Date.now()}`,
  episode: era.episodes?.[0]?.id || null,
  parent: null,
  title: "",
  summary: "",
  body: [""],
  sources: [],
});

export const ArticleEditor = ({ era }) => {
  const { updateEra } = useStore();
  const [selId, setSelId] = useState(era.articles[0]?.id || null);
  const sel = era.articles.find((a) => a.id === selId);
  const [form, setForm] = useState(
    sel ? { ...sel, bodyText: (sel.body || []).join("\n\n"), sourcesText: (sel.sources || []).join("\n") } : null,
  );

  const open = (a) => {
    setSelId(a.id);
    setForm({ ...a, bodyText: (a.body || []).join("\n\n"), sourcesText: (a.sources || []).join("\n") });
  };

  const save = () => {
    const { bodyText, sourcesText, ...rest } = form;
    const art = {
      ...rest,
      id: form.id,
      episode: form.episode || null,
      parent: form.parent || null,
      title: form.title,
      summary: form.summary,
      body: bodyText.split(/\n\s*\n/).filter(Boolean),
      sources: sourcesText.split("\n").filter(Boolean),
    };
    // Keep rich SEO fields (blocks, faq, questions, …) unless this is a plain new article
    if (!art.blocks) {
      delete art.blocks;
      delete art.takeaways;
      delete art.glossary;
      delete art.faq;
      delete art.seo;
      delete art.headline;
      delete art.promo;
      delete art.questions;
    }
    const exists = era.articles.some((a) => a.id === art.id);
    updateEra(era.id, { articles: exists ? era.articles.map((a) => (a.id === art.id ? art : a)) : [...era.articles, art] });
    setSelId(art.id);
    toast.success("Artikel gespeichert");
  };

  const remove = () => {
    updateEra(era.id, {
      articles: era.articles
        .filter((a) => a.id !== form.id)
        .map((a) => (a.parent === form.id ? { ...a, parent: null } : a)),
    });
    setForm(null);
    setSelId(null);
    toast("Artikel gelöscht");
  };

  const isRich = Boolean(form?.blocks?.length);

  return (
    <div className="grid lg:grid-cols-[280px_1fr] gap-6">
      <div className="border border-[#B89B6A]/70 rounded-md p-3 space-y-1 self-start" data-testid="admin-article-list">
        {era.articles.map((a) => (
          <button
            key={a.id}
            onClick={() => open(a)}
            data-testid={`admin-article-item-${a.id}`}
            className={`w-full text-left text-sm px-3 py-2 rounded ${a.id === selId ? "bg-[#D3D9DC] text-[#1F4266]" : "hover:bg-[#E3D4B0]"} ${a.parent ? "pl-6" : ""}`}
          >
            {a.title || "(ohne Titel)"}
            {a.blocks?.length ? " · SEO" : ""}
          </button>
        ))}
        <Button
          data-testid="admin-article-new"
          size="sm"
          variant="ghost"
          className="w-full justify-start text-[#1F4266]"
          onClick={() => {
            const b = blank(era);
            setSelId(b.id);
            setForm({ ...b, bodyText: "", sourcesText: "" });
          }}
        >
          <Plus className="w-4 h-4 mr-1" />Neuer Artikel
        </Button>
      </div>
      {form ? (
        <div className="space-y-4 border border-[#B89B6A]/70 rounded-md p-6" data-testid="admin-article-editor-form">
          <Input data-testid="admin-article-title" placeholder="Titel" value={form.title} onChange={(e) => setForm({ ...form, title: e.target.value })} />
          <Input data-testid="admin-article-summary" placeholder="Kurzbeschreibung" value={form.summary} onChange={(e) => setForm({ ...form, summary: e.target.value })} />
          {era.episodes && (
            <select
              data-testid="admin-article-episode"
              value={form.episode || ""}
              onChange={(e) => setForm({ ...form, episode: e.target.value })}
              className="w-full h-9 rounded-md border border-input bg-transparent px-3 text-sm"
            >
              {era.episodes.map((e) => (
                <option key={e.id} value={e.id} className="bg-[#F5EAD0]">Folge {e.num}: {e.title}</option>
              ))}
            </select>
          )}
          <select
            data-testid="admin-article-parent"
            value={form.parent || ""}
            onChange={(e) => setForm({ ...form, parent: e.target.value || null })}
            className="w-full h-9 rounded-md border border-input bg-transparent px-3 text-sm"
          >
            <option value="" className="bg-[#F5EAD0]">Hauptartikel (keine Überordnung)</option>
            {era.articles.filter((a) => !a.parent && a.id !== form.id).map((a) => (
              <option key={a.id} value={a.id} className="bg-[#F5EAD0]">Unterartikel von: {a.title}</option>
            ))}
          </select>
          {isRich ? (
            <div className="rounded-md border border-[#B89B6A] bg-[#EFE3C4] p-4 text-sm font-semibold text-[#4A3A2A]">
              Dieser Artikel nutzt das SEO-Blockformat ({form.blocks.length} Blöcke, {form.faq?.length || 0} FAQ).
              Der Fließtext hier dient nur als Kurzfassung; Blockinhalt bitte in der Quelldatei pflegen.
            </div>
          ) : null}
          <Textarea
            data-testid="admin-article-body"
            rows={10}
            placeholder="Text (Absätze mit Leerzeile trennen)"
            value={form.bodyText}
            onChange={(e) => setForm({ ...form, bodyText: e.target.value })}
          />
          <Textarea
            data-testid="admin-article-sources"
            rows={3}
            placeholder="Quellen (eine pro Zeile)"
            value={form.sourcesText}
            onChange={(e) => setForm({ ...form, sourcesText: e.target.value })}
          />
          <div className="flex gap-2">
            <Button data-testid="admin-article-save" disabled={!form.title.trim()} onClick={save} className="btn3d bg-[#4F7A3A] [--edge:#34522A] text-white hover:bg-[#4F7A3A]">
              Speichern
            </Button>
            <Button data-testid="admin-article-delete" variant="outline" onClick={remove} className="bg-transparent border-[#B98377] text-[#6E1F1B]">
              <Trash2 className="w-4 h-4 mr-1" />Löschen
            </Button>
          </div>
        </div>
      ) : (
        <p className="text-[#7D6A52] text-sm">Artikel auswählen oder neu anlegen.</p>
      )}
    </div>
  );
};
