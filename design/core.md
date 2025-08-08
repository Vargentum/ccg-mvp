# Web CCG UX & Tech Blueprint (TypeScript + React)

This document gives you a **complete UX description** for a web-based collectible card game (CCG), followed by **tools and approaches** to build a solid TypeScript + React web app. It’s written to be pasted into Cursor as context for code generation.

---

## 0) Quick goal & constraints (assumptions you can edit)

* **Audience:** new players (including kids) and casual adults.
* **Platform:** modern browsers (desktop-first, responsive to tablet/phone).
* **MVP scope:** offline vs AI and hot-seat; optional simple online PvP later.
* **Design style:** readable, low visual noise, high contrast, subtle motion.
* **Determinism:** game engine is deterministic with seedable RNG for replays.

---

## 1) Player Experience (PX) & Core Loop

### 1.1 First-time flow (onboarding)

1. **Landing screen** → Big primary CTA: *Play Tutorial*. Secondary: *Skip & Explore*.
2. **Name/Avatar (optional)** → Let players choose a nickname and avatar (pre-baked images for kids-safety).
3. **Guided tutorial** (5–7 minutes):

   * Introduce the board layout.
   * Teach cost, play, attack/block, and win condition using scripted steps.
   * Use *forced actions* with glowing highlights and short tooltips.
   * Provide an **Undo** in tutorial only.
4. **Reward** → A starter deck + a badge (purely cosmetic for MVP).
5. **Home hub** unlocks: *Play vs AI*, *Deck Builder*, *Card Gallery*.

### 1.2 Returning player loop

* **Home hub** → choose *Daily Challenge* (prebuilt puzzle), *Quick Match vs AI*, or *Deck Builder*.
* **Match** → small reward (cosmetic/XP). XP fills a track → seasonal badge titles.
* **Low-friction session:** in ≤ 10 minutes you can complete one AI match.

---

## 2) Information Architecture & Navigation

* **Top Nav (desktop):** Home | Play | Decks | Cards | Profile | Settings
* **Bottom Tab Bar (mobile):** Play | Decks | Cards | Profile (with hamburger → Settings)

**Screens:**

* **Landing** (first visit only) → Tutorial CTA.
* **Home**: Big Play button, quick tips, continue tutorial banner if unfinished.
* **Play**: Modes → Tutorial, VS AI (Easy/Normal/Hard), Hot-seat. Future: PvP.
* **Decks**: My Decks list, *Create New*, *Edit*. Import/Export (JSON) for MVP.
* **Cards**: Full collection browser with filters/search, keyword docs.
* **Profile**: Nickname/avatar, match history (local), achievements.
* **Settings**: Audio, animations (reduced motion), color-blind mode, language, data reset.

---

## 3) Screen-by-Screen UX Detail

### 3.1 Tutorial

* **Structure:** 6–8 micro-steps with a progress indicator.
* **Guidance:** Spotlight highlight + dialog coach character.
* **Copy tone:** short sentences, one idea per card; max 80 chars per line.
* **Exit:** *Skip tutorial* always visible.

### 3.2 Home Hub

* **Hero card** with *Play vs AI*. Secondary cards: *Deck Builder*, *Daily Puzzle*.
* **Left column (desktop):** recent news/tips. **Right column:** continue tutorial.
* **Footer:** version, changelog, privacy link.

### 3.3 Cards (Collection Browser)

* **Controls:** Search (name/keyword), filters (cost, type, rarity, faction), sort (cost/name/recent).
* **Card tile:** shows Cost, Name, Type, and a miniature art placeholder.
* **Hover/Click:** opens **Card Drawer** with full rules text and reminder text.
* **Keyword glossary:** sticky side panel explaining rules keywords.

### 3.4 Deck Builder

* **Two-pane layout:**

  * **Left:** Collection grid with filters and search.
  * **Right:** Current deck list with curve histogram (cost buckets).
* **Actions:** Add/remove with click; drag & drop (optional).
* **Validations:**

  * Max deck size + min size.
  * Duplicate limits per rarity.
  * Live warnings (e.g., "Too few 2-cost cards"), but non-blocking until save.
* **Export/Import:** JSON string copy; shareable code string.

### 3.5 Play → Match Table (Board)

* **Layout:**

  * **Top:** Opponent area: avatar, health, deck count, hand count.
  * **Center:** Battlefield: lanes/rows if applicable; effect stack area.
  * **Bottom:** Player hand (carousel if overflow), mana/energy, end-turn button.
  * **Left sidebar:** Turn phase + action log (collapsible).
  * **Right sidebar:** Inspect panel for hovered/selected card/permanent.
* **Card interactions:**

  * Hover → enlarge with readable text and keyword tooltips.
  * Drag to valid targets; invalid targets gently shake and explain why.
  * Right-click or long-press → pin detail panel.
