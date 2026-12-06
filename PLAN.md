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
