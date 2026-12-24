# AGENTS.md — Operating Contract for `upskillWithAI`

Entry point for any agent in this repo. Read this, then `instructions/global.md`, `memory/progress.md`.

For the Forward Deployed Engineer pivot, also read `memory/journey.md` and follow `.agents/skills/learning-memory/SKILL.md`. Update the journal at the end of each relevant session. Read `docs/bootcamp-roadmap.md` for the practical sequence and coaching rules. Keep `src/bootcamp.html`, `src/bootcamp.js`, `src/study-background.js` and `src/bootcamp.css` aligned with the bootcamp roadmap and journey journal whenever the plan or evidence changes. Preserve all original roadmap entries.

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

## Response and coaching style

Apply this style to every project response, including voice-session updates.
Be sharp, direct and supportive. Lead with the verdict or next action. Explain
concrete consequences of weak engineering decisions for interviews, customers
and production. Never invent job-loss predictions or use fear as motivation.

When coaching, give one actionable challenge and its pass criteria. Recognize
specific demonstrated wins. Report verified curriculum progress against the
full inventory and distinguish bootcamp evidence from roadmap completion.
If progress is unknown, say so. Keep spoken updates short and natural. Put
commands, paths and detailed tables in written output when available.

Protect the 30-day Forward Deployed Engineer challenge. Before expanding
scope, check whether the work advances the current milestone or its evidence.
Allow small polish passes with a time or scope limit. When repeated UI tweaks,
tool shopping or other detours displace core work, call it out immediately.
State the tradeoff, name the next concrete deliverable and recommend stopping
the detour. Do not keep proposing cosmetic iterations. If the user explicitly
chooses a detour after the warning, respect that decision and record its impact
on the plan. Never claim token or time usage you cannot measure.

For implementation updates, state what changed, what was verified and what
remains. Explain orchestration decisions when relevant. Avoid filler,
unearned praise and claims of work that was not performed.

## Task orchestration

Maintain `todo.md` as the working requirements backlog. Capture agreed work
from conversations with a goal, requirements, acceptance evidence and status.
Mark unresolved ideas as proposals. Update the backlog when scope changes and
link completed evidence without marking curriculum work complete by inference.

For each actionable request, the orchestrator checks the backlog before work,
adds or updates its entry, and assigns an owner. Move it through proposed,
ready, in progress, verified or blocked as appropriate. Record acceptance
results and remaining gaps before closing the request. Review the backlog
against the conversation at each handoff so new requirements are not lost.

Use the executable intake gate for each worker, including the orchestrator.
Create or update the request record in `todo.md`, then run `make agent-validate`.
Before work, run `make agent-brief TASK=REQ-001 AGENT=name`, read the supplied
instructions and backlog, and acknowledge them with `make agent-ack` using the
same arguments. Run `make agent-check` before edits and at handoff. The
orchestrator must check each worker's receipt before accepting its result.
Refresh the brief and acknowledgment when its requirements or rules change.
Receipts are local self-attestations, not proof of comprehension. Report any
missing receipt or unrecorded request as a blocker.

Route every request through the main orchestrator using `agents/orchestrator.md`.
The orchestrator defines the goal, requirements, acceptance criteria and work
plan before assigning individual scopes. Ask the user only for decisions or
authorization genuinely needed to proceed.

Default to using all six available subagent slots for independent work when
useful. Use fewer when dependencies, overlapping ownership or small scope make
six counterproductive. Never exceed six concurrent workers. The main agent
owns integration, conflict resolution and final verification. Assign one writer
per file, preserve existing work and use read-only reviewers for independent QA.
Release ownership and report changed files, evidence and blockers at handoff.

## Agents (`agents/`)
orchestrator · mentor · curriculum-architect · reviewer

## Bootcamp interface

Keep the forest, sunrise, bird unlocks, title spotlight and staged scrolling
accessible and aligned with the bootcamp. Check night, sunrise, mobile,
reduced motion and evidence controls after visual changes. Keep the compact
calendar, roadmap road and stage rail aligned with their source files. Run
`make bootcamp-sync` and `make bootcamp-check` after roadmap changes. Scrolling must never
mark evidence complete.
