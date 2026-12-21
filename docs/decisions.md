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
