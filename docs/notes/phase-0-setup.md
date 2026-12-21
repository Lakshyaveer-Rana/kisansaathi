# Phase 0: Setup — Interview Notes

## 0.1 — Repository, .gitignore and license
**What I built:** I set up the GitHub repo with a `.gitignore` for Python, Node, secrets, datasets and model files, and added an MIT license.

**Why this approach:** I wrote the ignore rules before any code, because a secret or large file stays in Git history even after I delete it. I kept one `.gitignore` at the root so all the rules are in one place.

**Alternatives considered:**
- Separate `.gitignore` files in `backend/` and `frontend/`: works, but the rules are harder to see together.
- GitHub's ready-made templates: long, and mostly about tools I don't use.
- Git LFS for models: not needed for one ONNX file under 50 MB.

**Trade-offs / limitations:** `.gitignore` cannot check file size, so I must check that `model.onnx` is under 50 MB myself. It also has no effect on files that are already tracked.

**Problems hit and fixes:** The first plan was to ignore `ml/data/` and re-include `ml/data/README.md`. That doesn't work, because Git doesn't look inside an ignored folder. I caught this when reviewing the plan and used `ml/data/*` with `!ml/data/README.md` instead. I confirmed both behaviours with `git check-ignore`.

**Likely interview questions:**
- Q: What is the difference between `ml/data/` and `ml/data/*` in `.gitignore`?
  A: `ml/data/` ignores the folder itself, so Git never looks inside and I can't re-include any file in it. `ml/data/*` ignores the items inside the folder, but not the folder. That lets me add an exception for the README with `!`.
- Q: What would you do if you committed an API key by accident?
  A: First I would revoke the key and create a new one, because it may already have been copied. Deleting the file in a new commit is not enough, since the old commit still has it. After that I could clean the history with a tool like `git filter-repo`.
- Q: Why do you commit `.env.example` but not `.env`?
  A: `.env` has real secrets, so it stays on my machine. `.env.example` lists the same variable names with dummy values. Anyone who clones the project can see what they need to configure.
- Q: Why did you choose the MIT license?
  A: It is short and well known, and it lets others use the code as long as they keep the copyright notice. Without a license, others have no clear permission to reuse the code.

## 0.2 — Backend skeleton
**What I built:** A FastAPI app with a `GET /health` endpoint. Settings come from environment variables through pydantic-settings, and there are six tests.

**Why this approach:** I used the folder layout from my plan from the start: a thin router, a Pydantic schema for the response, and all configuration in one file. `create_app(settings)` builds the app from the settings I pass in, so tests can use their own settings and don't depend on my `.env` file.

**Alternatives considered:**
- Flask: simple, but I would have to add validation and API docs myself. FastAPI gives me both from type hints.
- Django: has a lot built in, such as an admin site and templates, but I only need an API because my frontend is a separate React app.
- Reading `os.environ` directly: no type checks, so a wrong value would only fail later, when it is used.

**Trade-offs / limitations:** `/health` only shows that the API process is running. It does not check the database, which doesn't exist yet. Runtime and test packages share one `requirements.txt`, so production will install a few packages it doesn't need. Only direct dependencies are pinned, so the packages they depend on can still change version.

**Problems hit and fixes:** The tests passed but showed a warning that `httpx` is deprecated for Starlette's test client. I checked that the suggested replacement, `httpx2`, was listed by Starlette and FastAPI themselves, then switched to it. The tests now pass with warnings treated as errors.

**Likely interview questions:**
- Q: Why did you choose FastAPI?
  A: It checks request and response data using Python type hints and creates the API docs automatically. My ML code is also in Python, so the model and the API can live in one app.
- Q: What is a health check for?
  A: It is a small endpoint that hosting platforms call to see if the app is alive. If it stops answering, the platform can restart the app or stop sending traffic to it. Mine is simple on purpose, so it stays fast.
- Q: How do you manage configuration and secrets?
  A: All settings are in one pydantic-settings class that reads environment variables, or a `.env` file on my machine. Values are checked at startup, so a mistake like `ENVIRONMENT=prodution` stops the app straight away with a clear error. `.env` is never committed.
- Q: What is CORS and why do you need it?
  A: Browsers stop a page on one origin from reading responses from another origin unless the server allows it. My frontend and API run on different ports, so they are different origins. I list the allowed frontend addresses in the settings. CORS is a browser rule and does not replace authentication.
- Q: Why use a `create_app` function instead of only a global `app`?
  A: It lets each test build an app with its own settings. The real server still uses one global `app`, created from the environment.
