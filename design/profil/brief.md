# Brief: Profil (`/spiel/profil`)

Approved by Istvan on 04.12.2026. Direction: name editing moves into the top identity card. Heimat and Banner become short rows there. The full Heimat map and the banner picker stay, closed until "Ändern".

This brief is for the build. Do not change game mechanics, data, or article facts.

## Goal

A player can change their display name without scrolling past the Heimat map, the stats, the banner picker, the card collection, the duel record and the badges.

Keep every existing feature: name, email, rank, Heimat, banner, six stat tiles, card collection, duel record, badges, progress reset, logout.

## Before

Source: local dev build at `http://localhost:3000/spiel/profil`, shown as the dev player (the route requires login).

Measured page order, top to bottom:

1. Identity card: "Spielerprofil", name, email, rank bar, Heimat hint
2. "Deine Heimat" and the full Reichskarte (about 1,118 px tall on phone, about 1,103 px on desktop)
3. Six stat tiles
4. "Dein Banner"
5. "Kartensammlung" (about 2,180 px tall on phone, about 629 px on desktop)
6. "Duell-Bilanz"
7. "Abzeichen"
8. "Einstellungen": name field, Speichern, Fortschritt zurücksetzen, Abmelden

| Viewport | Page height | Name field starts at |
| --- | ---: | ---: |
| Phone, 390 px | 5,953 px | 5,669 px |
| Desktop, 1440 px | 3,617 px | 3,381 px |

Also:

- The settings input shows "Gast" while the heading shows "Entwickler". The input is initialised once from `player.name`, and the layout later copies the account display name into `player.name` when the stored name is empty or "Gast". The field does not follow that update.
- On phone, the floating music button and the feedback button overlap "Fortschritt zurücksetzen" and "Abmelden".

Before screenshots:

- `before-phone-top.png` (390 × 844)
- `before-phone-settings.png` (phone, scrolled to Einstellungen)
- `before-desktop-top.png` (1440 × 900)
- `before-desktop-settings.png` (desktop, scrolled to Einstellungen)

## Approved mockups

- `mockup-phone.png` (390 × 844)
- `mockup-desktop.png` (1440 × 900)

The mockups show the closed state: "Ändern" is visible beside the name, and Heimat and Banner are rows. They do not show the opened name field, the opened map, or the opened banner picker. Those states are specified below.

The phone mockup shortens the stat labels to fit three columns. Do not shorten them. Keep the existing labels and the existing two-column stat grid on phone.

## Layout

Global chrome does not change: wood header, desktop sidebar from `lg` (1024 px), phone bottom tab bar. "Profil" stays where it is in both navigations.

### Phone (below 1024 px), one column

1. Identity card
   - "Spielerprofil"
   - Name, with "Ändern" on the same row, right-aligned
   - Email
   - Rank bar
   - Row: Heimat, current value, "Ändern"
   - Row: Banner, current colour and name, "Ändern"
2. Six stat tiles, two columns, existing labels
3. "Kartensammlung", one horizontal row of cards, with a way to see the rest
4. "Duell-Bilanz"
5. "Abzeichen"
6. Account actions only: "Fortschritt zurücksetzen", "Abmelden". No name field here. Drop the heading "Einstellungen" if it would only label these two buttons.

### Desktop (1024 px and up), two columns beside the sidebar

Left column, about 430 px:

- The same identity card, including the name "Ändern", the Heimat row and the Banner row
- Under the card: "Fortschritt zurücksetzen" and "Abmelden"

Right column:

- Six stat tiles, three columns
- "Kartensammlung", one row of six cards, with a way to see the rest
- "Abzeichen"
- "Duell-Bilanz" stays on the page, after badges or with them. Do not drop it.

The two columns start at the top of the content, under the header.

## Components

### Identity card

Keep the existing card style (`.card-game`, `.dots-bg`).