* **Turn system:**

  * Clear **Your Turn** banner, subtle pulse on End Turn when no actions left.
  * Optional **Rope timer** (30–60s) for PvP; hidden for AI.
* **Feedback:** concise toasts (“Blocked”, “Countered”, “+2 Mana”).
* **Accessibility:** all interactive elements reachable via keyboard; focus rings.

### 3.6 End of Game

* **Result modal:** Win/Loss, short recap (3 headline events), duration, turns.
* **Progress:** XP bar fill and cosmetic badge hints.
* **CTA:** Rematch vs AI, Return to Home, or Save Replay (local JSON).

---

## 4) Visual & Interaction Guidelines

* **Typography:** 16px base, card rules ≥ 14px with autoscaling and hyphenation.
* **Card text templating:** bold **keywords**, italic *reminders*, icons for cost/resources.
* **Motion:** 150–250ms transitions; prefer translate/opacity; reduced-motion honors OS setting.
* **Color-blind support:** avoid red/green alone; add shapes/patterns for statuses.
* **Sound:** soft UI taps, whoosh on play, distinct win/lose stingers; master volume slider.

---

## 5) Game Rules & Data Modeling

### 5.1 Card schema (TypeScript)

```ts
export type Faction = "white" | "green" | "blue" | "red" | "black" | "neutral";
export type Rarity = "common" | "uncommon" | "rare" | "legendary";

export interface Card {
  id: string;           // stable UUID or short id
  name: string;
  cost: number;         // mana/energy
  type: "unit" | "spell" | "artifact" | "hero";
  attack?: number;      // for unit
  health?: number;      // for unit
  text: string;         // rules text with {keyword} tokens
  reminder?: string;    // short helper text
  keywords?: string[];  // e.g., ["taunt", "rush"]
  faction: Faction;
  rarity: Rarity;
}
```

### 5.2 Keyword registry

```ts
export interface KeywordDef { key: string; name: string; summary: string; }
export const KEYWORDS: Record<string, KeywordDef> = {
  taunt: { key: "taunt", name: "Taunt", summary: "Opponents must target this first." },
  rush:  { key: "rush",  name: "Rush",  summary: "Can attack on the turn it’s played." },
};
```

### 5.3 Deterministic engine core (pure TS, no React)

* **State:** plain objects + readonly snapshots; no Dates inside state.
* **RNG:** inject `rng(seed)`; never use `Math.random()` directly.
* **Commands:** user intents → validated → reducers produce next state.
* **Stack/resolution:** spells/abilities queued then resolved FIFO/LIFO per rules.
* **Replay:** log of `{turn, playerId, command, seedFragment}` to reconstruct.

Example command shape:

```ts
export type Command =
  | { kind: "PLAY_CARD"; cardId: string; targetId?: string }
  | { kind: "ATTACK"; attackerId: string; defenderId: string }
  | { kind: "END_TURN" };
```

---

## 6) Match Flow (Pseudo)

1. **Start** → mulligan (optional): draw 5, allow replacing up to 2, then shuffle them back.
2. **Turn phases** (example):

   * **Start** → upkeep triggers
   * **Main** → play cards/abilities
   * **Combat** → declare attacks/blocks
   * **End** → discard to hand size, end triggers
3. **Win condition:** opponent to 0 health or deck-out → loss at start of their draw.

Keep phases minimal for MVP; you can collapse upkeep/end into main for simplicity.

---

## 7) Offline-first & Online Considerations

* **MVP:** offline vs AI + hot-seat to avoid backend complexity.
* **Persistence:** decks, settings, replays in IndexedDB (via `idb-keyval`).
* **Later: PvP:** server-authoritative, lockstep commands over WebSocket; validate on server; anti-cheat via server rules and signature checking. Start with casual queues.

---

## 8) Tools & Approaches (TypeScript + React)

### 8.1 Project scaffolding

* **Build:** Vite
* **Package manager:** pnpm
* **Type-checking:** strict TS (`"strict": true`, `noUncheckedIndexedAccess`)
* **Formatting/Linting:** Prettier + ESLint (eslint-config-unimported to catch dead imports)
* **Git hooks:** lefthook or simple Husky + lint-staged
* **Module path:** `tsconfig` baseUrl + `paths` for `@core/*`, `@ui/*` etc.

**Suggested folders:**

```
/apps
  /web       # React app
  /engine    # pure TS game engine (no DOM)
/packages
  /ui        # shared components (cards, buttons)
  /schema    # shared zod schemas, types
```

### 8.2 Core libraries

* **UI:** React 18, Radix UI primitives + TailwindCSS for speed, or Mantine.
* **State management:**

  * **UI state:** Zustand or Jotai (small, ergonomic).
  * **Server state:** TanStack Query (even for local workers/AI APIs).
