"""Check task briefs and local acknowledgments for the bootcamp workflow."""
import argparse
import hashlib
import json
from pathlib import Path
import re
import sys

ROOT = Path(__file__).resolve().parents[1]
RULES = ("AGENTS.md", "agents/orchestrator.md")
STATES = {"proposed", "ready", "in-progress", "verified", "blocked"}


def tasks(root):
    source = (root / "todo.md").read_text()
    section = source.split("## Request pipeline\n", 1)
    if len(section) != 2:
        raise ValueError("Missing Request pipeline section in todo.md")
    body = section[1].split("\n## ", 1)[0]
    parts = re.split(r"(?m)^### (REQ-\d+) — .+\n", body)
    result = {}
    for i in range(1, len(parts), 2):
        key, content = parts[i], parts[i + 1].strip()
        if key in result:
            raise ValueError(f"Duplicate task {key}")
        fields = dict(re.findall(
            r"(?m)^- (Status|Owner|Requirements|Acceptance|Evidence):\s*(.+)$", content
        ))
        missing = {"Status", "Owner", "Requirements", "Acceptance", "Evidence"} - fields.keys()
        if missing or fields.get("Status") not in STATES:
            raise ValueError(f"{key}: missing fields {sorted(missing)} or invalid status")
        if fields["Status"] == "verified" and fields["Evidence"].lower() in {"pending", "none", "n/a"}:
            raise ValueError(f"{key}: verified tasks need evidence")
        result[key] = content
    if not result:
        raise ValueError("No request records found")
    return result


def fingerprint(root, task):
    digest = hashlib.sha256()
    for name in RULES:
        digest.update(name.encode())
        digest.update((root / name).read_bytes())
    digest.update(task.encode())
    return digest.hexdigest()


def main():
    parser = argparse.ArgumentParser(description=__doc__)
    parser.add_argument("command", choices=("validate", "brief", "ack", "check"))
    parser.add_argument("--task")
    parser.add_argument("--agent")
    parser.add_argument("--root", type=Path, default=ROOT, help=argparse.SUPPRESS)
    args = parser.parse_args()
    try:
        records = tasks(args.root)
        if args.command == "validate":
            print(f"Valid request records: {len(records)}")
            return
        if args.task not in records or not args.agent or not re.fullmatch(r"[A-Za-z0-9_-]+", args.agent):
            raise ValueError("Provide a valid --task and an alphanumeric --agent")
        task = records[args.task]
        if args.command in {"brief", "ack", "check"} and any(
            f"- Status: {state}" in task for state in ("proposed", "blocked")
        ):
            raise ValueError("Proposed or blocked tasks must be made ready before work")
        digest = fingerprint(args.root, task)
        receipt = args.root / ".agent-receipts" / args.task / f"{args.agent}.json"
        saved = json.loads(receipt.read_text()) if receipt.exists() else {}
        if args.command == "brief":
            for name in RULES:
                print(f"\n--- {name} ---\n{(args.root / name).read_text()}")
            print(f"\n--- todo.md ---\n{(args.root / 'todo.md').read_text()}")
            print(f"\n--- Assigned task {args.task} ---\n{task}")
            saved = {"delivered": digest}
        elif args.command == "ack":
            if saved.get("delivered") != digest:
                raise ValueError("Run brief again before acknowledging current instructions")
            saved["acknowledged"] = digest
        else:
            if saved.get("acknowledged") != digest:
                raise ValueError("Missing or stale acknowledgment. Run brief, then ack")
            print(f"{args.task}: current brief acknowledged by {args.agent}")
            return
        receipt.parent.mkdir(parents=True, exist_ok=True)
        receipt.write_text(json.dumps(saved) + "\n")
        if args.command == "ack":
            print("Acknowledgment recorded")
    except (OSError, ValueError, KeyError) as error:
        print(f"Pipeline check failed: {error}", file=sys.stderr)
        sys.exit(1)


if __name__ == "__main__":
    main()
