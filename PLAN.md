# PLAN

Checkpoint for the supervisor run. Resume from this file alone. Statuses: todo / doing / review / done.

## Team

| Pane | Agent | Role | Worktree / branch |
|---|---|---|---|
| w1:p1 | supervisor (Claude Opus) | assigns tasks, reviews reports, merges into main | ~/Desktop/Explayn (main) |
| w1:pJ | worker-1 (`claude --model opus`) | worker | .worktrees/worker-1 / `worker-1` |
| w1:pG | worker-2 (`claude --model opus`) | worker | .worktrees/worker-2 / `worker-2` |
| w1:pH | worker-3 (`claude --model opus`) | worker | .worktrees/worker-3 / `worker-3` |
| w1:pF | qa (`agy`, Antigravity CLI) | QA, never edits source | reads any worktree |
| w1:pE | refactor (Claude, previous run) | holds P1, waiting on QA | .worktrees/refactor / `refactor` |

Worktrees are inside the repo (`.worktrees/`, git-ignored) instead of `../explayn-worker-N`, because agy only reaches paths inside its workspace (found in the previous run).

## Tasks

Workers never edit the same file at the same time; ownership is the "Files owned" column. Owners of todo tasks are assigned when the user gives tasks.

| # | Task | Owner | Status | Branch / worktree | Files owned |
|---|---|---|---|---|---|
| P1 | Split `mobile/App.js` into `mobile/src/` modules. Pure refactor, no visual or behaviour change. Update the App.js map in README. | worker `refactor` (pane w1:pE) | done (merged) | `refactor` / `.worktrees/refactor` | `mobile/App.js`, `mobile/src/**`, README.md (map section) |
| QA | agy QA agent `qa` (pane w1:pF), new brief sent, confirmed | supervisor | done | none | none |
| A | Game page (Catan only): info + video slot (expo-video, `video: null` placeholder) | worker-1 (w1:pJ) | done (merged) | `worker-1` (based on refactor) | `mobile/src/screens/GamePage.js`, `mobile/src/data/gameInfo.js`, `mobile/App.js`, package.json/lock, app.json, README game-page section |
| B | Game Master chat: free no-key AI (Pollinations), game-aware system prompt + Catan rules in our own words | worker-2 (w1:pG) | done (merged) | `worker-2` (based on refactor) | `mobile/src/api/askBot.js`, `mobile/src/components/Chat.js`, `mobile/src/data/rules/**`, README chat section |
| C | Real QR scanning with expo-camera (SDK 58), web keeps simulated fallback | worker `qr` | todo (after P1) | `qr` | `mobile/src/components/Scanner.js`, package.json/app.json (via `npx expo install`), README scanner section |
| G1 | Catan rulebook PDF -> cropped webp assets (300 dpi) + `manifest.json` + `index.js` require map | worker-1 (w1:pJ) | done (merged) | `worker-1` | `mobile/assets/rules/catan/**` (except Catan.pdf), README rulebook-assets section |
| G2 | Catan rules content (Turkish, own words, page refs, example boxes, image keys) in `mobile/src/content/catan.js`; chat rulebook + per-section context from it | worker-2 (w1:pG) | done (merged) | `worker-2` | `mobile/src/content/**`, `mobile/src/api/askBot.js`, `mobile/src/components/Chat.js`, `mobile/src/data/rules/**`, README chat/content sections |
| G3 | Catan game page UI: design proposal first (user OK needed), then build, fal.ai art | worker-3 (w1:pH) | done (merged) | `worker-3` | `mobile/src/screens/GamePage.js`, `mobile/src/components/rules/**`, `mobile/src/data/gameInfo.js`, `mobile/App.js`, `mobile/scripts/gen-images.mjs`, new fal art under `mobile/assets/images/`, package.json/lock/app.json, README game-page + Status + fal jobs |
| G4 | Upscale low-quality Catan PDF crops with a faithful fal.ai upscaler (no invented detail), cap 30 calls | worker-1 (w1:pJ) | done (merged) | `worker-1` | `mobile/assets/rules/catan/**`, `mobile/scripts/upscale-rules.mjs`, README rulebook-assets |
| G5 | Pişti rules content (EN) from pagat.com, `content/pisti.js` + SOURCE.md + chat rulebook | worker-2 (w1:pG) | done (merged) | `worker-2` | `mobile/src/content/pisti.js`, `mobile/assets/rules/pisti/SOURCE.md`, `data/rules/**`, askBot.js, Chat.js, README content/chat |
| G6 | GamePage data-driven per game + Pişti info/title plate (fal Ideogram) | worker-3 (w1:pH) | done (merged) | `worker-3` | GamePage.js, components/rules/**, gameInfo.js, App.js, gen-images.mjs, assets/images/title-* |
| G7 | Pişti art via fal.ai (cards + example scenes, keys fixed by supervisor), cap ~25 gens | worker-1 (w1:pJ) | done (merged) | `worker-1` | `mobile/assets/rules/pisti/**` except SOURCE.md |

## Catan page goal (2026-12-06)
- Source of truth: `mobile/assets/rules/catan/Catan.pdf` (12 pages, TR). Every rule must match it with page refs.
- Merge order: G1 -> G2 -> G3 (G3 rebased on both). QA: build + phone viewports 390x844 / 360x780 / 320 + rules-accuracy vs PDF.
- Content shape (contract between G2 and G3): `CATAN = { summary: [str], sections: [{ id, title, pages: [n], blocks: [ {type:"p",text} | {type:"example",title?,text,image?} | {type:"image",key,caption?} | {type:"cost",label,items:[key],result?:key} | {type:"list",items:[str]} ] }] }`. Image keys = keys of `CATAN_IMG` in `mobile/assets/rules/catan/index.js` (G1).
- Chat contract: App.js (G3) passes `section` (a CATAN section object or null) to `<Chat section game />`; Chat/askBot (G2) add it as context.

## fal.ai log (budget 10 generations for this goal)
| # | Prompt | Model | File | Used? |
|---|---|---|---|---|

## Merge order
P1 → then A/B/C merged one at a time by the supervisor, each after agy PASS. README conflicts are resolved by the supervisor.

## Open questions: rule videos (not in this run)
- Where do the videos come from: our own recordings, generated, or links to existing YouTube explainers (licensing)?
- Hosting: bundled assets, a CDN, or YouTube embeds? Is offline playback needed?
- One video per game or several short clips per rule section (setup, turn, scoring)?
- Player: `expo-video` (check the SDK 58 docs). Subtitles or translations (TR/EN)?
- Who makes the content for the existing 9 games, and what is the budget?

## Log
- 2026-12-06: supervisor started. Repo already on git (`main`, 2 commits), `.env` git-ignored.
- 2026-12-06: P1 done by worker (5a4abf0): export clean, main menu matches preview.png. Sent to agy QA with click-through of modals/library/game page.
- 2026-12-06: team re-set up per new brief: worker-1/2/3 (opus) + agy qa all confirmed. P1 QA was interrupted (agy exited); needs re-sending.
- 2026-12-06: user task: game page + video slot + free chat with rulebook, Catan only. A -> worker-1, B -> worker-2, both branched from refactor. worker-3 idle. Merge order: P1, B, A (A owns App.js).
- 2026-12-06: P1 agy PASS, merged into main, web export on main clean.
- 2026-12-06: B agy PASS (note: replies show raw markdown **; follow-up). Merged. A rebased onto main (README conflict resolved), sent to QA.
- 2026-12-06: A FAIL (Game Master button unusable on game page) -> fixed by worker-1 -> PASS. Markdown follow-up by worker-2 merged. A merged; web export on main clean. Waiting for user to check Catan.
- 2026-12-06: NEW GOAL Catan page. PDF moved to mobile/assets/rules/catan/Catan.pdf (9ddea9f). FAL_KEY present. No pdftoppm/pymupdf installed (PIL yes). G1/G2/G3 assigned.
- 2026-12-06: G1 done (325cdbf, 52 crops) -> QA. G2 done (dc300e9), aligning image keys. G3 proposal v1: parchment used (FLUX), divider + header banner rejected (3 gens). User: header must be real textured wood with carved CATAN + icons, typewriter font on parchment, use fal.ai a lot -> +10 gens allowed for v2. Defaults: TR labels, keep GM button with spacing.
- 2026-12-06: G3 proposal v2 ready (wood texture Ideogram, carved CATAN plate Ideogram, Special Elite typewriter font). fal: 13 generations total, 3 used (parchment.jpg FLUX, wood.png Ideogram, title-catan.png Ideogram), 10 rejected+deleted. Full log in worker-3 proposal-v2.md. Waiting for user OK. G1 merged (QA PASS after 1 fix round). G2 in QA.
- 2026-12-06: G2 QA PASS (rules accuracy vs all 12 PDF pages), merged. G3 v3 (simpler textures) shown to user.
- 2026-12-06: user approved v3 + changes: ALL ENGLISH (content too), bigger summary text, video right after info card. G2b: worker-2 translates content to EN. G1b: worker-1 transparent piece crops. G3: worker-3 full build on main.
- 2026-12-06: G2b (EN content) QA PASS merged. G1b transparent pieces: robber FAIL -> hand-traced fix, checked by supervisor, merged. main = ba412fb.
- 2026-12-06: agy quota exhausted (resets ~7 days) -> worker-1 is stand-in QA (read-only). G3 FAIL (clipped Ask subtitles, text <15px, blurry dev cards, squeezed slot, slow jump) -> fixed -> PASS. Merged G3. Found: Pollinations returns 403 (Turnstile) for browser requests, so chat fails on web; native untested. worker-2 made it explain instead of a generic error (merged). Open nits: "=" wraps at 360 in dev-card cost row; MainMenu scanner hint 13 px; GM button covers part of POPULAR shelf.
- 2026-12-06: user: fix low-quality pictures with fal.ai + Pişti rulebook. User chose pagat.com as Pişti source and fal.ai art. G4/G5/G6 started, G7 queued. Pişti keys: deck_fan card_jack card_2_clubs card_10_diamonds card_ace card_back ex_deal ex_capture ex_pisti ex_jack_capture ex_jack_pisti ex_scoring.
- 2026-12-06: G4 merged: 21 crops upscaled with fal-ai/esrgan RealESRGAN_x2plus, 26 calls, est. < $0.10. Supervisor checked ex_production by eye. G7 started.
- 2026-12-06: refactor pane (w1:pE) now read-only QA #2. G5 FAIL (invented suit note, bluff overreach, art claimed) -> fixed -> PASS, merged.
- 2026-12-06: G7 merged (6 fal calls, cards+scenes drawn in code for correct pips; supervisor checked contact sheet). G6 QA PASS (refactor pane) merged. G5b example texts match art, merged. Nits open: gameInfo.js:25 formatting, README:106 wording, GamePage.js:101 empty page Text for ref sections, tiny PIŞTİ labels baked into scenes.
- 2026-12-06: User tested on iPhone (Expo Go, signed in as user's Expo account, Metro on :8082 in pane w1:pK). Bugs: main menu not scrolling, game page empty. All Claude agents switched to Sonnet medium per user. worker-3 fix c0a8be8 (absoluteFillObject removed in RN 0.88; ImageBackground dropped) verified on iOS simulator, merged for phone re-test.
- 2026-12-06: merged ADD NEW GAME demo camera button (worker-2, expo-image-picker, untested on phone) and image sizing fixes (worker-3, checked on iOS simulator). Both skipped separate QA for live phone testing.
- 2026-12-06: supervisor added user's videos (catan.mp4 89 s, pisti.mp4 38 s, H.264) and logo (trimmed, cream plaque). Left kitapcik-kule-yarisi-ornek-yatay.mp4 untouched in project root.
- 2026-12-06: logo transparent (supervisor). Add Game demo page merged (worker-2): camera -> page with photo, TITLE, DETAILS, SAVE (demo only). Not tested on phone camera/keyboard.
- 2026-12-06: supervisor: logo wordmark white; ADD NEW GAME opens the page directly (no camera, + ADD PHOTO placeholder), expo-image-picker removed.
- 2026-12-06: short pages for chess/monopoly/uno/risk/ticket/okey/tavla merged (worker-3): info card, overview, key facts, emblem + 1 fal scene each. Usage window at ~90%.
