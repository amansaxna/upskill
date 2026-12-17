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
| R-07 | To-do items are consistent across screens. | Shared local progress key `upskill-progress` | Calendar and Reminders | Both screens render the same explicitly-created local tasks; checking a task updates the shared state and survives refresh. | Implemented for generated/local task controls; legacy static panels are cleared on clean load. |
| R-08 | Reminders support short relative timers. | `upskill-reminders` local key | Reminders | “in 30 seconds”, “in 2 minutes”, and hours parse into local timers; due reminders show an in-page alert, optional vibration, and a short optional tone. | Implemented |
| R-09 | Export is available before destructive reset. | Export JSON schema in `confirm-modal.js` | Non-landing data controls | Export downloads `upskill-with-ai-local-data.json`; reset modal repeats the export action before confirmation. | Implemented |
| R-10 | All destructive actions require a guard. | Shared confirmation modal | Workspace/reminders/data controls | Delete/reset opens a modal with Cancel and Confirm; Cancel leaves state unchanged; Confirm performs the scoped deletion. | Implemented |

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
