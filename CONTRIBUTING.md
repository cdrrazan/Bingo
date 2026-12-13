# Contributing to DSL Bingo

Thanks for wanting to help. This is a small, single-file project, so the process is light, but a few rules keep it that way.

## Ground rules

- **Everything ships in `index.html`.** HTML, CSS and JavaScript live in that one file. Don't add a build step, a framework or a runtime dependency.
- **No network requests** beyond the existing Google Fonts `<link>`.
- **Keep both themes in sync.** Colors are CSS custom properties on `:root` (dark) and `html[data-theme="light"]`. Add new colors as variables, never hardcoded.
- **Behaviour changes need a reason.** Open an issue first for anything bigger than a bug fix, so we can agree on it before you build it.

## Local setup

No install needed. Open the file, or serve the folder:

```bash
open index.html                # macOS; or double-click the file
python3 -m http.server 8000    # then visit http://localhost:8000
npx serve .                    # alternative, needs Node
```

## Checks

There's no test suite yet. Before opening a PR:

1. Run the syntax check (Node 22, no dependencies):
   ```bash
   node scripts/check.mjs
   ```
   It parses every inline `<script>` in `index.html` and fails on a syntax error. CI runs the same command.
2. Load the page and exercise the flow by hand: draw, undo, reset, change the range, toggle voice and theme, reload to confirm state persists.
3. Try it with `prefers-reduced-motion` on, and at phone width.

## Code style

- 2-space indentation, LF line endings (see `.editorconfig`).
- `camelCase` functions and variables, `PascalCase` classes, `UPPER_SNAKE_CASE` constants.
- Element IDs in markup are `snake_case`; the `el` object maps them to `camelCase` keys.
- State changes go through `BingoGame` methods, then call `updateDisplay()`. Don't patch the DOM piecemeal.
- JSDoc on functions and class methods. Inline comments explain *why*, not *what*.

## Branches and commits

- Branch from `main`: `type/short-description` (for example `fix/undo-after-reset`).
- Use [Conventional Commits](https://www.conventionalcommits.org/): `feat:`, `fix:`, `refactor:`, `docs:`, `style:`, `chore:`, `build:`, `ci:`, `perf:`.
- One concern per commit.
- Add a line under `Unreleased` in `CHANGELOG.md` for anything a user would notice.

## Pull requests

Open the PR against `main` and fill in the template. Keep it focused on one change, and say *why* it's needed, not just what it does. CI must be green before review.

## Code of Conduct

This project follows the [Contributor Covenant](CODE_OF_CONDUCT.md). By taking part you agree to uphold it.
