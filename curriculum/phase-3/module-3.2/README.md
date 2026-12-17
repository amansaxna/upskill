# Module 3.2

Phase 3: Integration Engineering, Agents & MCP

Status: [ ] not started

## [Primary] Model Context Protocol (MCP) & Human-in-the-Loop (HITL) — Service-Desk Action Agent over MCP
- *Core:* Wrap a mock CRM/ticketing DB behind an MCP server; auto-run reads, pause writes for UI approval cards.
- *Done Criteria:* Write mutations are architecturally impossible without explicit UI approval, and human edits are stored as feedback.

## [Optional] `[+ Course Pattern]`: Agent Memory Architectures (Short-Term vs. Long-Term)
- *Topics:* Separating single-session working memory from cross-session persistent memory (user preferences, entity facts, episodic recall) with TTL and user-scoped isolation.
- *Mini-Build:* Add a persistent long-term memory store (SQLite/Postgres + vector lookup) to your MCP agent so it recalls prior user preferences and resolved tickets across sessions.

## [Optional] `[+ Production Pattern]`: Durable Execution & Async Queues
- *Topics:* Persisting agent state across server restarts/timeouts, idempotent write-backs, and async job queues (PostgreSQL state tables, Redis/Celery, Inngest, or Temporal).
- *Mini-Build:* Persist paused HITL approval workflows to DB/queue so an agent resumes cleanly even if the backend restarts hours later.

## [Optional] `[+ Multi-Agent Coordination]`: Router + Specialist Sub-Agents
- Add a graph-based router (e.g., LangGraph) that delegates tasks to specialized sub-agents (e.g., Retrieval Agent vs. Action/Write Agent) with shared state and handoff limits.

## [Optional] `[+ Protocol Extension]`: A2A (Agent-to-Agent) Protocol *(Learn after MCP)*
- *Topics:* Agent Cards (`/.well-known/agent-card.json`), task lifecycle states, cross-vendor agent delegation, and signed-card trust boundaries (A2A v1.0).
- *Mini-Build:* Expose one specialist agent as an A2A server with an Agent Card and have a second client agent delegate a task to it over HTTP.

## [Optional] `[Healthcare Extension]`: Clinical / Billing Review Mode
- Add a mode where the agent drafts structured codes or chart updates and requires a signed human-approval token before writing back.

## Log
- (date, minutes, what moved)
