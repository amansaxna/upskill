# Module 2.2

Phase 2: Core AI Engineering (Extraction & Hybrid RAG)

Status: [ ] not started

## [Primary] Production Hybrid RAG — Citation-Locked Policy & Docs Assistant
- *Core:* Hybrid search (BM25 + vector) + cross-encoder reranking + metadata filtering over dense docs with clickable inline citations and clean refusals.
- *Done Criteria:* Zero unsupported claims across a 20-question eval set including 5 unanswerable trap questions.

## [Primary] `[+ Long-Context vs. RAG]`: Context-Stuffing vs. Retrieval Trade-Offs
- *Topics:* Deciding when to stuff full documents into a 1M-token window (paired with prompt caching) vs. using Hybrid RAG, diagnosing lost-in-the-middle recall drops, and latency/cost break-even math.
- *Mini-Build:* Benchmark your 20-question eval set using full-context stuffing + prompt caching vs. your Hybrid RAG pipeline, comparing recall, p95 latency, and cost per 1,000 queries.

## [Optional] `[Healthcare Extension]`: CMS / Payer Coverage Guidelines
- Add a second document collection of public CMS/insurance coverage guidelines to test exact-match keyword retrieval on drug names and procedure codes.

## [Optional] `[+ Knowledge Graph Extension]`: Ontologies & GraphRAG
- *Topics:* Entity-relationship extraction, lightweight knowledge graphs, multi-hop retrieval where flat vector search fails, and shared business ontologies / semantic layers for reliable Text-to-SQL.
- *Mini-Build:* Build a small entity-relationship graph over a multi-document policy or product dataset and compare multi-hop question accuracy against standard vector RAG.

## Log
- (date, minutes, what moved)