* **Forms:** React Hook Form + Zod resolver.
* **Routing:** TanStack Router or React Router.
* **Virtualization (perf):** `react-virtual` for big card lists.
* **I18n:** `lingui` or `react-intl` (message extraction), fallback to `i18next`.
* **Storage:** `idb-keyval` for IndexedDB; or Dexie for something richer.
* **Error reporting:** Sentry (browser + source maps) or LogRocket for sessions.
* **Testing:** Vitest + React Testing Library; Playwright for e2e.
* **Docs/Stories:** Storybook for visual UI states; MDX docs for rules.

### 8.3 Engine architecture (deterministic)

* Separate **/engine** package with:

  * **`State` module:** types for players, deck, hand, battlefield.
  * **`Rules` module:** reducers, keyword hooks, targeting rules.
  * **`RNG` module:** seedable PRNG (e.g., mulberry32 or xorshift128+).
  * **`Sim` module:** apply commands; export pure functions: `(state, cmd) => state`.
  * **`AI` module:** very simple heuristic/bot for MVP.
* 100% unit-tested. No side effects inside reducers.

### 8.4 Rendering approaches

* **DOM/SVG for MVP:** componentized Card, Board, Hand.
* **Canvas/WebGL later** if you need particle effects or 3D polish.
* **Animation:** Framer Motion (respects reduced-motion); avoid heavy timelines.

### 8.5 Data validation & API contracts

* **Schemas:** Zod for card, deck, replay.
* **Runtime validation:** parse imported decks and reject invalid data.
* **Serialization:** never serialize functions; keep plain JSON assets.

### 8.6 Performance checklist

* Memoize card tiles; use `React.memo` for lists.
* Virtualize collection grid.
* Code-split routes; lazy-load tutorial and deck builder.
* Avoid prop-drilling with context for heavy trees; prefer small stores.
* Keep engine calculations in a Web Worker for expensive AI turns.

### 8.7 Accessibility checklist

* All controls keyboard-accessible (Tab/Shift+Tab, Enter/Space).
* Focus management on modals/drawers.
* ARIA roles for lists, tabs, dialogs; alt text on art.
* Color-blind safe palette and patterns.
* Text scaling to 125–150% without breaking layout.

### 8.8 Testing strategy

* **Unit:** engine reducers, keyword behaviors, mulligan logic.
* **Component:** Card tile rendering, hover panel, drag validity.
* **Integration:** full turn sim; deck import/export roundtrip.
* **E2E (Playwright):** tutorial flow, win a match vs Easy AI, build & save deck.

### 8.9 CI/CD & environments

* GitHub Actions: lint → typecheck → test → build.
* Preview deploys on Vercel/Netlify per PR.
* Feature flags via simple env var or `config.json` in `/public`.

### 8.10 Security & privacy basics (even for MVP)

* No user-generated text beyond nickname (validate and sanitize).
* No external links from untrusted content.
* If/when adding PvP: server-authoritative rules, input commands only; throttle.

---

## 9) Concrete Acceptance Criteria (MVP)

* **Tutorial:** user finishes within 7 minutes and plays at least 3 guided actions.
* **Deck Builder:** create, edit, save deck; deck legality warnings appear.
* **Match vs AI:** user can play a unit and attack within first 3 turns.
* **Replay:** after a match, a JSON replay can be saved and later replayed.
* **Settings:** toggle sound and reduced motion; preference persists.

---

## 10) Example Tasks for Cursor (prompt ideas)

* *"Generate a React component `CardTile` that renders name, cost, and type; uses Tailwind; on hover, shows a popover with full rules text and keyword tooltips. Types: `Card`, `KeywordDef`."*
* *"Create a Zustand store for `DeckBuilderStore` with actions addCard, removeCard, validateDeck. Include selectors for curve histogram."*
* *"Write a pure TS reducer `applyCommand(state, cmd)` handling PLAY\_CARD, ATTACK, END\_TURN with unit tests in Vitest."*
* *"Implement a Web Worker bridge for the AI: send state JSON, receive chosen Command. Use TanStack Query to cache AI results per state hash."*

---

## 11) Stretch Goals (post-MVP)

* Ranked PvP with MMR; seasonal resets.
* Cosmetics: card backs, emotes, victory banners.
* Live spectate and replay sharing (URL-based).
* Puzzle mode with daily seed; leaderboards (client-side score hash at first).
* Phone-optimized layout with hand as horizontal scroll and one-handed controls.

---

## 12) Glossary (for Cursor)

* **Command:** a serialized player intent (input) that the engine can validate and apply.
* **Deterministic:** same state + same command + same seed → same result.
* **Keyword:** named ability with consistent rules and reminder text.
* **Replay:** sequence of commands + seed that reproduces a match.
