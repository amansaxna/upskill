---
name: curriculum-sync
description: Regenerate site data after roadmap edits.
---

Run `python3 scripts/build_curriculum.py`, then `python3 -m http.server -d src 8000` and confirm every phase renders and counts match the roadmap.
