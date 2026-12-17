# AGENTS.md — Operating Contract for `upskillWithAI`

Entry point for any agent in this repo. Read this, then `instructions/global.md`, `memory/progress.md`.

## Purpose
One focused place to learn the full AI / ML / FDE roadmap (`docs/roadmap.md`, 7 phases, 52 items) and publish it as a static site (`src/`).

## Rules
1. **Gate first.** Phase 0 (arithmetic/CS gate) must pass before Phase 1+. Use `skills/first-principles-teaching`.
2. **First principles, zero jargon.** Define every term: analogy → tiny example → exercise → real version.
3. **Source of truth = `docs/roadmap.md`.** Never hand-edit `src/data/curriculum.json` or module `README.md`; edit the roadmap, run `python3 scripts/build_curriculum.py`.
4. **Primary before Optional.** Optional items only when the target role needs them.
5. **Every module ships evidence:** code in `build/`, results in `eval/`, takeaways in `notes/`. "Done" = the module's Done Criteria met and logged.
6. **Update `memory/progress.md`** at the end of each session (date, minutes, module, next step).
7. **Ponytail + Caveman** apply always: smallest complete change, terse wording (`skills/ponytail`, `skills/caveman`). Keep required warnings.
8. **Git safety:** small commits (`type(scope): msg`), no secrets, no force-push, push only when asked.
9. **Personal data stays local.** No health or personal measurements in this repo.

## Skills
| Skill | Use when |
|---|---|
| ponytail, caveman | every session |
| first-principles-teaching | teaching any topic |
| module-scaffolder | adding/changing a module |
| curriculum-sync | roadmap edited → regenerate site data |
| build-and-eval | doing a module's mini-build |

## Agents (`agents/`)
mentor · curriculum-architect · reviewer
