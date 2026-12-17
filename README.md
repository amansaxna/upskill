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

## Agents
Start with [AGENTS.md](AGENTS.md).

## Phases
0 Foundations · 1 Data & ML · 2 Extraction & RAG · 3 Agents & MCP · 4 Inference & Distillation · 5 FDE: Evals, Security, Delivery · 6 Capstone
# upskill
