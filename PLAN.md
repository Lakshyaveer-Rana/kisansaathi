# KisanSaathi — Project Plan

> **Read this file first in every session.** It is the single source of truth for what we are building, in what order, and how we work.
> Owner: Lakshya Veer Rana (solo project) · Started: 21 Dec 2026

---

## 1. What we are building

**One line:** Farmers lose money twice: from late crop-disease detection and from selling through middlemen. KisanSaathi diagnoses crop disease from a leaf photo, forecasts mandi prices, and uses that forecast to set a **fair direct-sale price**, so the farmer earns more than at the mandi and the consumer pays less than retail.

**Users:** Farmer · Consumer · Admin

**Modules**
1. **Crop Doctor**: leaf photo → disease and confidence → treatment advice in Marathi/Hindi/English
2. **Price Advisor**: daily Agmarknet prices → 7–14 day forecast → "Sell now / Wait" advice
3. **Direct Market**: voice listing, fair price band, orders, group orders, test payments, ratings
4. **Voice + Language**: Whisper speech-to-text and a translated UI, shared by all modules

**Explicitly out of scope:** real money movement, KYC, delivery partner integration, in-app chat, native mobile app.

---

## 2. Tech stack

| Layer | Choice |
|---|---|
| Frontend | Vite + React + TypeScript, Tailwind, TanStack Query, Recharts, react-i18next, vite-plugin-pwa |
| Backend | Python 3.13, FastAPI, Pydantic v2, SQLAlchemy 2 + Alembic |
| Database | PostgreSQL (Neon or Render free tier); SQLite allowed for local tests |
| Jobs | APScheduler (daily price pull, forecast refresh) |
| ML training | PyTorch + timm on Kaggle/Colab GPU |
| ML serving | ONNX Runtime (CPU) |
| Forecasting | Prophet + naive baselines |
| LLM | Gemini or Groq free tier, called behind a provider-agnostic `llm` client |
| Speech | Whisper (hosted API first; `faster-whisper` optional) |
| Payments | Razorpay **test mode** only |
| Auth | Phone OTP (Firebase Auth, or a mock OTP in dev) + JWT; roles: farmer / consumer / admin |
| Quality | ruff (lint + format), pytest, mypy (backend); eslint, prettier, vitest (frontend) |
| CI | GitHub Actions: lint + tests on every push |
| Deploy | API → Render, Frontend → Vercel |

---

## 3. Repository structure

```
kisansaathi/
├── PLAN.md                  ← this file
├── README.md
├── .github/workflows/ci.yml
├── backend/
│   ├── app/
│   │   ├── main.py
│   │   ├── core/            # config, security, db session, logging
│   │   ├── models/          # SQLAlchemy models
│   │   ├── schemas/         # Pydantic schemas
│   │   ├── routers/         # auth, vision, forecast, advice, market, voice
│   │   ├── services/        # business logic (no FastAPI imports here)
│   │   ├── ml/              # onnx loader, preprocessing, class labels
│   │   ├── jobs/            # APScheduler jobs
│   │   └── llm/             # llm client, prompts, treatment knowledge base
│   ├── alembic/
│   ├── tests/
│   └── requirements.txt
├── frontend/
│   └── src/ (pages, components, api, i18n, hooks)
├── ml/
│   ├── notebooks/           # 01_train_classifier.ipynb, 02_forecast_backtest.ipynb
│   ├── data/                # gitignored; README explains how to download
│   └── reports/             # metrics JSON, confusion matrices, plots (committed)
└── docs/
    ├── architecture.md
    ├── decisions.md         # decision log (ADR-lite)
    ├── metrics.md           # final numbers, reported honestly
    └── notes/               # interview notes, one file per phase (see §6)
```

---

## 4. Phased build plan

Each task is small enough to finish, test, commit and push in one sitting.
**Definition of done for every task:** code works → tests pass → notes updated (§6) → committed and pushed (§7) → checkbox ticked here.

