#!/usr/bin/env python3
"""Build the ordered bootcamp map; validate references against the master roadmap."""
import argparse
import json
from pathlib import Path
import re

ROOT = Path(__file__).resolve().parents[1]
OUTPUT = ROOT / "src/data/bootcamp-map.json"
SCHEDULE = re.compile(r"^- Phase (\d+), entry (\d+) · ([\w.]+) · (.+)$")
MASTER = re.compile(
    r"^- \[.\] \*\*`\[(?:Primary|Optional)\]` Module (\d+\.\d+[A-Za-z]?)(.*?)\*\*"
)


def plain(text):
    """Remove inline Markdown delimiters, retaining the complete title text."""
    return text.replace("`", "").replace("*", "").strip()


def build():
    master = {}
    phase = None
    for line in (ROOT / "docs/roadmap.md").read_text(encoding="utf-8").splitlines():
        heading = re.match(r"^## Phase (\d+):", line)
        if heading:
            phase = int(heading[1])
            master.setdefault(phase, [])
        item = MASTER.match(line)
        if item and phase is not None:
            master[phase].append(item[1])

    source = (ROOT / "docs/bootcamp-roadmap.md").read_text(encoding="utf-8")
    start = "## Sequential bootcamp schedule\n"
    end = "## Frontier engineering track\n"
    if source.count(start) != 1 or source.count(end) != 1:
        raise ValueError("Expected one sequential schedule and frontier boundary")
    schedule = source.split(start, 1)[1].split(end, 1)[0]
    stages = []
    seen = set()
    number = 0
    for line in schedule.splitlines():
        heading = re.match(r"^### (Days .+?) — (.+)$", line)
        if heading:
            stages.append({"id": len(stages) + 1, "days": heading[1], "title": heading[2], "entries": []})
        item = SCHEDULE.match(line)
        if not item:
            if line.startswith("- "):
                raise ValueError(f"Unrecognized schedule entry: {line}")
            continue
        if not stages:
            raise ValueError("Entry outside a stage")
        phase_id, index, module = int(item[1]), int(item[2]), item[3]
        key = (phase_id, index)
        if key in seen:
            raise ValueError(f"Repeated master entry: {key}")
        if not 1 <= index <= len(master.get(phase_id, [])) or master[phase_id][index - 1] != module:
            raise ValueError(f"Master reference mismatch: {key}, module {module}")
        seen.add(key)
        number += 1
        stages[-1]["entries"].append({
            "number": number, "phase": phase_id, "entry": index,
            "module": module, "title": plain(item[4]),
        })
    expected = {(p, i) for p, items in master.items() for i in range(1, len(items) + 1)}
    if number != 62 or len(expected) != 62 or seen != expected or any(not s["entries"] for s in stages):
        raise ValueError(f"Expected all 62 master entries; schedule={number}, master={len(expected)}")
    return {"stages": stages}


def main():
    parser = argparse.ArgumentParser(description=__doc__)
    parser.add_argument("--check", action="store_true", help="fail if generated data differs")
    args = parser.parse_args()
    content = json.dumps(build(), ensure_ascii=False, indent=2) + "\n"
    if args.check:
        if not OUTPUT.exists() or OUTPUT.read_text(encoding="utf-8") != content:
            raise SystemExit("Bootcamp map is stale; run python3 scripts/build_bootcamp_map.py")
        print("Bootcamp map matches all 62 master entries")
    else:
        OUTPUT.parent.mkdir(parents=True, exist_ok=True)
        OUTPUT.write_text(content, encoding="utf-8")


if __name__ == "__main__":
    main()
