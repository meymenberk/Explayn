# Explayn

A mobile app that explains board games. Scan the QR code on a game's box (or pick the game from a shelf) and get its rules explained: short video explanations, plus a "Game Master" chat for rule questions.

**Read this whole file before changing anything.** Several agents work on this project; this README is the shared source of truth. If you change behaviour, structure or a rule below, update this file in the same change.

## Status

| Area | State |
|---|---|
| Main menu | Done (demo). Pixel-art bookshelf, search, QR scan (simulated), full library, Game Master chat (live, free AI), **+ ADD NEW GAME** (demo-only page with a photo placeholder, TITLE and DETAILS; nothing works or is saved). |
| Game page | Catan done as a rulebook: carved wood header, info card, video area (placeholder), summary, contents with jump, every chapter of `src/content/catan.js` on parchment with card-image cost rows and a per-chapter Ask button. Pişti has the full rules too; the other 7 games (chess, monopoly, uno, risk, ticket, okey, tavla) have a short page (info card, overview, fal.ai scene, key facts). See [Game page](#game-page). |
| Rule videos | Catan and Pişti have a how-to-play video (`mobile/assets/videos/`, H.264 1080p, set via `video` in `src/data/gameInfo.js`). Other games: none yet. |
| Game Master chat backend | Working (demo grade). Free keyless Pollinations AI, game-aware with an attached rulebook; rulebooks for Catan and Pişti, built from `src/content/catan.js` / `pisti.js` (see [Game Master chat](#game-master-chat)). |
| Real QR scanning (camera) | Not started. The scanner is simulated and always "finds" Catan. |

## Quick start

```bash
cd mobile
npm install
npx expo start --web     # or: npx expo start  (then open in Expo Go on a phone)
```

Secrets live in `.env` at the **project root** (git-ignored). Current keys:

- `FAL_KEY`: fal.ai API key, only used by `mobile/scripts/gen-images.mjs`.

Never print, log or commit a key. To check one is present, use `grep -c '^FAL_KEY=' .env`, never `cat .env`.

## Repository layout

```
.env                      secrets (git-ignored)
README.md                 this file
design/                   early style explorations (A: Tabletop, B: Game Night, C: Bold Blocks); historical only
mobile/                   the Expo (React Native) app
  App.js                  app state, transitions and modals; imports everything from src/
  src/                    constants/, components/, screens/, api/, content/, data/rules/, styles.js (see below)
  app.json, index.js      Expo config / entry
  assets/images/          all generated art (fal.ai), see "Assets"
  scripts/gen-images.mjs  regenerates art via fal.ai
  preview.png             latest screenshot of the main menu
  AGENTS.md               Expo's own notes for agents (SDK-version warnings etc.)
```

Stack: Expo SDK 58, React Native 0.88, React 19, `react-native-web` for the browser preview. Extra dependencies: `@expo-google-fonts/press-start-2p` (pixel font) + `expo-font`, `expo-video` (game page videos), `@expo-google-fonts/special-elite` (typewriter font on the parchment), `react-native-safe-area-context` (notch/home bar insets). Add packages with `npx expo install <pkg>`, not `npm install`.

### `mobile/App.js` and `mobile/src/` map

`App.js` holds the app state (query, library, scanner, selected box, open game, chat and the rulebook `section` the chat was opened from), wraps everything in `SafeAreaProvider`, the menu ⇄ game-page transition (`nav` animated value, `openGame`, `goBack`, `onShelfPress`) and the scanner/chat modals. Everything else lives in `src/`. Each component keeps its own `StyleSheet`; styles used by several files are in `src/styles.js` (`shared`).

| File | What it holds |
|---|---|
| `src/constants/data.js` | `img`, `spineImg` (`require`s for every image: emblems square, spines 3:1); `GAMES` (`name`, `meta`, spine `w`/`h`, **`h` must equal `3 * w`**, asserted at load); `SAVED`, `POPULAR` (demo shelves); `PER_SHELF`, `SHELF_H`, `PULL_MS`; palette `C`, font `F`, `hard()` shadow helper. |
| `src/api/askBot.js` | `askBot(messages, game, section)`, Game Master chat backend (Pollinations, or `EXPO_PUBLIC_CHAT_URL`). |
| `src/content/catan.js`, `pisti.js` | `CATAN`, `PISTI`: English rules content for the UI and the chat (see [Rules content](#rules-content)). |
| `src/data/rules/index.js` | `RULES` (AI rulebook text per game id, flattened from `src/content/`) `sectionText(section)` and `sourceRef(section)` (`p. 7, 8` or `pagat: Scoring`). |
| `src/styles.js` | Styles shared by several files: `btnText`, `panelTitle`, `bookcase`, `plaque`, `plaqueText`. |
| `src/components/Spine.js` | One box on a shelf. Rotates the landscape spine art upright. Animates "pulled out" when `selected`. |
| `src/components/Shelf.js` | Plaque + dark compartment + wooden plank, horizontal scroll of spines. |
| `src/components/PixelButton.js`, `SearchBar.js`, `Scanner.js`, `GameMasterButton.js`, `Chat.js` | UI pieces. |
| `src/screens/MainMenu.js` | Scrolling menu: logo, search, scan panel, SAVED/POPULAR shelves, library button; shows `Library` when the library is open. |
| `src/screens/Library.js` | Full-library bookcase (`PER_SHELF` per row). |
| `src/screens/GamePage.js` | Game page for the open game (`id` prop), see [Game page](#game-page). Rise-in animation. |
| `src/screens/AddGamePage.js` | Demo-only "ADD NEW GAME" page (photo, TITLE, DETAILS, SAVE does nothing); reuses `Wood`, `Sheet`, `PixelButton`. |
| `src/data/gameInfo.js` | `GAME_INFO`: per-game page data keyed by `GAMES` id (players, time, age, designer, year, `video`, `rules: { book, images }`, `titlePlate`). |
| `src/components/rules/Wood.js` | `Wood` (walnut texture; `faint` = flat wood with a hint of grain), `CarvedButton` (46 px recess), `engraved` text style, `TYPE` (Special Elite). |
| `src/components/rules/Parchment.js` | `Sheet` (one parchment page + optional page footer), `Divider`, `Kicker`, ink colours `INK`/`SEPIA`. |
| `src/components/rules/Blocks.js` | `Block`: renders one content block (`p`, `list`, `example`, `image`, `cost`). Cost items show as card images; repeated cards are fanned with a ×n badge. |

If you add real navigation, Expo Router is the recommended way (see `mobile/AGENTS.md`).

## Main menu: how it behaves (current spec)

Top to bottom:

1. **Logo** (`explayn-logo.webp`, the official Explayn logo supplied by the user, trimmed, white background made transparent). In the full library a ◀ BACK button sits on the right. The old fal.ai `logo.webp` is no longer used.
2. **Search bar**: big, full width, always visible. Filters every shelf on screen by game name (case-insensitive substring). ✕ clears it.
3. **SCAN A BOX** panel → opens the scanner modal. Demo: a green line sweeps for 2 s, then "FOUND: CATAN" → OPEN GAME goes straight to the game page.
4. **Bookcase** with two shelves: **SAVED** and **POPULAR**.
5. **▦ FULL LIBRARY** button → swaps the menu for one big bookcase of all games, `PER_SHELF` per row. ◀ BACK returns.
   Below it, **+ ADD NEW GAME** (`src/components/AddGameButton.js`): **demo only for the presentation, nothing is saved, no camera**. It opens `src/screens/AddGamePage.js` (App.js `adding` state, same `nav` transition as the game page): wood header with ◀ (back to the menu), a "+ ADD PHOTO" placeholder (not tappable), a TITLE input, a multiline DETAILS input and a SAVE button that only shows "Demo only: nothing was saved." The page scrolls inside a `KeyboardAvoidingView` so the keyboard does not cover the inputs, and the Game Master button is hidden on it.
6. **Game Master** button: round pulsing portrait fixed at the bottom right, labelled GAME MASTER. Opens a chat pop-up above it. Tapping outside closes it.

**Tapping a box (single tap):** the box is pulled half out of the shelf (grows 12 %, lifts, gold frame) for `PULL_MS` (450 ms), then the game page opens. Taps during that time are ignored. There is **no** second tap.

**Transition to the game page:** the menu zooms in (scale 1 → 1.12) and fades out while the game page rises in (slides up 80 px, scale 0.92 → 1, fades in), 520 ms ease-out. BACK plays it in reverse (380 ms) and puts the box back on the shelf.

## Game page

Opens when a box is tapped (or OPEN GAME in the scanner). `App.js` passes the open game's id (`GAMES` key, e.g. `'catan'`) to `GamePage` as `id`, and to `Chat` as `game`.

Looks like reading the rulebook at a walnut desk. All labels are English; rule text comes from the content file as is. The page is data-driven: everything game-specific comes from the `GAME_INFO` registry in `src/data/gameInfo.js` (Catan and Pişti so far).

- **Header** (wood texture): ◀ and ☰ are carved 46 px recesses (Back, and jump to Contents); the middle is the carved title plate (`GAME_INFO.titlePlate`, else the name as engraved pixel text) with `rules.subtitle` under it (Catan: RULEBOOK; Pişti: RULES, it has no official rulebook).
- **Reading well** between flat-wood side rails, scrolling, top to bottom: info card (PLAYERS / TIME / AGE / DESIGN; a field missing from `GAME_INFO` is not shown, DESIGN shows the year only if given), HOW TO PLAY video frame, then if `GAME_INFO[id].rules` exists: SUMMARY sheet (19 px text), CONTENTS sheet (48 px rows; a tap scrolls to that chapter, measured at tap time), one parchment sheet per `book.sections` entry (CHAPTER n, title, divider, blocks, ASK THE GAME MASTER button, footer from `rules.source(section)`: "— Rulebook p. n —" for sections with `pages`, "— Source: pagat.com · <ref> —" for sections with `ref`).
- **Ask button** → `onAsk(section)` → `App` stores the section and opens `Chat` with `section`, so the Game Master answers about that chapter. The floating Game Master button opens the chat with no section.
- **Base plank** (94 px) under the well holds the floating Game Master button (App lowers it 12 px on this page), so it never covers text.
- Fonts: Press Start 2P for labels; Special Elite (typewriter) for everything on the parchment and the facts. Special Elite covers Turkish İ ı Ş ş Ğ ğ; **Press Start 2P has no `İ`**, so don't use it for Turkish text.
- Mobile checks used: 390×844, 360×780, 320×640 phone emulation (Playwright with `isMobile`); touch targets ≥ 44 px, body ≥ 15 px, no horizontal scroll.
- No `GAME_INFO` entry: COMING SOON panel.
- **Short page** (`overview: { text, facts, scene }` instead of `rules`): info card, an OVERVIEW sheet (3–4 sentences, the scene image, KEY FACTS bullets), no video panel, no chapters, no per-chapter Ask; the engraved-text header and the floating Game Master stay. The scenes are `assets/images/scene-<game>.webp` (Recraft pixel art, jobs `scene-*` in `scripts/gen-images.mjs`; the 10-call budget for this batch is spent: monopoly, uno and risk were regenerated once; uno came out purple-tinted but usable). Only widely known box facts are listed; TIME/AGE are left out when not certain.

**Adding a video:** put the file in `mobile/assets/videos/` (e.g. `catan.mp4`) and set the game's `video` in `src/data/gameInfo.js` to `require('../../assets/videos/catan.mp4')` (a `https://...` URL string also works). With `video: null` the frame shows "VIDEO COMING SOON"; with a source it plays with native controls (`expo-video` `VideoView`, works on web too).

**Adding a game page:** add an entry to `GAME_INFO` with the same key as in `GAMES`: info fields, `video`, optional carved `titlePlate` (Ideogram job like `title-catan`), and for rules `rules: { book, images, subtitle, source }` (content in `src/content/<game>.js`, art in `assets/rules/<game>/`; `source` is `bookPages` or `webRef('<site>')`). Missing image keys are skipped, so content can go live before its art.

**Pişti status:** info card (PLAYERS 2–4 per pagat.com, DESIGN Traditional; TIME and AGE left out until someone gives a source) the carved plate, the full rules from `src/content/pisti.js` and their art (`PISTI_IMG`, `assets/rules/pisti/index.js`) are live.

## Design rules

Look: **realistic pixel art**, dark wood bookcase. Not cute (the first "cute" version was rejected).

- Palette (`C` in `src/constants/data.js`): wall `#2A1C14`, wood `#6B4329` / light `#8A5A38` / dark `#3E2617`, panel cream `#F0E2C4`, accent gold `#D9A441`, ink `#2A1C14`.
- Font: Press Start 2P for titles, buttons and labels. The system font is fine for body text and inputs (readability).
- Square corners, thick black borders (3–4 px), **hard offset shadows** (`hard(n)` helper, no blur).
- Game boxes stand upright **side by side with only the spine showing**, like a real shelf, with varied heights.
- Buttons press down (shift 3 px, shadow shrinks).
- **Native-safe styles (RN 0.88):** use `StyleSheet.absoluteFill`, never `absoluteFillObject` (removed on native, still works on web, so the bug only shows on a phone: the view loses `position:'absolute'` and lays out in the flow). No `ImageBackground` (deprecated): use a `View` plus an absolute `Image`. Absolute overlays in `App.js` live inside a plain `View` (`stage`) that sits inside the `SafeAreaView`.
- **Images on the rulebook pages:** `Pic` in `components/rules/Blocks.js` measures its container (`onLayout`) and sets an explicit width and height from the image's real size (`Image.resolveAssetSource`). Do not use `aspectRatio` + `maxWidth` (native sizes the box from the unclamped width and leaves a tall empty frame around portrait cards). Borders go on a wrapper `View`, not on the `Image`. Cost-row result pictures use `Inline` (fixed height, width from the real ratio).

## Assets (all generated with fal.ai)

All art comes from `mobile/scripts/gen-images.mjs`. Run it from `mobile/`:

```bash
node --env-file=../.env scripts/gen-images.mjs
```

It **skips files that already exist**, so it only pays for what's missing. To regenerate one image, delete that file and re-run. **Every call costs money**, so don't regenerate things nobody asked for.

Which model is used for what (learned the hard way):

| Asset | Model (fal endpoint) | Why |
|---|---|---|
| Spines `spine-*.png` (UNO, Pişti, Ticket to Ride) | Ideogram v2 (`fal-ai/ideogram/v2`), `aspect_ratio: '3:1'`, style `design` + `negative_prompt` against 3D/perspective | Exact 3:1 = the spine's shape, so nothing gets cropped. Good lettering. **Use this for all new spines.** |
| Spines `spine-*.webp` (Catan, Chess, Monopoly, Risk, Okey, Tavla) | Recraft v3 (`fal-ai/recraft/v3/text-to-image`), `digital_illustration/pixel_art` | Older approach. Recraft maxes out at 2:1, so the app crops top/bottom. The user likes these; regenerate with Ideogram only if asked. |
| Square emblems `<game>.jpg` (scanner result) | FLUX schnell (`fal-ai/flux/schnell`) | Cheap, no text needed. |
| `logo.webp`, `qr.webp`, `bot.webp` | Recraft v3 pixel art | Good text + pixel style. The logo needs the brand `colors` palette passed, otherwise it comes out on white or off-theme. |
| Game page `wood.png` (walnut planks) | Ideogram v2 3:1 + `negative_prompt` (purple, blue, metal, straps, frame, perspective…) | **Use Ideogram for textures.** Recraft pixel_art wood came back 3 times with purple shading, sky, perspective or metal straps; FLUX wood looks photographic next to pixel art. |
| Game page `title-catan.png` (CATAN carved into wood) | Ideogram v2 3:1 + `FLAT` | Text carved into wood, spelling correct first try. |
| Game page `title-pisti.png` (pişti carved into wood) | Ideogram v2 3:1 + `FLAT`, mixed case spelled P-i-ş-t-i | Capital PİŞTİ failed twice (Ş drawn like `$`, dots drawn as breves/rings). The mixed-case prompt gave a correct all-lowercase "pişti"; used as is. |
| Game page `parchment.jpg` | FLUX schnell | Cheap, no text. Shown at 40 % opacity so the sheet stays clean. |

Also rejected while designing the game page (don't retry the same way): Recraft ornamental divider (came out as a wood frieze on blue) and Recraft signboard banner (grey background); Recraft carved icon buttons (wrong arrow direction, isometric). Dividers and the carved ◀/☰ buttons are drawn in code instead.

**Spine rules:**

- Generate them **horizontal at 3:1** with the title written horizontally. The app rotates them upright. (Models can't do vertical text.)
- Prompt pattern: flat 2D, straight-on, fills the image edge to edge, ornate pixel frame, title in a central panel, "the only text is …", plus colours/motifs **taken from the real game's box** (look the real box up first).
- **Check every result by eye.** Ideogram sometimes misspells or adds words. Turkish `İ` is hard: "PİŞTİ" came out as "PИŠTI" twice; writing the title as `Pişti` with letter-by-letter spelling fixed it. It also sometimes draws a 3D box or a checkerboard "transparency" pattern; the negative prompt helps, and re-rolling works.
- In `GAMES`, keep `h = 3 * w`.

### Adding a game

1. Add square-emblem and spine jobs to `jobs` in `gen-images.mjs` (spine via `ideogram` + `SPINE3(...)` + `FLAT`). Run the script and check the images.
2. Add `require`s to `img` and `spineImg` in `src/constants/data.js`.
3. Add it to `GAMES` with `w` (about 50–75) and `h = 3 * w`.
4. Optionally add it to `SAVED` / `POPULAR`. It always appears in the full library.

## Rulebook assets (Catan)

Rules visuals come **only from the official rulebook PDF**, `mobile/assets/rules/catan/Catan.pdf` (Turkish, 12 pages, the single source of truth). Never generate rules visuals (cards, hexes, pieces, examples) with fal.ai. fal.ai may only **upscale existing PDF crops** with a faithful (non-generative) upscaler, never invent or redraw a rule visual; otherwise it is only for the app's own decorative art above.

- `mobile/assets/rules/catan/<key>.webp`: 52 crops (resource/development cards, terrain hexes, number tokens, pieces, cost cards, special cards, harbors, and every example figure). Keys: `res_*`, `dev_*`, `hex_*`, `piece_*`, `cost_*`, `special_*`, `harbor_*`, `ex_*`.
- `manifest.json`: `[{ key, file, what: { tr, en }, page, size }]`. `index.js`: `export const CATAN_IMG = { key: require('./key.webp'), ... }`. Use the images through `CATAN_IMG.<key>`.
- Made by `mobile/scripts/crop-catan-rules.py`: renders each page at 300 dpi with PyMuPDF, crops fixed boxes, trims page background, max 1200 px wide, webp quality 85, then writes `manifest.json` and `index.js`. Hexes get a transparent hex mask (the tiles touch on the page). The beginner map (`ex_setup_map`) is stitched from pages 4 + 5. Run it from `mobile/` in a throwaway venv (`pip install pymupdf pillow numpy`; see the script header), never install these into the repo. After changing a box, look at every changed crop.
- The PDF is a scan at about 150 dpi, so small items (cards ~225 px, hexes ~170 px wide) are soft; don't show them much larger than ~110 pt wide.
- **Upscaling (G4):** `mobile/scripts/upscale-rules.mjs` (from `mobile/`: `node --env-file=../.env scripts/upscale-rules.mjs`) sharpens the crops the app shows wider than 1/3 of their pixel width (dev cards, pieces, number tokens, small example figures; list in `TARGETS`) with fal.ai **Real-ESRGAN x2plus** (`fal-ai/esrgan`, ~$0.001 per compute second, 26 calls incl. model tests ≈ under $0.10). Output: 2x the crop (max 1200 px), webp q85, same key/file, `upscaled: true` in `manifest.json` (skipped on re-run). Transparency: the RGB is upscaled and the crop's own alpha mask is re-applied. The small body text on dev cards is kept from the original pixels (only resized, `KEEP_ORIGINAL`), because any upscaler invents strokes in ~4 px glyphs. AuraSR and Real-ESRGAN x4plus were rejected (blocky / over-sharpened). Originals and raw fal outputs live outside the repo in `$TMPDIR/explayn-upscale/`. Re-running `crop-catan-rules.py` overwrites the upscaled files and resets the manifest: then delete `$TMPDIR/explayn-upscale/esrgan2/` (stale cache) and run the upscale script again. Look at every result next to its original (numbers and text must be unchanged).
- Transparent: hexes, the setup map and the `piece_*` cut-outs (page background and drop shadows removed, `cutout()` in the script). All other crops keep the rulebook's cream page background.

### Pişti art

Pişti has no official rulebook, so its pictures are made, not cropped: `mobile/assets/rules/pisti/<key>.webp` (cards 360×504, scenes 1000 px wide, webp q85), `manifest.json` (`{ key, file, what, model, prompt }`), `index.js` (`PISTI_IMG`).

- **Card faces are drawn in code, never by a model.** Ideogram and Recraft both failed the 10 of diamonds (8 diamonds + a spade; 18 pips). `mobile/scripts/compose-pisti.mjs` draws pips (standard layouts), corner indices and borders at 120×168 and scales ×3 with nearest neighbour (pixel look), so rank and suit are correct by construction. It also lays out the example scenes (cards + arrows on the table) and writes the manifest and `index.js`. No fal calls; re-run it freely.
- **fal.ai only makes art that needs no counting** (`mobile/scripts/gen-pisti.mjs`, skips existing files): the jack portrait (Recraft v3 pixel art, used on every jack), the card back pattern and the felt table (Ideogram v2). The raw art is committed in `assets/rules/pisti/art/` (not bundled) so compose can rebuild without paying.
- Check every card: count the pips, read both corner indices.

## Game Master chat

- UI: `src/components/GameMasterButton.js` + `Chat.js`. `Chat` takes a `game` prop (a `GAMES` id, e.g. `'catan'`, or `null`) and a `section` prop (a `CATAN.sections` object the user is reading, or `null`; App.js passes it). With a game, the header and greeting name it; with a section, the greeting also names the section and its pages. Changing the game starts a new conversation (a reply still pending for the old game is dropped); changing the section does not.
- Backend: `askBot(messages, game, section)` in `src/api/askBot.js`. It never throws: on any error or after a 30 s timeout it returns a short friendly reply.
  - **Default: Pollinations** (`POST https://text.pollinations.ai/openai`, OpenAI-style `messages`, model `openai`). Free, anonymous, **no key and no login**, so there is no secret in the bundle. Limits per IP: one request every 45 s, 100 a day, prompt ≤ 16,000 characters (a 402/429 gets a "busy, ask again" reply). Best effort, no uptime guarantee. Docs: https://github.com/pollinations/pollinations/blob/master/APIDOCS.md
  - **Web browsers are blocked:** from a browser (any request with an `Origin` header) Pollinations returns **403 `Missing Turnstile token`** (a Cloudflare bot check), so the chat does not work in the web preview; askBot then says to use the phone app. Native apps and curl send no `Origin` and get answers. The real fix for web is our own server behind `EXPO_PUBLIC_CHAT_URL`. In dev builds, other askBot failures are logged with `console.warn('askBot failed: …')`.
  - **Privacy:** everything typed in the chat is sent to Pollinations, a third party, under their terms and privacy policy.
  - System prompt: with a game, "you are the Game Master for <game>, answer only about it, keep it short, plain text, reply in the user's language" plus that game's rulebook (`RULES` in `src/data/rules/index.js`, with source refs like `(p. 7, 8)` for Catan or `(pagat: Scoring)` for Pişti), with instructions to cite them and to say so when the rulebook does not cover the question. With a `section`, it adds "the user is reading section X" and that section's text. A game without a rulebook answers from general knowledge. No game: general board-game helper. Turkish questions get Turkish answers.
  - Prompt budget: Pollinations caps the prompt at 16,000 characters. The Catan rulebook is ~11,700 characters and the largest section ~2,100 (Pişti: ~6,600 and ~1,000), which leaves only ~1,500 for the conversation; older messages are dropped first (the latest question is always sent). If you grow the content, keep rulebook + largest section under ~14,000 characters, or stop repeating the section text.
  - If `EXPO_PUBLIC_CHAT_URL` is set, it POSTs `{ messages: [{ role, content }, ...], game, section }` (section = its `id`) there instead and expects `{ reply: "..." }`.
- The AI rulebook is generated from `src/content/<game>.js` (see [Rules content](#rules-content)); never write rules for the chat by hand or from memory.
- Later: for real users, replace Pollinations with our own server. **There is no free Claude API**: it is pay-per-token (the cheapest model, Claude Haiku 5.5, is about $0.10 / 1M input and $0.50 / 1M output tokens). The free claude.ai plan cannot be used from an app.
- **The Claude API key must never be in the app bundle** (anyone could extract it). Build a small server (or serverless function) that holds the key, calls Claude, and is what `EXPO_PUBLIC_CHAT_URL` points to.

## Rules content

- **Source of truth:** the official Turkish rulebook PDF, `mobile/assets/rules/catan/Catan.pdf` (12 pages; scanned, no text layer, so read it as page images, e.g. with PyMuPDF in a temp venv). Nothing from memory or other editions.
- **`mobile/src/content/catan.js`** exports `CATAN`, in **English**, **written in our own words** from the Turkish PDF (never copied text, copyright), structured like the booklet. Standard English Catan terms (Victory Points, Robber, Hills, Lumber…), but card names follow the booklet (İcat = **Invention**, not Year of Plenty; En Güçlü Ordu = Largest Army), with the Turkish name in brackets once. The booklet's "Örnek" boxes are `example` blocks titled "Example". Both the game page UI and the chat use it.
- Shape (contract with the UI, ask the supervisor before changing it): `CATAN = { summary: [string], sections: [{ id, title, pages: [n], blocks: [...] }] }`, blocks: `{type:'p',text}`, `{type:'example',title?,text,image?}` (the booklet's "Örnek" boxes), `{type:'image',key,caption?}`, `{type:'cost',label,items:[key],result?:key}` (every building cost), `{type:'list',items:[string]}`.
- `pages` are PDF page numbers (same as the printed numbers). Sections: `goal` (2), `contents` (3), `setup` (4–5, steps 1–8), `turn` (6), `production` (6–7, incl. 7/hand limit/robber), `trade` (7–8), `building` (8–10), `dev_cards` (10–11), `special` (9, 11: Longest Road, Largest Army), `end` (11), `advanced_setup` (12).
- Image keys (`res_*`, `dev_*`, `piece_*`, `special_*`, `cost_*`, `ex_*`, …) must exist in `mobile/assets/rules/catan/manifest.json` / `CATAN_IMG` (`index.js`); check this after every content change.
- To change a rule, check the PDF page first, edit `content/catan.js`; the chat picks it up automatically.

**Pişti** (`mobile/src/content/pisti.js`, `PISTI`):

- **Source of truth:** John McLeod's Pişti page on pagat.com, https://www.pagat.com/fishing/pishti.html (last updated 21 Sep 2016). A dated plain-text copy for QA is in `mobile/assets/rules/pisti/SOURCE.md` (copyrighted: never ship or display it). Nothing from memory or other sites.
- Pagat's standard game (4 players in partnerships, anticlockwise) is the main rules; other player counts, bluffing and the jack-on-jack doubt are only in the last chapter, `variants`, titled "(not the standard rules)".
- Same shape as `CATAN`, except each section has **`ref`** (the pagat section name, shown by the UI as the source line) instead of `pages`, and there are no `cost` blocks. Sections (ref): `goal`, `cards_players` (Introduction), `deal` (Cut and First Deal), `play` (The Play), `further_deals` (Further Deals), `pisti` (Pişti), `scoring`, `game_end` (Scoring), `variants` (Variations).
- Image keys are only these. The art is being made by G7 (worker-1, in progress): the files `mobile/assets/rules/pisti/<key>.webp` and `PISTI_IMG` in `mobile/assets/rules/pisti/index.js` do not exist yet. `deck_fan`, `card_jack`, `card_2_clubs`, `card_10_diamonds`, `card_ace`, `card_back`, `ex_deal`, `ex_capture`, `ex_pisti`, `ex_jack_capture`, `ex_jack_pisti`, `ex_scoring`. `card_2_clubs` and `card_10_diamonds` are not used in the content (the source names no suit).

## Verifying changes

There are no automated tests yet. What has been used so far:

```bash
cd mobile
npx expo export --platform web --output-dir /tmp/explayn-web   # must compile with no errors
cd /tmp/explayn-web && python3 -m http.server 8765              # then open http://localhost:8765
```

Headless Chrome screenshots work too. Note that Chrome enforces a minimum window width of about 500 px, so narrow screenshots crop the right edge (the app itself is fine). The browser console warning "`useNativeDriver` is not supported" is expected on web and harmless. Not yet tested on a real phone.

## Rules for agents

- Read this file first; update it when you change behaviour, structure, models or rules.
- Don't print, log or commit secrets. `.env` stays git-ignored.
- fal.ai calls cost money: only generate what's needed, and look at every image before using it.
- Keep the pixel-art / dark-wood look. No "cute" style.
- Expo changes a lot between SDKs: check `mobile/AGENTS.md` and the versioned Expo docs before using an Expo API.

## Decision log

- **Phase 1 spec (original):** cute, cozy main menu with QR button, search button, Saved + Recently used shelves, fal.ai art. → Built, then **rejected as too cute**.
- **Redesign:** real bookshelf, boxes standing side by side showing only spines, realistic pixel art. Kept.
- All art (spines, QR icon, logo, Game Master portrait) must come from fal.ai. A separate fal.ai logo is used in the header.
- Shelves changed to **SAVED + POPULAR**. Added the bigger search bar, the FULL LIBRARY view, and the Game Master as a floating round button with a pop-up chat.
- Spine prompts are based on the real boxes (Catan, UNO, Ticket to Ride). Pişti has no box of its own (it's played with a standard İskambil deck), so its spine is a card-table design.
- Spines were being cropped because they were generated at 2:1 → switched to **exact 3:1** (Ideogram) for UNO, Pişti and Ticket to Ride, and made every spine 3:1.
- Tap behaviour: briefly "pull out, then tap again to open" → now a **single tap** pulls the box out and then opens the game page.
- **Game page = rulebook (G3):** reviewed in 3 mockup rounds. Wood header with a carved CATAN plate and carved ◀/☰; parchment sheets with typewriter text (Special Elite); textures kept subtle (texture mainly on the header, flat wood elsewhere, parchment at 40 %). All labels English. Video right after the info card, then summary, contents, chapters. Per-chapter "Ask the Game Master" opens the chat with that section.
