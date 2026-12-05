# Deutsche Eroberung

Free-to-play Browser-Lernspiel zur deutschen Geschichte: 12 Epochen, Levelpfade mit Herzen/Combo/Timer, XP und 10 Ränge (Knecht → Kaiser), Tagesmissionen, Serien, Schatztruhen, Geschichtskarten, Duelle und Lexikon. Zum Spielen ist ein **kostenloses Konto** nötig. **Startseite, Shop und Lexikon-Artikel** (Saison- und Artikelseiten) sind öffentlich lesbar.

## Infrastruktur

| Service | Link |
|---|---|
| GitHub | https://github.com/D1gitalPunk/deutsche-eroberung |
| Live domain | https://deutscheeroberung.de (www → same app) |
| Live (DO default) | https://deutsche-eroberung-6w5tq.ondigitalocean.app |
| Supabase | https://dsmuppbjgsfndseuvpts.supabase.co (project `deutsche-eroberung`, `eu-central-1`) |
| App spec | `.do/app.yaml` |

DO app id: `d5bee86c-fad6-422b-8033-de47333fae5c` · Supabase ref: `dsmuppbjgsfndseuvpts`

Local env: copy `frontend/.env.example` → `frontend/.env` (Supabase URL + anon key). Auth and progress use **Supabase** (`profiles`, `player_progress`, `leaderboard_stats`); never set `REACT_APP_AUTH_BYPASS` in production.

Redeploy note: App Platform currently clones via public git URL (no auto-deploy-on-push). After granting the DigitalOcean GitHub App access to this repo, switch sources to `github:` for deploy-on-push.

## Start (lokal)

```powershell
npm run dev        # http://localhost:3000  (from project root)
# or: cd frontend && npm start
```

- `/` – Landing Page (Spielvorstellung, Epochen, Shop-Teaser, Ränge, FAQ)
- `/registrieren` / `/anmelden` – kostenloses Konto (Supabase Auth)
- `/shop` – öffentlicher Webshop (Printful on-demand Merch)
- `/spiel/epoche/:eraId` – öffentliche Saisonseite (Lexikon nach Folgen, Überblick)
- `/spiel/epoche/:eraId/artikel/:articleId` – öffentliche Lexikon-Artikel (SEO-prerendered)
- `/spiel` – das Spiel (nur mit Session; Feldzug, Missionen, Duell, Shop, Profil, …)
- `/spiel/shop` – derselbe Shop eingebettet in der App-Navigation
- Alte Preview-URLs (`/epoche/...`, `/missionen`, `/admin`, …) leiten automatisch nach `/spiel/...` um.

## SEO & Prerender

`npm run build` führt nach `craco build` `scripts/prerender.mjs` aus: statische HTML-Dateien für alle Saison- und Artikelseiten, plus `sitemap.xml` und `robots.txt`. Canonical-Basis-URL:

```env
REACT_APP_SITE_URL=https://deine-domain.de
```

(Default-Fallback im Code: `https://deutsche-eroberung.de`.)

Lange SEO-Artikel liegen unter `frontend/src/data/articles/` (z. B. Neandertaler) und nutzen Blockformat + Merch-Promos aus dem Shop-Katalog.

## Konten & Fortschritt (Supabase)

- **Auth:** `frontend/src/lib/auth.js` → Supabase email/password. `/spiel` und Quests brauchen Login; Lexikon-Artikel bleiben öffentlich.
- **Profil:** `public.profiles` (Trigger `handle_new_user` bei Signup) inkl. XP/Sterne/Trophäen für die Rangliste.
- **Spielstand:** `public.player_progress.state` (JSON, trusted-client Sync) – Levels, Missionen, Karten, Duelle.
- **Lokal bleiben:** Lexikon-Cache (`de-content`), Mute, Warenkorb.
- Schema snapshots: `supabase/migrations/`.

Tests & Build:

```powershell
cd frontend
npm test -- --watchAll=false   # Regel-Tests (src/lib/game.test.js u. a.)
npm run build                  # inkl. Prerender
```

## Struktur

- `frontend/src/pages` – Landing, Learn (Feldzug), Season/Article/Quest, Missionen, Duell, Rangliste, Profil, Redaktion
- `frontend/src/lib/game.js` – reine Spielregeln (Ränge, Sterne 70/85/100 %, Missionspool, Gegner, Karten, Abzeichen)
- `frontend/src/lib/store.js` – Spieler-State (lokal gecacht + Supabase Sync) und Lexikon-Cache (`de-content`)
- `frontend/src/lib/auth.js` / `player-sync.js` – Supabase Auth + Progress/Rangliste
- `supabase/migrations/` – Postgres schema (profiles, player_progress, leaderboard view)
- `frontend/src/lib/seo.js` – Title/Description/JSON-LD Builder
- `frontend/src/data` – Epochen-, Artikel- und Fragedaten
- `frontend/src/data/articles` – SEO-Langartikel
- `frontend/public/guide/season-XX` – Strichmännchen-Begleiter je Saison (Posen: happy, thinking, surprised, celebrating, sad; Liste in `frontend/src/lib/guide.js`); `frontend/src/assets` – Karte & Landing-Key-Art
- `frontend/public/articles` – Artikel-Illustrationen
- `backend/` – FastAPI mit optionalem Printful-Proxy (`/api/shop/*`)
- `frontend/src/data/shop-catalog.js` – lokaler Merch-Katalog (Fallback ohne Printful-Token)
- `frontend/src/lib/cart.js` – Warenkorb (localStorage)

## Printful Webshop

Der Shop nutzt die [Printful Sync Products & Orders API](https://developers.printful.com/docs/). Ohne Token zeigt die UI den kuratierten Katalog und speichert Checkout als Demo-Vorbestellung.

1. In Printful ein Store anlegen und Sync-Produkte anlegen.
2. Private API Token (und ggf. Store-ID für Account-Token) in `backend/.env`:

```env
PRINTFUL_API_TOKEN=your_token
PRINTFUL_STORE_ID=optional_store_id
```

3. Backend starten (`cd backend && uvicorn server:app --reload --port 8000`).
4. Optional im Frontend: `REACT_APP_API_URL=http://localhost:8000` in `frontend/.env`.

Endpoints: `GET /api/shop/products`, `GET /api/shop/products/{id}`, `POST /api/shop/checkout` (legt standardmäßig einen Printful-**Entwurf** an; Zahlung separat).