- Padding: 24 px (`p-6`) on desktop, 16 px on phone.
- Eyebrow "Spielerprofil": 12 px, extrabold, uppercase, tracking 0.2em, colour `#B8692A`.
- Name: Cinzel, extrabold, 36 px (`text-4xl`).
- Email: 14 px, bold, `#7D6A52`. Only if the account has an email.
- Rank bar: unchanged (`RankBar`).

Name row:

- "Ändern" is a button, minimum height 44 px, on the right of the name.
- Style: parchment fill `#F6ECD2`, border 2 px `#7A5A30`, Cinzel extrabold 12–13 px, with a pencil icon.
- Closed by default.

Opened name state, inside the same card, directly under the name row:

- Label is not required if the field is clearly the name. The field value is the current display name, never a stale "Gast" when the heading shows another name.
- Input height 48 px, existing `Input`, bold.
- Button "Speichern", existing green `#4F7A3A`, edge `#34522A`, height 48 px.
- On save: trim, empty becomes "Gast", toast "Name gespeichert". Same behaviour as today.
- A second tap on "Ändern", or saving, closes the field.
- Sync fix: if `player.name` changes after mount (layout copies the account display name), the edit field shows that same name.

Heimat row and Banner row, inside the identity card, under the rank bar, separated by a 1.5 px line `rgba(122, 90, 48, 0.35)`:

- Label above the value, 11 px, extrabold, uppercase, tracking 0.12em, `#7D6A52`: "Heimat", "Banner".
- Value 16–18 px, extrabold.
- Heimat empty value: "Noch nicht gewählt", colour `#7D6A52`.
- Heimat chosen value: the region name, in the player's banner colour.
- Banner value: small banner flag (existing SVG path) plus the colour name.
- Right side: "Ändern", Cinzel extrabold, `#8A2F2F`.
- Row height: at least 44 px tap target.
- Remove the old sentence "Heimat noch nicht gewählt – unten auf der Karte tippen." The map is no longer always below.

### Heimat map (closed by default)

"Ändern" on the Heimat row opens the existing `HomeRegionMap` directly under the identity card. It is not a new map.

Keep everything inside it: heading "Woher kommst du?", region pins, info panel, region chips, and the pick behaviour (`setHomeRegion`).

Opened state includes a control to close it again. Label: "Schließen".

The section heading "Deine Heimat" and its paragraph may sit above the opened map. Do not show that whole block while the map is closed.

Copy to keep when the map is open:

- "Deine Heimat"
- "Dieselbe Reichskarte wie im Feldzug – hier setzt du deinen Heimat-Marker. Er steht danach auch zwischen deinen Eroberungen und in der Rangliste."

### Banner picker (closed by default)

"Ändern" on the Banner row opens the existing six banners under the identity card.

Keep all six, same colours and names, same selected border (`border-[#2A1E14]`, fill `#F6ECD2`), same `setBanner`.

- Karmesin `#8A2F2F`
- Königsblau `#2F5D8A`
- Waldgrün `#3E6B52`
- Gold `#B8862A`
- Schwarz `#2A1E14`
- Umbra `#7A5232`

Helper text when open: "Eroberte Territorien auf der Reichskarte tragen diese Farbe."

Close control: "Schließen".

Only one of the two panels (Heimat map, banner picker) needs to be open at a time. Opening one closes the other.

### Stat tiles

Keep all six, same icons, colours, values and labels:

- Erfahrung (XP)
- Serie · Rekord {bestStreak}
- Sterne
- Saisons erobert
- Duell-Trophäen
- Geschichtskarten

Phone: 2 columns. Desktop right column: 3 columns. Tile padding 16 px. Value Cinzel 24 px. Label 12 px bold `#7D6A52`.

### Card collection

Keep every card, owned and locked, and the line "Karten findest du in Schatztruhen."

Closed preview:

- Phone: one horizontal row, cards about 86 × 112 px, sideways scroll. Do not stack the full grid.
- Desktop: one row of six cards.

