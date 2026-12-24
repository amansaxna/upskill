# upskill with AI — product requirements

This document maps the current product requirements to their source of truth, implementation, and acceptance checks. The roadmap is curriculum content; this document is the behavior contract for the site.

## Requirements map

| ID | Requirement | Source of truth | Affected surfaces | Acceptance criteria | Status |
|---|---|---|---|---|---|
| R-01 | The curriculum follows the base curriculum in `progress.md`. | `memory/progress.md` records the current learning state; `docs/roadmap.md` remains the curriculum source. | `src/data/curriculum.json`, landing, phases, workspace | Site reads generated curriculum data; progress is local and never edits the roadmap. | Implemented |
| R-02 | Every page uses **upskill with AI** as the product name. | `docs/DESIGN.md` and this document | All five HTML pages, browser titles, header labels | Visible header and document title use “upskill with AI”; no visible “Curriculum OS” brand remains. | Implemented |
| R-03 | A first load with no browser cache contains no user data. | Empty browser `localStorage` | Landing, workspace, calendar, reminders | Progress is `0/52`; no session, generated tasks, reminders, notes, or sample updates are shown. The curriculum structure remains visible. | Implemented |
| R-04 | Delete/reset clears all local user data and cache owned by the app. | `src/confirm-modal.js` storage key list | Non-landing pages | Reset requires confirmation, clears progress/session/task/reminder/criteria keys, marks the empty state, and reloads. Curriculum source files remain intact. | Implemented |
| R-05 | Users can toggle each curriculum phase from the left side of Workspace. | `docs/roadmap.md` phase IDs 0–6 | `workspace.html` left phase map | Each phase control is keyboard/click operable, changes the selected phase, and updates the right-side detail view without a page reload. | Partial — phase controls exist; full phase-to-detail data binding is still being consolidated. |
| R-06 | Each phase/module column generates the workspace for that module. | `src/data/curriculum.json` module IDs and details | Phases → Workspace | Selecting a phase/module shows its title, description, track, completion state, criteria, notes, and local evidence actions for that exact roadmap item. | Partial — module selection exists; several Stitch detail panels still contain legacy sample scaffolding. |
| R-07 | To-do items are consistent across screens. | Shared local task list `upskill-calendar-custom-todos` plus completion key `upskill-progress` | Calendar and Reminders | Both screens render the same explicitly-created local tasks; checking a task updates the shared state and survives refresh. | Implemented |
| R-08 | Reminders support short relative timers. | `upskill-reminders` local key | Reminders | “in 30 seconds”, “in 2 minutes”, and hours parse into local timers; due reminders show an in-page alert, optional vibration, and a short optional tone. | Implemented |
| R-09 | Export is available before destructive reset. | Export JSON schema in `confirm-modal.js` | Non-landing data controls | Export downloads `upskill-with-ai-local-data.json`; reset modal repeats the export action before confirmation. | Implemented |
| R-10 | All destructive actions require a guard. | Shared confirmation modal | Workspace/reminders/data controls | Delete/reset opens a modal with Cancel and Confirm; Cancel leaves state unchanged; Confirm performs the scoped deletion. | Implemented |
| R-11 | Phase 1 includes the pasted **Data Fluency & Applied ML Foundations — Beginner's Study Guide** verbatim, covering Modules 1.0–1.3, their chapter and sub-chapter definitions, sequential learning items, and worked examples. | `docs/roadmap.md` under `### Beginner's Study Guide: Data Fluency & Applied ML Foundations` | `src/data/curriculum.json`, `curriculum/phase-1/study-guide.md`, Phase 1 curriculum views | `scripts/build_curriculum.py` copies the guide into the generated Phase 1 `studyGuide` field and `curriculum/phase-1/study-guide.md`; the roadmap remains the only source of truth. | Implemented |

## State rules

- Curriculum content is read-only site data generated from the roadmap.
- User state is browser-local and must never be committed to Git.
- Empty state is the default. No roadmap item becomes a user task or reminder automatically.
- `upskill-progress` stores completed roadmap item IDs.
- `upskill-session` stores the local handle and pace only after the user starts a session.
- `upskill-reminders`, `upskill-calendar-todos`, `upskill-reminder-todos`, and `upskill-criteria` store user-created state.
- Reset removes all app-owned keys and leaves the curriculum source available.

## Verification commands

```bash
make test-unit
make pages
make test-ui  # requires Playwright
```

The unit contract tests cover the curriculum shape, clean state, reset keys, reminder timer contract, scripts, assets, and internal links. The Playwright smoke suite covers the landing zero state, Minimal View, calendar day progress, export/reset guard, and a short reminder timer against a local HTTP server.

## HTML behavior inventory

| Page | User-visible behaviors | Mapped requirements |
|---|---|---|
| `index.html` | Landing narrative scroll, showcase card rotation, Minimal View, theme switcher, local session setup, clean-state reset/sample controls, phase-map links | R-01, R-02, R-03, R-04 |
| `phases.html` | Phase 0–6 selector, phase detail panel, module completion toggles, workspace links, theme/header controls | R-01, R-02, R-05, R-06 |
| `workspace.html` | Left phase map, module selection, criteria toggles, notes modal, header/map collapse, destructive guard | R-02, R-04, R-05, R-06, R-10 |
| `calendar.html` | Calendar navigation, live day-progress bar, shared to-do list, add task, completion/in-progress/reorder actions, export/reset | R-02, R-03, R-04, R-07, R-09 |
| `reminders.html` | Shared to-do list, reminder creation, relative timer scheduling, due toast/tone/vibration, reminder deletion, export/reset | R-02, R-04, R-07, R-08, R-09, R-10 |
