# Module 3.1

Phase 3: Integration Engineering, Agents & MCP

Status: [ ] not started

## [Primary] Reading Unfamiliar Codebases & Production Debugging
- *Topics:* Navigating unfamiliar open-source AI/MCP repos, reproducing customer bugs locally, interactive debugging (`pdb` / IDE breakpoints), reading async stack traces, and writing minimal regression tests.
- *Mini-Build:* Clone an open-source AI/MCP repo (e.g., an MCP server or LiteLLM/LangGraph sample), reproduce a real or injected bug with a debugger, and write a clean fix + unit test.

## [Primary] Raw Agent Loop & Resilient System Integration — Multi-Tool Ops Agent (Zero Frameworks)
- *Core:* Plain-code ReAct loop calling 3 tools (SQLite DB, REST API, file/report generator) with step budgets, trace logging, and graceful 500/timeout recovery.
- *Done Criteria:* Clean execution trace for every run + verified error recovery when a downstream tool fails.
- *References:*
- Agentic LLMs (tools, planning, workflows): https://lnkd.in/gVm6js9z
- Reasoning in LLMs: https://lnkd.in/gAACSUG6

## [Optional] `[+ Course Pattern]`: Chat Templates, Special Tokens & Agentic Reflection
- *Topics:* Inspecting raw chat templates and special tokens that drive tool calling under the hood, plus self-reflection/critique loops before final output.
- *Mini-Build:* Add a pre-output reflection step to your raw ReAct loop that critiques tool results for missing constraints and retries once if needed.

## [Optional] `[+ Production Pattern]`: Context Engineering & Compaction
- *Topics:* Token-budget management, preventing context rot in long sessions, and summarizing/pruning stale tool outputs while preserving core state.
- *Mini-Build:* Add a context-compaction manager to your raw ReAct loop so multi-turn sessions stay within a strict token ceiling.

## [Optional] `[+ Reasoning Model Extension]`: Tiered Routing Inside ReAct
- Use a fast model/SLM for routine tool calls, and escalate to a Reasoning Model (test-time compute) only on tool failures, conflicts, or multi-step root-cause planning.

## [Optional] `[Healthcare Extension]`: Simplified HL7 FHIR Mock Database
- Structure the mock SQLite database using simplified HL7 FHIR resources (`Patient`, `Observation`, `MedicationRequest`).

## Log
- (date, minutes, what moved)
