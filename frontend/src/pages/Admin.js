import { useState } from "react";
import { toast } from "sonner";
import { useStore } from "@/lib/store";
import { PageHead } from "@/components/PageHead";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Button } from "@/components/ui/button";
import { ArticleEditor } from "@/components/admin/ArticleEditor";
import { QuestionManager } from "@/components/admin/QuestionManager";
import { FilmPlanner } from "@/components/admin/FilmPlanner";

export default function Admin() {
  const { eras, resetContent } = useStore();
  const [eraId, setEraId] = useState(eras[1].id);
  const era = eras.find((e) => e.id === eraId);
  return (
    <>
      <PageHead eyebrow="Redaktion" title="Admin-Bereich">Artikel, Quizfragen und Filme pflegen. Nur für freigeschaltete Konten. Im Prototyp werden Änderungen nur in diesem Browser gespeichert.</PageHead>
      <div className="max-w-7xl mx-auto px-5 lg:px-10">
        <div className="flex flex-wrap items-center gap-3 mb-8">
          <Select value={eraId} onValueChange={setEraId}>
            <SelectTrigger data-testid="admin-era-select" className="w-80 bg-[#F5EAD0]"><SelectValue /></SelectTrigger>
            <SelectContent>{eras.map((e) => <SelectItem key={e.id} value={e.id}>Epoche {e.num}: {e.title}</SelectItem>)}</SelectContent>
          </Select>
          <Button data-testid="admin-reset-content" variant="outline" className="bg-transparent border-[#B89B6A]" onClick={() => { resetContent(); toast("Inhalte auf Ausgangsstand zurückgesetzt"); }}>Inhalte zurücksetzen</Button>
        </div>
        <Tabs defaultValue="artikel">
          <TabsList className="bg-[#F5EAD0]">
            <TabsTrigger value="artikel" data-testid="admin-tab-articles">Artikel-Editor</TabsTrigger>
            <TabsTrigger value="fragen" data-testid="admin-tab-questions">Quizfragen</TabsTrigger>
            <TabsTrigger value="filme" data-testid="admin-tab-films">Filmplanung</TabsTrigger>
          </TabsList>
          <TabsContent value="artikel" className="mt-6"><ArticleEditor key={era.id} era={era} /></TabsContent>
          <TabsContent value="fragen" className="mt-6"><QuestionManager key={era.id} era={era} /></TabsContent>
          <TabsContent value="filme" className="mt-6"><FilmPlanner key={era.id} era={era} /></TabsContent>
        </Tabs>
      </div>
    </>
  );
}