### Phase 0: Setup · *~1 day*
- [x] 0.1 Create GitHub repo, `.gitignore` (Python, Node, `ml/data/*` except its README, `.env`, `*.onnx` except `backend/app/ml/model.onnx` if < 50 MB), MIT license
- [x] 0.2 Backend skeleton: FastAPI app, `/health`, config via pydantic-settings, `.env.example`
- [x] 0.3 Frontend skeleton: Vite + React + TS + Tailwind, routing, i18n setup with `en`, `hi`, `mr`
- [ ] 0.4 PostgreSQL connection + Alembic initialised
- [ ] 0.5 CI workflow: ruff + pytest + eslint + vitest
- [ ] 0.6 `docs/` folder with empty `architecture.md`, `decisions.md`, `metrics.md`, `notes/`
- [x] 0.7 Visual design: "Khet meets Haat" theme, app shell and Home page, documented in `DESIGN.md`
- **Exit:** `/health` returns OK locally, CI is green.

### Phase 1: Crop Doctor · *~5 days*
- [ ] 1.1 Download PlantVillage; document the split (train/val/test, stratified, fixed seed) in `ml/data/README.md`
- [ ] 1.2 Train MobileNetV3-Large (baseline) and EfficientNet-B0 with timm; augmentations (random crop, flip, colour jitter, blur) to imitate field conditions
- [ ] 1.3 Evaluate: accuracy, macro F1, per-class F1, confusion matrix → `ml/reports/`
- [ ] 1.4 Field test: map PlantDoc classes that overlap with PlantVillage, plus 20–50 of my own photos; report the lab-vs-field gap
- [ ] 1.5 Export the best model to ONNX; verify ONNX outputs match PyTorch outputs
- [ ] 1.6 `POST /vision/diagnose`: image upload → top-3 classes + confidence; reject non-images and oversized files
- [ ] 1.7 Low-confidence handling: below threshold → "Not sure, retake photo in daylight, single leaf"
- [ ] 1.8 Frontend: camera/upload page → result card
- [ ] 1.9 Tests: preprocessing, endpoint contract, bad inputs
- **Exit:** upload a leaf photo in the browser and get a diagnosis. Metrics are in `docs/metrics.md`.

### Phase 2: Price Advisor · *~5 days*
- [ ] 2.1 Explore the data.gov.in Agmarknet API (daily prices) and Agmarknet historical exports; record findings and limits in `decisions.md`
- [ ] 2.2 Pick scope: 5–10 crops × Maharashtra mandis with the best history (e.g. onion, tomato, potato, soybean)
- [ ] 2.3 Tables: `commodities`, `markets`, `mandi_prices` (date, min, max, modal, arrivals), `forecasts`
- [ ] 2.4 Backfill history; clean duplicates, outliers and missing days
- [ ] 2.5 Daily APScheduler job: fetch → upsert → refresh forecasts; idempotent, with logging
- [ ] 2.6 Backtest notebook: Prophet vs naive (last value) vs seasonal naive, rolling-origin evaluation, MAPE per crop
- [ ] 2.7 `GET /forecast/{commodity}?market=` → history + forecast + interval
- [ ] 2.8 Sell/Wait rule: compare forecasted peak in the window against today, accounting for storage risk → plain-language advice
- [ ] 2.9 Frontend: price dashboard with chart and advice card
- [ ] 2.10 **Deploy Phase 1 + 2** (Render + Vercel) → add to resume
- **Exit:** live link shows a diagnosis and real forecasts. MAPE vs baseline is in `metrics.md`. Tag `v0.2`.

### Phase 3: Advice, Voice, Language · *~5 days*
- [ ] 3.1 Treatment knowledge base `backend/app/llm/treatments.json`: for each disease, cause, organic option, chemical option and prevention, **sourced from agricultural university / ICAR / KVK material**, with the source noted
- [ ] 3.2 LLM advice service: the LLM **only rephrases the knowledge base** into simple Marathi/Hindi/English. It must never invent chemicals or doses. Always add "Confirm with your local KVK / agri officer."
- [ ] 3.3 `POST /advice` (diagnosis + language) → structured advice
- [ ] 3.4 `POST /voice/transcribe` (Whisper); language hint mr/hi/en
- [ ] 3.5 Mic button component, reused across pages
- [ ] 3.6 Full UI translation for en / hi / mr
- [ ] 3.7 Voice eval set: 30–50 recorded sentences → transcription and extraction accuracy
- **Exit:** a farmer can do everything in Marathi by voice.

