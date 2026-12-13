# CLAUDE.md

This file provides guidance to Claude Code (claude.ai/code) when working with code in this repository. Follow everything here unless Rajan says otherwise in the session. Personal, uncommitted overrides go in `CLAUDE.local.md` (gitignored).

## Project

- **Name:** DSL Bingo
- **What it is:** a single-file, zero-dependency bingo number caller that runs entirely in the browser
- **Repo:** `cdrrazan/Bingo` · **Visibility:** public · **License:** MIT
- **Stack:** vanilla HTML · CSS · JavaScript in one `index.html` · Node 22 for tooling only
- **Live / demo:** https://bingo-dsl.pages.dev
- **Author:** Rajan Bhattarai (@cdrrazan) · github@rajan.dev
- **Tickets:** GitHub issues

## What this is

A single self-contained bingo number caller — `index.html` holds all HTML, CSS, and JavaScript. No build step, no dependencies, no network requests (the sole external reference is a Google Fonts `<link>`). Everything ships in that one file.

## Commands

```bash
open index.html               # run: open the file directly
python3 -m http.server 8000   # or serve the folder, then visit http://localhost:8000
npx serve .                   # alternative static server
node scripts/check.mjs        # syntax-check the inline <script> (CI runs this)
```

There is no build, linter or test suite. Verify changes with `node scripts/check.mjs`, then load the page and exercise the flow by hand: draw, undo, reset, range change, voice, theme, reload (persistence), reduced motion, phone width.

## Architecture

Three layers inside `index.html`, kept deliberately separate:

- **`BingoGame` class (state + persistence)** — owns `minNumber`, `maxNumber`, `calledNumbers`, `voiceEnabled`. All mutations funnel through its methods (`getNextNumber`, `undoLast`, `updateRange`, `resetGame`, `setVoice`), and every mutation calls `saveState()`. It has zero DOM knowledge. `getNextNumber()` picks uniformly from not-yet-called numbers and pushes to `calledNumbers` — draw history is just the array order, which is what makes `undoLast()` a plain `pop()`.
- **DOM/render layer** — a flat `el` object caches element refs. `updateDisplay()` is the single re-render entry point: it re-syncs counts, button disabled states, board, and recent strip from game state. After any state change, call `updateDisplay()` rather than mutating DOM piecemeal. `renderBoard()` rebuilds all cells via a `DocumentFragment`.
- **Animation/actions layer** — `drawNext` → `rollTo` (rAF loop flashing random numbers for ~650ms) → `settleOn`. The `rolling` flag guards against concurrent draws and disables buttons mid-roll; it is honored in `drawNext`, `undo`, and reset. `prefers-reduced-motion` skips the roll and calls `settleOn` directly.

## Persistence

Two independent `localStorage` keys, both wrapped in try/catch so private mode degrades to in-memory:

- `bingoGame` — full game state (JSON). `loadState()` validates `minNumber`/`maxNumber` are finite before trusting stored data and falls back to defaults (0–90) on corruption.
- `bingoTheme` — `'dark'` or `'light'`, applied via `data-theme` on `<html>`. Default resolves from `prefers-color-scheme`.

## Conventions

- IDs in markup are `snake_case`; the `el` object maps them to `camelCase` keys.
- Theming is entirely CSS custom properties on `:root` (dark, the default) and `html[data-theme="light"]`. Add colors as variables, not hardcoded values, so both themes stay in sync.
- Range validation lives in two places by design: `BingoGame.updateRange()` guards state integrity (integers, non-negative, min < max) and returns a boolean; the click handler does the same checks to drive user-facing `alert()`s. Keep them consistent.
- JSDoc on the `BingoGame` class, its methods and every function. Inline comments explain *why*, not *what*. Update comments in the same commit as the code they describe.
- `camelCase` functions/variables · `PascalCase` classes · `UPPER_SNAKE_CASE` constants (`BingoGame` statics already follow this).

## How to work in this repo

1. **Before finishing any task:** `node scripts/check.mjs` passes, the flow is tested by hand in a browser, and docs are updated (README, CLAUDE.md, CHANGELOG `Unreleased`) if behaviour or commands changed.
2. **Commit only when Rajan asks**, then in small, atomic commits: one concern each, Conventional Commits (`feat:` `fix:` `refactor:` `docs:` `style:` `chore:` `build:` `ci:` `perf:`). If Rajan says "don't commit" / "I'll commit" / "review only", leave changes unstaged and hand back suggested messages.
3. **Branches:** base is `develop` if it exists on origin, else `main` (today: `main`). Never commit directly to `develop`/`main` unless Rajan says "commit to main". Branch name `type/desc`. Push and PRs need Rajan's OK. Never force-push, never merge a PR.
4. **Ask before:** adding any dependency, a build step, a network request, or splitting `index.html` into multiple files. Those break the single-file promise.
5. **Don't guess.** Never invent URLs, version history or features in docs.

## Required repo files

Keep these present and accurate: `README.md`, `LICENSE` (MIT), `CONTRIBUTING.md`, `CODE_OF_CONDUCT.md`, `SECURITY.md`, `CHANGELOG.md` (Keep a Changelog), `.github/` (`PULL_REQUEST_TEMPLATE.md`, `ISSUE_TEMPLATE/`, `CODEOWNERS`, `workflows/ci.yml`, `dependabot.yml`), `.editorconfig`, `.gitignore`, `.gitattributes`, `.nvmrc`.

## Never

- Commit secrets or `.env` files
- Force-push, or commit directly to `develop` / `main` (unless Rajan explicitly says "commit to main")
- Mix unrelated changes in one commit
- Add dependencies without asking
- Write placeholder images, fake badges, or invented docs content
- Rename the `localStorage` keys (`bingoGame`, `bingoTheme`) or the stored state shape without a migration: players would lose saved games
- Start, stop or restart servers or background processes unless asked
