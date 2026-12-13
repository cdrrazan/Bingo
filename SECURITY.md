# Security Policy

## Supported versions

DSL Bingo is a single static page with no releases yet. Only the latest commit on `main` (the version deployed at <https://bingo-dsl.pages.dev>) receives fixes.

| Version | Supported |
| --- | --- |
| `main` (latest) | ✅ |
| Older commits | ❌ |

## Scope

The app runs entirely in the browser: no backend, no accounts, no network requests beyond the Google Fonts stylesheet. It stores only game state and the theme choice in `localStorage`. Relevant reports include things like script injection through stored state, unsafe DOM handling, or a compromised third-party resource.

## Reporting a vulnerability

Please **do not open a public issue** for security problems. Report privately instead, through either:

- [GitHub private vulnerability reporting](https://github.com/cdrrazan/Bingo/security/advisories/new), or
- email to **github@rajan.dev**

Include the steps to reproduce, the browser and version, and the impact you see. You'll get an acknowledgement within a few days, and a fix or a clear answer as soon as the issue is confirmed.
