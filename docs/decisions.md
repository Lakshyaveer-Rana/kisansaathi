# Decision Log

One entry per important decision, newest last.

## 2026-12-21 — Use `ruff format` instead of `black`
**Decision:** Use ruff for both linting and formatting the Python code.
**Reason:** One tool and one config instead of two. It is fast, and its output is nearly identical to black's.
**Alternatives:** black with ruff for linting only. This works well too, but adds a second dependency and CI step for little benefit.
