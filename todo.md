# Bootcamp to-do and requirements

Use this as the working backlog for decisions made during bootcamp conversations.
The [bootcamp roadmap](docs/bootcamp-roadmap.md) owns the sequence and all 62
curriculum entries. The [journey journal](memory/journey.md) records demonstrated
work. A checked implementation task does not imply curriculum completion.

## Current priority

### 1. Build the support-ticket agent

- **Status**  Pending evidence.
- **Goal**  Demonstrate a working agent workflow with clear tool boundaries.
- **Requirements**  Trace the repository, define tool schemas, build a raw loop
  and state graph with human approval, stopping conditions and failure handling.
  Compare context compaction and routing.
- **Acceptance**  Show a successful ticket trace and a failure case. Save code,
  test results and takeaways, then link them in the journey journal.
- **Source**  [Days 1–2](docs/bootcamp-roadmap.md#days-12--foundations-and-agent-harness)

### 2. Export the learning record

- **Status**  Requested, scope to confirm before implementation.
- **Goal**  Make the curriculum, personal notes and related learning records
  portable enough to reconstruct the learning workspace.
- **Proposed requirements**  Export a self-contained archive with relative paths,
  a manifest, source Markdown and referenced learning assets. Exclude credentials,
  local environment files, generated dependencies and unrelated personal data.
  Preserve original content and links.
- **Proposed acceptance**  Restore into a temporary directory, verify the manifest
  and representative links, and document what is included and excluded.
- **Open decision**  Confirm which personal-note locations and assets belong in
  the export. The original request did not specify a format or destination.

## Bootcamp sequence

All stages remain pending until their evidence is demonstrated. Track individual
entries in the roadmap and record evidence in the journey journal.

| Stage | Work | Acceptance evidence |
| --- | --- | --- |
| 1 · Days 1–2 | Foundations and agent harness | Ticket graph, trace and failure case |
| 2 · Days 3–5 | Data pipelines and classical ML | Versioned dataset, checks and classifier metrics |
| 3 · Days 6–8 | Embeddings and tiny-model pretraining | Tokenizer, loss, held-out evaluation and search |
| 4 · Days 9–11 | Structured extraction and human review | Validated JSON, error set and review interface |
| 5 · Days 12–14 | Custom RAG | Retrieval recall, citations, latency and cost comparison |
| 6 · Day 15 | Real-time inputs | Streaming demo and failure notes |
| 7 · Days 16–18 | MCP and agent integration | Tool contracts, recovery and permission checks |
| 8 · Days 19–21 | Inference and adaptation | Quality, latency, cost and privacy comparison |
| 9 · Days 22–24 | Evaluation and observability | CI evaluation report with regression traces |
| 10 · Days 25–30 | Secure deployment and capstone | Live demo, security review, runbook and handover |

## Interface and orchestration

- [x] **Scroll-linked depth**
  - **Requirement**  As the reader scrolls, move the forest layers at different
    rates and let each stage's content groups drift slightly into position.
  - **Acceptance**  Verify movement at two scroll positions, preserve readable
    text and navigation, and disable the effect for reduced motion or paused
    background. Scrolling must never change evidence.
  - **Verified**  Browser checks confirmed distinct forest and content offsets
    at two scroll positions. Paused and reduced-motion modes remove content
    movement. Scrolling leaves evidence unchanged.

- [x] **Align header controls**  Align the sunrise and background-motion icons
  with the navigation text. Remove their visible borders while retaining
  tooltips, keyboard focus and usable hit areas. Verify desktop and mobile.

- [x] **Landing and stage navigation**  Full-height desktop landing with tracking
  tools at the bottom. Subsequent stages use a vertical zero-to-ten rail and
  full stage details. Check with the bootcamp navigation regression test.
- [x] **Progress controls**  Calendar, roadmap marks and stage evidence remain
  separate. Navigation does not mark evidence. Check persistence and keyboard
  interaction in the browser.
- [x] **Worker briefs**  The [orchestrator](agents/orchestrator.md) assigns goals,
  inputs, owned files, requirements, outcomes and acceptance checks. Use up to
  six independent workers when useful and integrate their results centrally.
- [x] **Interface guide**  [Document controls and local storage](docs/bootcamp-interface.md).
- [ ] **Next learning session**  Establish available study hours and existing
  skills, then collect Stage 1 evidence. Update the journey journal and progress
  log with actual results.

## Request pipeline

### REQ-001 — Header alignment
- Status: verified
- Owner: header worker
- Requirements: Align both background icons with navigation text and remove visible borders.
- Acceptance: Desktop and mobile controls remain usable with visible keyboard focus.
- Evidence: Browser checks at desktop, tablet and mobile widths confirmed zero-width borders and keyboard focus.

### REQ-002 — Scroll-linked depth
- Status: verified
- Owner: orchestrator
- Requirements: Shift forest layers and stage content groups slightly as the reader scrolls.
- Acceptance: Verify two scroll positions, pause, reduced motion and unchanged evidence.
- Evidence: Browser checks confirmed distinct offsets and no content movement when paused or reduced.

### REQ-003 — Enforce worker intake
- Status: verified
- Owner: orchestrator
- Requirements: Supply current instructions and task requirements to each worker and require an acknowledgment before work.
- Acceptance: Reject missing or stale acknowledgments and invalid task records. Document limits and test the gate.
- Evidence: Agent pipeline unit tests reject missing and stale acknowledgments and invalid records. Project checks passed.

### REQ-004 — Remove active stage border
- Status: verified
- Owner: stage-rail worker
- Requirements: Remove the yellow rectangular border on the active stage row. Keep the connected line and highlighted point.
- Acceptance: Active row has no visible border on desktop or mobile. Keyboard focus remains visible.
- Evidence: Worker acknowledgment checked before handoff. Chromium at 1440px and 390px confirmed transparent row borders, no shadow and a yellow active dot.

### REQ-005 — Optically center header icons
- Status: verified
- Owner: header-alignment worker
- Requirements: Center the sunrise and background icons visually with Stages, Evidence and Full curriculum. Keep the controls borderless.
- Acceptance: Check the actual icon artwork and text alignment at desktop and mobile widths, preserving focus and tooltips.
- Evidence: Worker acknowledgment checked. Chromium at desktop, tablet and mobile widths confirmed centered icon boxes and the sunrise optical offset.

### REQ-006 — Camera descent through the landscape
- Status: verified
- Owner: landscape worker
- Requirements: Make scrolling move the mountain, land and tree layers at distinct visible rates, like descending through the scene. Keep the background framed and readable.
- Acceptance: Compare scroll positions in the browser, verify distinct layer movement, pause and reduced motion, and keep progress unchanged.
- Evidence: Browser checks confirmed distinct mountain, land and tree transforms, paused movement and unchanged progress.

### REQ-007 — Night and Morning scene controls
- Status: verified
- Owner: moon artwork worker and orchestrator
- Requirements: Add a moon to the night scene and keep Night and Morning controls visible at all times. Use labels and icons that fit the landscape.
- Acceptance: Both controls remain available, select the matching scene without changing evidence, and work with pause, reduced motion and narrow screens.
- Evidence: Chromium confirmed both controls, moon visibility, reduced-motion selection and unchanged evidence at desktop and mobile widths.

### REQ-008 — First-visit scene guide
- Status: verified
- Owner: scene guide worker
- Requirements: Show a compact, dismissible panel below the scene controls on the first visit. Explain how recorded effort advances the landscape from Night to Morning.
- Acceptance: The panel is accessible, fits narrow screens, stays dismissed on return and never changes evidence.
- Evidence: Browser checks confirmed the guide fits desktop and narrow screens, updates its stage count and stays dismissed after reload.

### REQ-009 — Moon rise and set
- Status: verified
- Owner: orchestrator
- Requirements: Move the moon toward the horizon as Morning arrives and raise it as Night returns.
- Acceptance: Verify both directions in the browser, preserve mobile framing and reduced-motion behavior, and leave evidence unchanged.
- Evidence: Chromium confirmed the moon moved down during Morning and returned upward during Night, with intermediate positions and unchanged evidence. Desktop and mobile reduced-motion checks passed.

### REQ-010 — Visible top-to-bottom landscape descent
- Status: verified
- Owner: landscape-depth worker and orchestrator
- Requirements: Make mountains, land and trees visibly move at different rates as the reader scrolls through the bootcamp, including the first stages.
- Acceptance: Compare rendered positions at the top, first stage and later stages. Preserve framing, pause, reduced motion and evidence.
- Evidence: Chromium measured distinct ridge, hill and tree transforms at the top, first stage and later stages. Pause and reduced-motion checks passed without changing evidence.

### REQ-011 — Sequence the moon and sun
- Status: verified
- Owner: orchestrator
- Requirements: Let the moon set before the sun rises, reversing the sequence for Night. Avoid simultaneous visible discs near 20% progress.
- Acceptance: Check intermediate progress in both directions, preserve reduced motion and leave recorded evidence unchanged.
- Evidence: Chromium sampled both directions at twelve progress values. The moon sets before the sun rises; a regression test checks non-overlap and unchanged evidence.

## Maintenance

For each agreed task, record its goal, requirements, acceptance evidence and
status here. Update this backlog when scope or priorities change. Keep ideas
with unresolved requirements marked as proposals. Run `make bootcamp-check`
after roadmap changes and the relevant tests after code changes.
