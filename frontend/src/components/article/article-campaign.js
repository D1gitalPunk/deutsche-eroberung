import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import { ArrowLeft, Swords } from "lucide-react";
import { useStore } from "@/lib/store";
import { SEASON_STYLE, starsFor } from "@/lib/game";
import { GameQuiz } from "@/components/GameQuiz";
import { Seo } from "@/components/seo";
import { ArticleBlocks } from "@/components/article/blocks";
import { Glossary } from "@/components/article/glossary";
import { ArticleFaq } from "@/components/article/faq";
import { ArticleSources } from "@/components/article/sources";
import { CampaignBar } from "@/components/CampaignBar";
import {
  checkpointPassed,
  readableCheckpointCount,
  sliceCheckpoints,
} from "@/lib/checkpoints";

export function ArticleCampaign({ era, art, seo, products, basePath }) {
  const { eras, player, finishQuest } = useStore();
  const steps = sliceCheckpoints(art);
  const readable = readableCheckpointCount(art, player.results);
  const [index, setIndex] = useState(0);
  const [chosen, setChosen] = useState(false);
  const [failed, setFailed] = useState(false);
  const [quizStarted, setQuizStarted] = useState(false);
  const [attempt, setAttempt] = useState(0);

  useEffect(() => {
    if (!chosen) setIndex(Math.max(readable - 1, 0));
  }, [readable, chosen]);

  const step = steps[index];
  const cleared = checkpointPassed(player.results[step.questId]);
  const clearedCount = steps.filter((item) => checkpointPassed(player.results[item.questId])).length;
  const style = SEASON_STYLE[era.num];
  const boss = era.quests?.find((quest) => !quest.article && quest.status === "aktiv" && quest.questions?.length && quest.episode === art.episode) || null;
  const bossHref = boss ? `/spiel/epoche/${era.id}/quest/${boss.id}` : null;
  const isLast = index === steps.length - 1;

  const openStep = (next) => {
    if (next >= readable) return;
    setChosen(true);
    setFailed(false);
    setQuizStarted(false);
    setIndex(next);
  };

  const onFinish = (result) => {
    const ok = checkpointPassed({ score: result.correct, total: result.total });
    const stars = ok ? Math.max(1, starsFor(result.correct, result.total, false)) : 0;
    finishQuest(era, step.questId, {
      correct: result.correct,
      total: result.total,
      stars,
      xp: result.xp,
      maxCombo: result.maxCombo,
    });
    if (!ok) {
      setFailed(true);
      setQuizStarted(false);
      return;
    }
    setFailed(false);
    setQuizStarted(false);
    if (!isLast) {
      setChosen(true);
      setIndex(index + 1);
    }
  };

  return (
    <article className="relative mx-auto max-w-2xl px-4 pb-16 pt-6 sm:px-6" data-testid="article-lesson">
      <Seo {...seo} />
      <CampaignBar eras={eras} results={player.results} />
      <Link
        to={`/spiel/epoche/${era.id}`}
        data-testid="article-back-link"
        className="mt-3 inline-flex items-center gap-2 rounded-[10px] border-2 border-[#7A5A30] bg-[#F6ECD2]/[0.96] px-3 py-1.5 text-sm font-extrabold text-[#5A3E1E] shadow-[0_3px_0_#5A3E1E]"
      >
        <ArrowLeft className="h-4 w-4" />Saison {era.num}: {era.title}
      </Link>

      <div className="card-game mt-4 p-5 sm:p-8">
        <p className="text-[11px] font-extrabold uppercase tracking-widest text-[#8A2F2F]" data-testid="checkpoint-count">
          Abschnitt {index + 1} von {steps.length}
        </p>
        <div className="mt-2 h-2.5 overflow-hidden rounded-sm border border-[#7A5A30] bg-[#3A2A1C]" data-testid="checkpoint-bar">
          <div className="h-full" style={{ width: `${(clearedCount / steps.length) * 100}%`, background: style.c }} />
        </div>
        <div className="mt-3 flex flex-wrap gap-2">
          {steps.map((item, itemIndex) => (
            <button
              key={item.id}
              type="button"
              disabled={itemIndex >= readable}
              onClick={() => openStep(itemIndex)}
              data-testid={`checkpoint-tab-${item.id}`}
              className={`rounded-full border-2 px-3 py-1 text-xs font-extrabold ${itemIndex === index ? "border-[#5A3E1E] bg-[#EADBB5] text-[#2A1E14]" : "border-[#B89B6A] bg-[#F6ECD2] text-[#5A3E1E]"} disabled:opacity-40`}
            >
              {item.title}
            </button>
          ))}
        </div>

        <h1 className="mt-4 font-display text-3xl font-extrabold leading-tight text-[#2A1E14]">{step.title}</h1>
        <ArticleBlocks blocks={step.blocks} promoProducts={products} basePath={basePath} articleId={art.id} />

        {cleared ? (
          <div className="mt-6 space-y-3" data-testid="checkpoint-passed">
            <p className="font-extrabold text-[#34522A]">Abschnitt bestanden.</p>
            {isLast && bossHref ? (
              <Link to={bossHref} data-testid="article-quest-cta" className="btn3d flex items-center justify-center gap-3 py-4 text-lg text-white" style={{ background: style.c, "--edge": style.d }}>
                <Swords className="h-5 w-5" />Wissen beweisen
              </Link>
            ) : null}
            {!isLast ? (
              <button type="button" data-testid="checkpoint-next" onClick={() => openStep(index + 1)} className="btn3d w-full py-3 text-white" style={{ background: style.c, "--edge": style.d }}>
                Nächster Abschnitt
              </button>
            ) : null}
          </div>
        ) : failed ? (
          <button
            type="button"
            data-testid="checkpoint-retry"
            onClick={() => { setFailed(false); setQuizStarted(true); setAttempt((value) => value + 1); }}
            className="btn3d mt-6 w-full py-3 text-white"
            style={{ background: "#9E2F2A", "--edge": "#6E1F1B" }}
          >
            Nochmal versuchen
          </button>
        ) : quizStarted ? (
          <div className="mt-6">
            <GameQuiz
              key={`${step.id}-${attempt}`}
              embedded
              questions={step.questions}
              hearts={null}
              color={style.c}
              onFinish={onFinish}
            />
          </div>
        ) : (
          <div className="mt-6 rounded-xl border-2 border-[#B89B6A] bg-[#FBF6E8] p-5" data-testid="checkpoint-ready">
            <p className="font-semibold text-[#5A3E1E]">
              Lies den Abschnitt in Ruhe. Das Quiz startet erst, wenn du bereit bist · {step.questions.length} Fragen
            </p>
            <button
              type="button"
              data-testid="checkpoint-start"
              onClick={() => { setQuizStarted(true); setAttempt((value) => value + 1); }}
              className="btn3d mt-4 w-full py-4 text-lg text-white"
              style={{ background: style.c, "--edge": style.d }}
            >
              Quiz starten
            </button>
          </div>
        )}
      </div>

      <details className="card-game mt-4 p-5" data-testid="article-sources-toggle">
        <summary className="cursor-pointer font-display text-lg font-extrabold text-[#2A1E14]">Quellen & Lexikon</summary>
        <Glossary items={art.glossary} />
        <ArticleFaq items={art.faq} />
        <ArticleSources sources={art.sources} />
      </details>
    </article>
  );
}
