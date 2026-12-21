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
