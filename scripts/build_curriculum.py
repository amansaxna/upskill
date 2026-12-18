#!/usr/bin/env python3
"""Parse docs/roadmap.md -> src/data/curriculum.json and scaffold curriculum/phase-N/module-X.Y/.
Idempotent: never overwrites existing module files except README.md (generated)."""
import json, re, pathlib
root = pathlib.Path(__file__).resolve().parent.parent
lines = (root / "docs/roadmap.md").read_text().splitlines()
phases, phase, items = [], None, []
study_guide, in_study_guide = [], False
for l in lines:
    if l == "### Beginner's Study Guide: Data Fluency & Applied ML Foundations":
        in_study_guide = True
        continue
    if in_study_guide and re.match(r"## Phase \d+:", l):
        in_study_guide = False
    if in_study_guide:
        study_guide.append(l)
    m = re.match(r"## Phase (\d+): (.+)", l)
    if m:
        phase = {"id": int(m[1]), "title": m[2].strip(), "items": []}; phases.append(phase); continue
    m = re.match(r"- \[.\] \*\*`\[(Primary|Optional)\]` Module (\d+\.\d+[A-Za-z]?)(.*?)\*\*(.*)", l)
    if m and phase:
        title = (m[3] + m[4]).strip(" :—-")
        item = {"tag": m[1], "module": m[2], "title": title, "details": []}
        phase["items"].append(item); continue
    m = re.match(r"- \[.\] \*\*`\[(Primary|Optional)\]` Module (\d+\.\d+[A-Za-z]?)(.*)", l)  # fallback
    if phase and phase["items"] and (l.startswith("  - ") or l.startswith("    - ")):
        phase["items"][-1]["details"].append(l.strip()[2:])
# also catch items whose bold text is not closed on the same pattern
if study_guide:
    next(p for p in phases if p["id"] == 1)["studyGuide"] = "\n".join(study_guide).strip()
(root / "src/data").mkdir(parents=True, exist_ok=True)
(root / "src/data/curriculum.json").write_text(json.dumps(phases, indent=1))
for p in phases:
    by = {}
    for it in p["items"]: by.setdefault(it["module"], []).append(it)
    for mod, its in by.items():
        d = root / f"curriculum/phase-{p['id']}/module-{mod}"
        for sub in ("notes", "build", "eval"): (d / sub).mkdir(parents=True, exist_ok=True)
        body = [f"# Module {mod}\n", f"Phase {p['id']}: {p['title']}\n", "Status: [ ] not started\n"]
        for it in its:
            body.append(f"## [{it['tag']}] {it['title']}")
            body += [f"- {x}" for x in it["details"]] + [""]
        body.append("## Log\n- (date, minutes, what moved)\n")
        (d / "README.md").write_text("\n".join(body))
if study_guide:
    guide_path = root / "curriculum/phase-1/study-guide.md"
    guide_path.write_text("# Phase 1 Beginner's Study Guide\n\n" + "\n".join(study_guide).strip() + "\n")
print(sum(len(p["items"]) for p in phases), "items;", len(phases), "phases")
