# Deutsche Eroberung – Game Redesign

A bright, playful German history game in the style of a mobile game. You follow a winding path of levels through German history and earn stars, chests, ranks and streaks, with a cheerful guide character beside you.
The encyclopedia content stays, but reading and quizzing now feel like playing a game rather than browsing a reference site.

## Who it's for
- Students (Sekundarstufe) who need short, rewarding practice sessions
- Casual quiz players who come back every day for missions and streaks
- History fans who want to "complete" every era

## Core features and experience

**Level path (replaces the plain era grid)**
- Each season is a winding path of round level bubbles, one per episode, like Duolingo.
- Levels unlock in order. Locked levels are grey, the current one pulses, and finished ones show 1–3 stars.
- A treasure chest sits at the end of each season and opens when every episode is passed.
- Seasons without content appear as locked "coming soon" islands.

**Quiz gameplay**
- 3 hearts per quest. A wrong answer or running out of time costs one heart. With no hearts left, the run fails and can be retried.
- Combo meter: answers in a row multiply the XP earned (x2, x3…), with a flame effect.
- Time bonus: a 20-second ring per question, and faster answers give more XP.
- Stars: 1 star for passing (70%+), 2 stars for 85%+, 3 stars for no mistakes.
- Big animated feedback: green burst and bounce for right answers, red shake for wrong ones.
- End screen with confetti, an XP counter that ticks up, stars that fly in one by one, and buttons to retry or go to the next level.

**Ranks and level-ups**
- XP fills a progress bar towards the next of 10 ranks: Knecht → Bauer → Bürger → Ritter → Burgvogt → Graf → Herzog → Kurfürst → König → Kaiser.
- Each rank-up shows a full-screen celebration with the new rank emblem.

**Treasure chests and rewards**
- A chest is earned for finishing a season, completing all daily missions, and reaching streak milestones (3, 7, 30 days).
- Opening a chest plays an animation and gives a reward: bonus XP, a streak freeze (protects your streak for one missed day), a heart refill, or a collectible history card (for example "Karl der Große").
- Collected cards appear in a card collection on the profile.

**Daily missions and streaks**
- 3 missions a day, for example "Answer 10 questions", "Get a 5-combo", "Read 1 article".
- Each completed mission gives XP. Completing all three gives a chest.
- A flame streak counter shows in the header, with a 7-day week view and a reminder when today's streak isn't secured yet.
- The daily, weekly and monthly quizzes stay, presented as challenge cards with their rewards.

**Duels (sample opponents)**
- "Duel" mode: pick an opponent from a list and both of you answer the same 5 questions.
- The opponent's answers and times are simulated, so it feels like a live match.
- A winner screen awards duel trophies, and the duel record shows on the profile.

**Guide character**
- A friendly illustrated guide: a young "Chronistin" (chronicler) with a quill and a book.
- She appears in a speech bubble when an episode starts (a one-line teaser), reacts to right and wrong answers, cheers on level-ups, and points out daily missions.
- She has a few poses: happy, thinking, surprised, celebrating.

**Sound**
- Short effects for right and wrong answers, combos, stars, chest opening and rank-ups.
- A mute button in the header, remembered between visits.

**Kept from the current version**
- All articles, episodes, sources and the admin area keep working.
- Reading an article now gives XP and counts towards missions.
- The leaderboard shows ranks, stars and duel trophies.

## User flow
1. Open the home screen: the guide greets you, with your rank bar, streak flame, today's 3 missions and a big "Weiterspielen" (continue) button.
2. Tap Continue to open the level path at your current episode.
3. Tap a level to see a card with the episode summary, its articles (optional reading, gives XP) and a "Start" button.
4. Play the quiz with hearts, combo and timer, plus guide reactions and sounds.
5. The end screen shows stars, XP and mission progress, then a possible rank-up or chest.
6. The next level unlocks on the path. Finishing a season opens its treasure chest.
7. Any time: daily challenge, duel, profile (rank, cards, badges, duel record), leaderboard.

## UI/UX feel
- Bright and friendly: a light, warm background with saturated colours (sunny yellow, sky blue, grass green, tomato red), with each season having its own colour.
- Chunky rounded buttons with a 3D "press" bottom edge, big rounded cards, and a thick rounded display font.
- Lots of motion: bouncing bubbles, a pulsing current level, confetti, coins and XP flying to the header bar, a shaking wrong answer.
- Mobile first: a bottom tab bar on phones (Lernen, Missionen, Duell, Rangliste, Profil) and a sidebar layout on desktop.
- The NS-Zeit season keeps its serious tone: muted colours, no confetti or joke reactions, and a guide line that is respectful and factual.
- All site text stays German.

## Implementation phases

**Phase 1 – MVP (built now)**
- New bright visual design across the whole site, including the bottom tab bar on mobile.
- Level path for Seasons 00 and 01, with the other seasons shown as locked islands.
- Quiz with hearts, combo, time bonus, stars, sounds with mute, and an animated end screen.
- XP with 10 ranks and a rank-up celebration.
- Daily missions, streak flame with week view, and treasure chests with rewards (bonus XP, streak freeze, heart refill, history cards).
- Guide character (generated illustrations in 4 poses) with reactions.
- Duels against simulated sample opponents.
- Profile with rank, card collection, duel record and badges. Leaderboard restyled.
- Admin area and article pages restyled to match.

**Phase 2**
- Real accounts and a database, so progress, leaderboards and duels are shared.
- Real duels against other players (asynchronous: challenge a friend, they answer later).
- Episodes for more seasons; a season finale event.

**Phase 3**
- Installable app (PWA) with push reminders for streaks.
- Teacher mode (class leaderboards, assigned levels), shareable result images, premium extras.

## Assumptions
- The site stays frontend-only for now. Progress is saved in the browser, duel opponents and other leaderboard players are simulated, and this is labelled clearly.
- Hearts reset on each quest attempt. There is no waiting timer for hearts, so nobody gets blocked from learning.
- Star thresholds: 70% for 1 star, 85% for 2 stars, 100% for 3 stars. Passing (1 star) unlocks the next level.
- Episodes must be played in order within a season, but all seasons with content are open from the start.
- Reading articles is optional and gives a small amount of XP.
- The guide is an original illustrated character, not a real historical person.
- Sound is on by default, with a mute button.
- The existing dark gold design is replaced entirely by the bright style.
- Existing quiz content is reused unchanged. No new seasons get content in this phase.
