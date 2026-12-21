# Decision Log

One entry per important decision, newest last.

## 2026-12-21 — Use `ruff format` instead of `black`
**Decision:** Use ruff for both linting and formatting the Python code.
**Reason:** One tool and one config instead of two. It is fast, and its output is nearly identical to black's.
**Alternatives:** black with ruff for linting only. This works well too, but adds a second dependency and CI step for little benefit.

## 2026-12-21 — Use Python 3.13 instead of 3.11
**Decision:** Develop on Python 3.13, and use the same version in CI and on Render.
**Reason:** It is already installed on my machine and will get security updates for longer than 3.11.
**Alternatives:** Python 3.11, as first planned. It would need a separate install, with no clear benefit for this project.
**To check later:** confirm that ONNX Runtime (Phase 1) and Prophet (Phase 2) install correctly on 3.13.

## 2026-12-21 — Pin TypeScript to 6.0
**Decision:** Use TypeScript 6.0 instead of 7.1, which the Vite template installs.
**Reason:** `typescript-eslint` 8.76 only supports TypeScript versions below 6.1.
**Alternatives:** TypeScript 7 with Oxlint, the template's default. ESLint is in the plan and more widely used.
**To check later:** move to TypeScript 7 when `typescript-eslint` supports it.

## 2026-12-21 — Keep LF line endings on every OS
**Decision:** Add a `.gitattributes` file that stores and checks out text files with LF.
**Reason:** Git on Windows converts files to CRLF, which makes Prettier's check fail even when nothing has changed.
**Alternatives:** Prettier's `endOfLine: auto`. It hides the problem for Prettier only, and files would still differ between machines.

## 2026-12-21 — Serve fonts from our own app
**Decision:** Install Baloo 2 and Mukta as npm packages (Fontsource) instead of linking to Google Fonts.
**Reason:** There is no request to a third party, and the fonts can work offline when the PWA is added in Phase 5.
**Alternatives:** Google Fonts link (simpler, but needs an outside connection), or system fonts (no download, but Devanagari looks different on each phone).
**Cost:** About 270 KB of fonts on the first visit. I load only one weight of Mukta to limit this.
