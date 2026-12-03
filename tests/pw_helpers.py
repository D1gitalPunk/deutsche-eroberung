# Helper JS snippets for Playwright quiz answering (Deutsche Eroberung)
ANSWER_JS = """(want) => {
  const qtext = document.querySelector('[data-testid="quiz-question"]').innerText.trim();
  const eras = JSON.parse(localStorage.getItem('de-content'));
  let found = null;
  for (const e of eras) for (const qs of e.quests) for (const q of qs.questions) if (q.question.trim() === qtext) found = q;
  if (!found) return -2;
  const target = found.options[found.answer];
  const btns = Array.from(document.querySelectorAll('[data-testid^="quiz-option-button-"]'));
  for (let i = 0; i < btns.length; i++) {
    const t = btns[i].querySelector('span.flex-1').innerText.trim();
    if (want ? t === target : t !== target) return i;
  }
  return -1;
}"""
