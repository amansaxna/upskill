# Module 2.1

Phase 2: Core AI Engineering (Extraction & Hybrid RAG)

Status: [ ] not started

## [Primary] Structured Outputs, Edge Cases & Streaming — Messy Document-to-Database Extractor
- *Core:* Full-stack app extracting structured JSON (Pydantic/Zod) from messy PDFs/text with retries, fallbacks, streaming UI, and low-confidence review flags.
- *Done Criteria:* 0% malformed JSON crashes across 30 messy test inputs, with per-document latency and token cost logged.

## [Primary] `[+ UX for AI / LUIs]`: Language User Interfaces & Human-Override UX
- *Topics:* Streaming affordances, surfacing model uncertainty/confidence states, inline citation/evidence previews, and frictionless human-override controls.
- *Mini-Build:* Upgrade your Module 2.1 frontend so low-confidence extracted fields highlight inline with one-click accept/edit controls and clear partial-failure states.

## [Optional] `[+ VLM Extension]`: Vision-Language Model Input Path
- Add a second input path accepting images/scanned PDFs directly via a VLM and compare table/layout accuracy against standard PDF text extraction.

## [Optional] `[Healthcare Extension]`: Clinical Negation Test Suite
- Add a test suite of synthetic clinical notes specifically verifying negation handling (e.g., "patient denies chest pain" is not extracted as active).

## Log
- (date, minutes, what moved)
