# CLAUDE.md — KisanSaathi

> Claude Code reads this file automatically at the start of every session.
> **PLAN.md is the source of truth** for scope, phases and tasks. Read it before doing anything.

---

## About this project

KisanSaathi is a solo final-year / placement project by **Lakshya Veer Rana** (IT, PES Modern College of Engineering, Pune).

It helps small farmers in three ways:
1. **Crop Doctor:** diagnoses crop disease from a leaf photo, with treatment advice in Marathi/Hindi/English
2. **Price Advisor:** forecasts mandi prices (Agmarknet data) and advises "sell now / wait"
3. **Direct Market:** farmers sell directly to consumers at a **fair price band** derived from the forecast (farmer earns more than mandi, consumer pays less than retail)

Voice input (Whisper) and regional languages run across all modules.

**Who you are working with:** a student who must explain and defend every line of this code in technical interviews. Teach as you build. Clarity beats cleverness.

---

## Session start checklist

1. Read `PLAN.md`.
2. Find the first unticked task (or the one I name).
3. Read the latest notes in `docs/notes/` and the Progress Log in PLAN.md for context.
4. Tell me: current phase, next task, and your plan for it in 3–5 bullets. **Wait for my OK before writing code.**

---

## Task workflow (follow for every task)

1. **Plan:** 3–5 bullets: files you'll touch, approach, anything ambiguous. Ask before guessing.
2. **Build:** small, readable changes. One task at a time.
3. **Verify:** run lint and tests (commands below). Fix failures before moving on.
4. **Explain:** short summary of what changed and why, plus any concept I should learn.
5. **Notes:** add an entry to `docs/notes/phase-N-<name>.md` using the template below.
6. **Decisions:** if we made a real choice (library, model, data source, formula), add it to `docs/decisions.md`.
7. **Update PLAN.md:** tick the checkbox and add a row to the Progress Log.
8. **Commit message:** suggest one in conventional-commit format. **Do not push unless I ask.**

---

## Interview notes template

Append to `docs/notes/phase-N-<name>.md` after every task:

```markdown
## <Task id> — <Task title>
**What I built:** 2–3 lines.
**Why this approach:** the reason.
**Alternatives considered:** what else, and why not.
**Trade-offs / limitations:** honest.
**Problems hit and fixes:** real bugs and how we solved them.
**Likely interview questions:**
- Q: ...
  A: ... (3–5 lines, simple words, written so I can say it out loud)
```

Write the notes in first person ("I chose…") and in plain English, because I'll revise from them.

---

## Commands

```bash
# Backend (from backend/)
python -m venv .venv && source .venv/bin/activate   # Windows: .venv\Scripts\activate
pip install -r requirements.txt
uvicorn app.main:app --reload                       # http://localhost:8000/docs
pytest -q
ruff check . && ruff format --check .
alembic revision --autogenerate -m "<msg>"
alembic upgrade head

# Frontend (from frontend/)
npm install
npm run dev                                         # http://localhost:5173
npm run lint
npm run test
npm run build
```

If a command here is wrong or missing, fix this section.

---

## Architecture rules

- **Backend layout:** `routers/` (thin: HTTP only) → `services/` (business logic, no FastAPI imports) → `models/` (SQLAlchemy) · `schemas/` (Pydantic).
- Every endpoint has a **Pydantic request/response schema** and **at least one test**.
- Config comes only from environment variables via `app/core/config.py` (pydantic-settings).
- DB changes go only through **Alembic migrations**. Never edit tables by hand.
- ML inference uses **ONNX Runtime**. Load the model once at startup, not per request.
- LLM calls go only through `app/llm/client.py` (provider-agnostic), so Gemini/Groq can be swapped.
- Frontend: API calls live in `src/api/`; server state via TanStack Query; all user-facing text through i18n keys (`en`, `hi`, `mr`). No hardcoded strings.
- Keep it one FastAPI app (modular routers), not microservices.

---

## Code style

- Python: type hints everywhere, ruff + ruff format, docstrings on public service functions.
- TypeScript: strict mode, functional components, no `any` unless justified in a comment.
- Names should say what things are (`calculate_fair_price_band`, not `calc_fpb`).
- Small functions. Add a comment only where the *why* isn't obvious.
- Prefer boring, well-known libraries over clever ones.

---

## Hard rules (never break)

1. **No secrets in code or commits.** Use `.env`; keep `.env.example` updated with dummy values.
2. **Never commit** datasets, `ml/data/`, large checkpoints, `.env`, `node_modules`, `.venv`.
3. **Treatment advice safety:** the LLM may only *rephrase* entries from `backend/app/llm/treatments.json` (sourced from ICAR / agricultural universities / KVK). It must **never invent chemicals, brands or doses**. Always append: "Confirm with your local KVK / agriculture officer before spraying."
4. **Low-confidence diagnosis** (below threshold) → ask the farmer to retake the photo. Never show a confident-sounding wrong answer.
5. **Payments are Razorpay test mode only.** Always verify webhook signatures. Never store card or bank details.
6. **Metrics must be honest:** report lab vs field accuracy separately, and always compare forecasts with a naive baseline. Label simulated numbers as simulated.
7. **No time-series leakage:** never train a forecast on data after the evaluation date.
8. **Stay in scope.** If something isn't in PLAN.md, ask first, or add it to "Future scope" in PLAN.md.
9. Don't delete or rewrite large parts of working code without explaining why and getting my OK.
10. Don't push, force-push, or rewrite git history unless I explicitly ask.

---

## Git conventions

- Branch per task: `p<phase>/<short-name>` (e.g. `p1/train-classifier`).
- Conventional commits: `feat(scope): …`, `fix(scope): …`, `docs(notes): …`, `test(scope): …`, `refactor(scope): …`, `chore: …`
- Scopes: `vision`, `forecast`, `advice`, `voice`, `market`, `auth`, `frontend`, `ml`, `infra`, `notes`.
- One task = code + tests + notes + PLAN.md tick in the same commit (or a small series).
- Tags at milestones: `v0.1` … `v1.0` (see PLAN.md).

---

## When stuck

- Say so plainly. Show the error, what you tried, and 2 options with trade-offs.
- Don't silently work around a failing test or disable a check.
- If an external API (Agmarknet, Whisper, LLM) behaves differently than expected, record it in `docs/decisions.md`.
