# Agent intake and verification

The orchestrator records each actionable request in the Request pipeline
section of [todo.md](../todo.md). Each record needs a unique request ID,
status, owner, requirements, acceptance criteria and evidence. Proposed and
blocked records cannot enter the worker gate.

## Worker workflow

From the repository root, substitute the assigned request and worker name.

```sh
make agent-validate
make agent-brief TASK=REQ-003 AGENT=worker
# Read the project rules, orchestrator guidance, backlog and assigned record.
make agent-ack TASK=REQ-003 AGENT=worker
make agent-check TASK=REQ-003 AGENT=worker
```

The worker runs the check before editing and at handoff. The orchestrator
checks each worker's receipt, reviews the actual deliverables against the
acceptance criteria, and records evidence in the request before closing it.
If the assigned record or rules change, repeat the brief and acknowledgment.
The brief command replaces any previous acknowledgment for that worker.

## What the gate verifies

The local receipt records that the brief was supplied and acknowledged.
The check rejects missing or stale receipts. Receipts live in the ignored
`.agent-receipts/` directory and are not shared through Git. Run the workflow
in the same checkout or explicitly arrange receipt transfer for isolated
workers.

The gate cannot prove reading or comprehension, detect requests never entered
in the backlog, or prevent a tool from editing files without running it.
The orchestrator must reconcile the conversation with the backlog and inspect
worker evidence. The standard project checks run record validation through
`make test-unit`. No global Codex execution restriction is installed.
