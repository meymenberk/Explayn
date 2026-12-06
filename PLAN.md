# PLAN

Checkpoint for the supervisor run. Resume from this file alone. Statuses: todo / doing / review / done.
Supervisor: Claude Opus (pane w1:p1). Workers: `claude --model sonnet`, max 3 at once, each in its own worktree `../explayn-<task>` on branch `<task>`. QA: `agy` (never edits source).

| # | Task | Owner | Status | Branch / worktree | Files owned |
|---|---|---|---|---|---|
| P1 | Split `mobile/App.js` into `mobile/src/` modules. Pure refactor, no visual or behaviour change. Update the App.js map in README. | worker `refactor` | doing | `refactor` / `../explayn-refactor` | `mobile/App.js`, `mobile/src/**`, README.md (map section) |
| QA | Start agy QA pane and send it the brief | supervisor | todo | none | none |
| A | Game page: design proposal first, needs user OK, then build | worker `gamepage` | todo (after P1) | `gamepage` | `mobile/src/screens/GamePage.js` (+ README game-page section) |
| B | Chat backend `/server` (Node, holds ANTHROPIC_API_KEY, cheapest model, mocked tests) | worker `chat` | todo (after P1) | `chat` | `server/**`, `mobile/src/api/askBot.js`, README chat section |
| C | Real QR scanning with expo-camera (SDK 58), web keeps simulated fallback | worker `qr` | todo (after P1) | `qr` | `mobile/src/components/Scanner.js`, package.json/app.json (via `npx expo install`), README scanner section |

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
