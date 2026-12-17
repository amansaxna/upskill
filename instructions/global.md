# Global instructions
- Stack defaults: Python 3.11+, SQLite/PostgreSQL, TypeScript for web. Pin versions in each module's `build/`.
- Module layout: `curriculum/phase-N/module-X.Y/{README.md,notes/,build/,eval/}`. README is generated; write everything else.
- Eval first: define the Done Criteria check before building. Record numbers (accuracy, latency, cost) in `eval/results.md`.
- Secrets: `.env` only, never committed. Provide `.env.example`.
- Site: `src/` is plain static HTML/JS; no build step. Run `python3 -m http.server -d src 8000`.
- Time: log minutes per session in `memory/progress.md`.
- Automation: use `make help`. Small targets first; new `scripts/` file only past ~15 lines or real logic.