### Phase 4: Direct Market core · *~7 days*
- [ ] 4.1 Auth: phone OTP (mock in dev), JWT, role-based dependencies
- [ ] 4.2 Tables: `users`, `farmer_profiles`, `listings`, `orders`, `order_events`, `payments`
- [ ] 4.3 Listings CRUD (crop, qty, unit, grade, ready date, pincode, photos)
- [ ] 4.4 **Voice listing:** transcript → LLM extracts structured JSON (validated by a Pydantic schema) → farmer confirms or edits
- [ ] 4.5 **Fair price band service**
  - `farmer_floor = forecast_modal × (1 + farmer_margin)`
  - `consumer_ceiling = retail_reference × (1 − consumer_discount)`
  - `suggested = midpoint`; if floor > ceiling, flag "direct sale not favourable now"
  - Margins and retail reference are configurable; document the retail reference source in `decisions.md`
- [ ] 4.6 Consumer browse: filter by crop, sort by distance (haversine on pincode coordinates)
- [ ] 4.7 Order state machine: `placed → accepted → ready → picked_up → completed` (+ `cancelled`, `rejected`); invalid transitions rejected; every change logged in `order_events`
- [ ] 4.8 Razorpay test mode: create order → verify signature on webhook → hold → release on `completed` (simulated escrow)
- [ ] 4.9 Frontend: farmer dashboard (my listings, incoming orders), consumer marketplace, order tracking
- [ ] 4.10 Tests: state machine, price band, payment signature verification, role permissions
- **Exit:** create a farmer listing by voice, buy it as a consumer, and complete the order. Tag `v0.4`.

### Phase 5: Group orders, ratings, PWA · *~4 days*
- [ ] 5.1 Group orders: a society organiser creates a pool (crop, pickup point, date); members join with quantities; the pool becomes one order to the farmer when the minimum is met
- [ ] 5.2 Ratings both ways; average shown on profiles and listings
- [ ] 5.3 PWA: installable, offline cache of last diagnosis, last prices and my listings; queue actions while offline
- [ ] 5.4 Notifications: in-app first (status changes); SMS/WhatsApp only as future scope
- [ ] 5.5 Admin page: users, listings, disputes (basic)
- **Exit:** the full feature set works on a phone.

### Phase 6: Quality, metrics, launch · *~4 days*
- [ ] 6.1 Raise test coverage on services to ≥ 70%
- [ ] 6.2 Seed script with demo farmers, consumers and listings
- [ ] 6.3 Final `docs/metrics.md`: classifier (lab vs field), forecast MAPE vs baseline, voice extraction accuracy, simulated farmer gain and consumer saving
- [ ] 6.4 `docs/architecture.md` with a diagram
- [ ] 6.5 README: problem, demo GIF, live links, architecture, metrics, how to run, limitations, future scope
- [ ] 6.6 Production deploy; warm-up note for free tier
- [ ] 6.7 3–4 minute demo video
- [ ] 6.8 Final interview revision (`docs/notes/00-interview-cheatsheet.md`)
- **Exit:** tag `v1.0`. Project complete.

---

## 5. Metrics to report (be honest)

| Area | Metric | Compare against |
|---|---|---|
| Classifier | Accuracy, macro F1, per-class F1 | PlantVillage test vs field photos |
| Forecast | MAPE per crop (7-day horizon) | Naive and seasonal-naive baselines |
| Voice | Transcription quality, listing-field extraction accuracy | Hand-labelled eval set |
| Market | Farmer gain vs mandi, consumer saving vs retail | Simulated on demo data, labelled as simulated |

---

## 6. Interview notes system (do this alongside coding)

After **every task**, add to `docs/notes/phase-N-<name>.md` using this template:

