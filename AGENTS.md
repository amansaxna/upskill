# AGENTS.md — Operating Contract for `upskillWithAI`

Entry point for any agent in this repo. Read this, then `instructions/global.md`, `memory/progress.md`.

For the Forward Deployed Engineer pivot, also read `memory/journey.md` and follow `.agents/skills/learning-memory/SKILL.md`. Update the journal at the end of each relevant session.

## Purpose
One focused place to learn the full AI / ML / FDE roadmap (`docs/roadmap.md`, 7 phases, 52 items) and publish it as a static site (`src/`).

## Rules
1. **Foundations first.** Start with Phase 0 arithmetic and CS fundamentals. Learners may continue through later phases without a pass gate. Use `skills/first-principles-teaching` when teaching.
2. **First principles, zero jargon.** Define every term: analogy → tiny example → exercise → real version.
3. **Source of truth = `docs/roadmap.md`.** Never hand-edit `src/data/curriculum.json` or module `README.md`; edit the roadmap, run `python3 scripts/build_curriculum.py`.
4. **Primary before Optional.** Optional items only when the target role needs them.
5. **Every module ships evidence:** code in `build/`, results in `eval/`, takeaways in `notes/`. "Done" = the module's Done Criteria met and logged.
6. **Update `memory/progress.md`** at the end of each session (date, minutes, module, next step).
7. **Ponytail + Caveman** apply always: smallest complete change, terse wording (`skills/ponytail`, `skills/caveman`). Keep required warnings.
8. **Git safety:** small commits (`type(scope): msg`), no secrets, no force-push, push only when asked.
   Do not commit, stage, or create commits unless the user explicitly asks for it.
9. **Personal data stays local.** No health or personal measurements in this repo.

10. **Makefile is the task runner.** Add automation as small, single-purpose `make` targets (`## doc` comment, `.PHONY`, `_private` helpers, `?=` vars, no duplication). Compose big flows from small targets. Create a separate script in `scripts/` only when a target exceeds ~15 lines or needs real logic (loops/branches/parsing); then the target just calls it.
11. **Design system is law.** UI follows `docs/DESIGN.md`. Colors/fonts/spacing come from `src/tokens.css` only (`make lint-design`). Stitch pulls live in `design/stitch/` (reference, not shipped).

## Skills
| Skill | Use when |
|---|---|
| ponytail, caveman | every session |
| first-principles-teaching | teaching any topic |
| module-scaffolder | adding/changing a module |
| curriculum-sync | roadmap edited → regenerate site data |
| build-and-eval | doing a module's mini-build |
| hallmark | designing or auditing a website or UI |
| taste | building, restyling, or reviewing a frontend for visual direction |
| unslop | removing generic AI-style patterns from an existing UI |
| brag | turning a project into a short launch video |

## Agents (`agents/`)
mentor · curriculum-architect · reviewer
