# upskillWithAI

Zero → FDE (Forward Deployed Engineer) curriculum: 7 phases, 15 modules, 52 checklist items, with a static site to browse and track it.

## Layout
```
docs/roadmap.md        source of truth
curriculum/phase-N/module-X.Y/{README.md,notes,build,eval}
capstone/              Module 6.1 flagship
src/                   static site (index.html, app.js, style.css, data/curriculum.json)
scripts/               build_curriculum.py (roadmap → json + module folders)
agents/ skills/ instructions/ memory/   agentic baseline
```

## Use
```
python3 scripts/build_curriculum.py      # after editing docs/roadmap.md
python3 -m http.server -d src 8000       # open http://localhost:8000
```
Site progress is saved in your browser (localStorage). GitHub Pages deploys the full `src/` directory on pushes to `main`.

Hosted pages:

- `index.html` — curriculum overview
- `phases.html` — all roadmap phases and items
- `workspace.html` — local completion tracker
- `calendar.html` — incomplete-item review list
- `reminders.html` — module evidence paths

## Bootcamp preview

Run `make start bootcamp` from the repository root and open
[the bootcamp navigator](http://127.0.0.1:8080/bootcamp.html). The server binds
to the local machine. Use `make start bootcamp BOOTCAMP_PORT=8081` to choose
another port. Stop the server with Ctrl+C.

The navigator follows [the bootcamp roadmap](docs/bootcamp-roadmap.md).
The forest background uses layered SVG silhouettes and slow CSS motion. Pause it from the navigation bar. The sunrise follows recorded stages. Four birds unlock at 20%, 40%, 60% and 80% of recorded bootcamp stages. Three.js animates their wings with an SVG fallback. The stage navigator snaps from the overview through all ten full-width stages. Scrolling adds subtle forest parallax, which pauses with background motion. Scrolling never records evidence. Use Night and Morning to preview either endpoint without changing progress. The first-visit guide explains the scene progression. Reduced-motion preferences keep the scene still.
The overview includes a 30-day calendar, a curved 62-entry roadmap and a ten-stage navigator. Select a date or entry to review it, and mark evidence explicitly. Calendar reviews and entry marks are stored locally and remain separate from stage evidence.
Select a stage to inspect its work and evidence. Stage marks are saved in
browser storage on this device. Record actual completed work in
`memory/journey.md` and `memory/progress.md` so it persists with the project.

After changing the original roadmap, run `make bootcamp-sync` to refresh the
preserved appendix and visual map, then `make bootcamp-check` to check both. Review the
stage descriptions in `src/bootcamp.js` alongside the roadmap.

## Agents
Start with [AGENTS.md](AGENTS.md). See the [agent pipeline guide](docs/agent-pipeline.md) for worker intake and verification.

## Phases
0 Foundations · 1 Data & ML · 2 Extraction & RAG · 3 Agents & MCP · 4 Inference & Distillation · 5 FDE: Evals, Security, Delivery · 6 Capstone
# upskill