```markdown
## <Task id> — <Task title>
**What I built:** 2–3 lines.
**Why this approach:** the reason for the choice.
**Alternatives considered:** what else and why not.
**Trade-offs / limitations:** be honest.
**Problems I hit and how I fixed them:** real bugs = best interview stories.
**Likely interview questions:**
- Q: ...
  A: ... (answer in my own words, 3–5 lines)
```

Also keep:
- `docs/decisions.md`: one entry per important decision (date, decision, reason, alternatives)
- `docs/notes/00-interview-cheatsheet.md`: built up during the project and polished in Phase 6. It covers the 60-second pitch, architecture walkthrough, key numbers, the 5 hardest bugs, and "what I'd do with more time"

Core concepts each phase must explain in its notes:
- **P1:** transfer learning, fine-tuning vs feature extraction, augmentation, class imbalance, F1 vs accuracy, domain shift (lab vs field), ONNX and why
- **P2:** time-series train/test without leakage, rolling-origin backtest, MAPE and its weaknesses, Prophet components, why baselines matter, idempotent jobs
- **P3:** grounding LLMs, hallucination control, structured output, prompt design, speech-to-text limits, i18n
- **P4:** JWT and RBAC, state machines, payment webhook signature verification, idempotency, database schema design, transactions
- **P5:** PWA and service workers, caching strategies, offline sync
- **P6:** testing pyramid, CI/CD, deployment, cold starts

---

## 7. Git workflow

- Branch per phase/task: `p1/train-classifier`, `p2/price-ingest`, `p4/order-state-machine`
- **Conventional commits:** `feat(vision): add /diagnose endpoint`, `fix(forecast): handle missing days`, `docs(notes): phase 1 transfer learning notes`, `test(market): order transitions`, `chore: ...`
- Commit small and often; **push at the end of every task** (code + notes + ticked checkbox together)
- Merge to `main` via PR (self-review: read the diff before merging); `main` must always pass CI
- Tag at milestones: `v0.1` (P1), `v0.2` (P2 deployed), `v0.3`, `v0.4`, `v0.5`, `v1.0`
- **Never commit:** `.env`, API keys, datasets, large model checkpoints

---

## 8. Rules for Claude Code

1. Read `PLAN.md` first. Work on **one task at a time**, the first unticked one unless told otherwise.
2. Before coding, state the plan for the task in 3–5 bullets. Ask if anything is ambiguous.
3. Keep business logic in `services/`; routers stay thin.
4. Every new endpoint gets a Pydantic schema and at least one test.
5. No secrets in code; use `.env` and update `.env.example`.
6. After finishing: run tests and lint → write the notes entry (§6) → tick the checkbox → update the Progress Log → suggest a commit message.
7. Explain non-obvious code briefly; Lakshya must be able to defend every line in an interview.
8. Do not add features outside this plan without asking. Put ideas in "Future scope" below instead.
9. For treatment advice, never let the LLM invent chemicals or doses (see 3.2).

---

## 9. Progress log

| Date | Task(s) | Notes |
|---|---|---|
| 2026-12-21 | Plan created | — |
| 2026-12-21 | 0.1 | `.gitignore` and MIT license added; ignore rules checked with `git check-ignore`. Chose `ruff format` over black. |
| 2026-12-21 | 0.2 | FastAPI skeleton with `/health`, settings and 6 tests. Moved from Python 3.11 to 3.13. |
| 2026-12-21 | 0.3 | React skeleton with routing, three languages and 12 tests. Pinned TypeScript 6.0. Hindi and Marathi text still needs a fluent check. |
| 2026-12-21 | 0.7 | "Khet meets Haat" theme, app shell and Home page with sample data, plus `DESIGN.md`. 23 frontend tests. |

---

## 10. Future scope (parking lot)

- Real payments + payouts (Razorpay Route), KYC
- Delivery partner integration, route batching for group orders
- SMS / WhatsApp notifications and IVR for feature phones
- Produce quality grading from photos
- More crops, district-level weather in the forecast
- FPO (Farmer Producer Organisation) accounts
