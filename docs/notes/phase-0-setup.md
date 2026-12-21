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

## 0.3 — Frontend skeleton
**What I built:** A React and TypeScript app with a shared header, five routes and a language switcher for English, Hindi and Marathi. The three module pages are placeholders for now. There are 12 tests.

**Why this approach:** I set up translations before building real pages, because adding them later would mean editing every page. The layout starts from phone size, since most farmers will open it on a phone.

**Alternatives considered:**
- Next.js: useful for server rendering, but my backend is already FastAPI and I don't need a second server.
- Plain CSS or a component library: Tailwind lets me style quickly without a large set of ready-made components to override.
- Oxlint, which the Vite template now includes: faster, but ESLint is in my plan and is more widely known.

**Trade-offs / limitations:** All three languages load at once. That is fine while the files are small, but I could load them on demand later. The Hindi and Marathi text still needs a check by a fluent speaker. The hosting service must send every path to `index.html`, or refreshing `/market` will show a 404. I will set that up when I deploy.

**Problems hit and fixes:**
- The Vite template installed TypeScript 7, but `typescript-eslint` only supports versions below 6.1. I checked this before installing and pinned TypeScript 6.0.
- Git on Windows changes line endings to CRLF, and Prettier expects LF, so the format check would fail after a fresh checkout. I added a `.gitattributes` file that keeps LF everywhere.

**Likely interview questions:**
- Q: How does the translation system work?
  A: Every piece of text has a key, like `market.title`. Each language has a JSON file with the text for those keys. Components ask for the key, and i18next returns the text in the current language. When the language changes, React renders the page again.
- Q: How do you make sure no translation is missing?
  A: A test compares the keys in the Hindi and Marathi files with the English file and fails if they differ. TypeScript also knows the English keys, so a mistyped key fails the build. If something still slips through, the app shows English.
- Q: What is client-side routing?
  A: The browser loads one HTML page, and React Router swaps the content when the URL changes. Moving between pages doesn't need a full reload, so it feels fast. The server has to return the same `index.html` for every path.
- Q: Why do you update the `lang` attribute on the page?
  A: Screen readers use it to choose the right pronunciation, and browsers use it to pick suitable fonts. Without it, Marathi text could be read out as if it were English.
- Q: Why did you use TypeScript?
  A: It finds mistakes like wrong property names before the code runs. It also makes changes safer, because the compiler shows me every place that needs an update.

## 0.7 — Visual design: "Khet meets Haat"
**What I built:** A farm and village market theme for the app shell and Home page. It has my own Warli-style SVG artwork, a bottom menu on phones, a price ticker, feature tiles and sample produce cards. The rules are written down in `DESIGN.md`.

**Why this approach:** The app has two audiences, farmers and city customers, so it has to feel familiar and also look trustworthy. I used SVG and CSS instead of photos and animation libraries, because many farmers use cheap phones on slow networks.

**Alternatives considered:**
- Framer Motion: easier for complex animation, but it adds JavaScript for effects that CSS can do.
- Stock photos: look rich, but are much larger and don't give the app its own identity.
- Separate menus for phone and desktop: simple to write, but there would be two menus to maintain. I used one menu and changed its position with CSS.

**Trade-offs / limitations:** The first visit downloads about 435 KB, and around 270 KB of that is fonts, mostly Devanagari. Prices, farmers and listings are sample data and are labelled that way. The mic button only shows "Coming soon". Emojis look different on each phone.

**Problems hit and fixes:**
- Some of the first colour choices were hard to read. Turmeric text on cream had a contrast of only 1.9, and the target is 4.5. I measured every pair, moved that text onto a turmeric background, and added a darker terracotta.
- The first crop drawings looked like cactuses. I redrew them with leaf shapes and grain heads after looking at screenshots.

**Likely interview questions:**
- Q: Why do you animate only `transform` and `opacity`?
  A: The browser can usually handle these on the GPU without working out the page layout again. Animating things like width or top forces a new layout on every frame, which looks jerky on a cheap phone.
- Q: How does the scroll animation work without a library?
  A: I use IntersectionObserver, which tells me when an element enters the screen. A small React hook then changes a data attribute, and CSS does the animation. After that the observer is disconnected.
- Q: What is `prefers-reduced-motion`?
  A: It is a system setting for people who get dizzy or distracted by movement. All my decorative animation is inside one media query, so none of it runs when the setting is on. The ticker becomes a normal row that you can swipe.
- Q: How does the ticker loop without a jump?
  A: The price list is repeated four times in a row. The row slides left by exactly half its width, which is two lists, and then starts again. The start and end look the same, so you can't see the restart. The copies are hidden from screen readers.
- Q: How did you make sure the colours are readable?
  A: I calculated the WCAG contrast ratio for each text and background pair. Normal text should be at least 4.5 to 1. The results are in `DESIGN.md`, along with the pairs I must not use.