Control to reveal the full existing grid: "Alle anzeigen". When expanded, the control becomes "Weniger anzeigen".

Full grid, unchanged: `grid-cols-2 sm:grid-cols-4 lg:grid-cols-6`.

### Duell-Bilanz and Abzeichen

Unchanged content and components. They move up only because the map and the full card grid are no longer always expanded above them.

Empty duel text stays: "Noch keine Duelle gespielt."

### Account actions

Keep both buttons and their behaviour.

- "Fortschritt zurücksetzen": background `#F5EAD0`, border `#B98377`, text `#6E1F1B`. Toast "Fortschritt zurückgesetzt".
- "Abmelden": background `#2A1E14`, text `#F0DCA0`, logout icon. Toast "Abgemeldet", then navigate to `/`.

Phone: bottom of the page, after badges. Add bottom padding so the floating music button (`bottom-40` on phone) and feedback button (`bottom-24` on phone) do not cover these two buttons. Do not restyle the global floating buttons unless that padding is not enough.

Desktop: directly under the left identity card, visible in the first viewport. They are secondary to the name. Do not make reset louder than "Ändern".

## German UI strings

Keep exactly:

- Spielerprofil
- Ändern
- Speichern
- Name gespeichert
- Heimat
- Noch nicht gewählt
- Banner
- Karmesin, Königsblau, Waldgrün, Gold, Schwarz, Umbra
- Deine Heimat
- Dieselbe Reichskarte wie im Feldzug – hier setzt du deinen Heimat-Marker. Er steht danach auch zwischen deinen Eroberungen und in der Rangliste.
- Woher kommst du?
- Dein Banner
- Eroberte Territorien auf der Reichskarte tragen diese Farbe.
- Erfahrung (XP)
- Serie · Rekord {n}
- Sterne
- Saisons erobert
- Duell-Trophäen
- Geschichtskarten
- Kartensammlung
- Karten findest du in Schatztruhen.
- Duell-Bilanz
- Noch keine Duelle gespielt.
- Abzeichen
- Fortschritt zurücksetzen
- Fortschritt zurückgesetzt
- Abmelden
- Abgemeldet

New, only for the collapsed panels:

- Schließen
- Alle anzeigen
- Weniger anzeigen

Remove from the always-visible identity card:

- Heimat noch nicht gewählt – unten auf der Karte tippen.

## Breakpoints

- Phone: about 390 px wide. Single column. Bottom tab bar.
- Desktop: about 1440 px wide. Sidebar 256 px (`w-64`) from `lg` = 1024 px. Two content columns from `lg`.
- Between 390 and 1024, use the phone stack. Do not invent a third layout.

## Acceptance checks

Phone, 390 × 844:

- The name and an "Ändern" control are both in the first viewport, inside the identity card.
- Tapping that "Ändern" shows the name field and "Speichern" in the same card.
- The field shows the same name as the heading.
- Saving updates the heading and shows "Name gespeichert".
- Heimat and Banner are rows in that card. The full map is not open on load.
- "Ändern" on Heimat opens the existing map under the card. "Schließen" hides it.
- "Ändern" on Banner opens the six banners. "Schließen" hides them.
- All six stat tiles are present with the existing labels.
- The card collection preview is one horizontal row. "Alle anzeigen" reveals the full grid.
- Duel record, badges, reset and logout are still reachable.
- The floating music and feedback buttons do not cover reset or logout.

Desktop, 1440 × 900:

- Left column: identity card with name "Ändern", Heimat row, Banner row, then reset and logout.
- Right column: stat tiles, card preview, badges, duel record.
- The name field is reachable from the first viewport.
- Sidebar and header are unchanged.
- Same open/close behaviour for name, Heimat, banner and cards as on phone.

Both:

- No feature removed.
- No change to stored progress except the existing name save, banner pick, Heimat pick, reset and logout.
