# Forward Deployed Engineer Bootcamp

## Goal

Spend one month building and deploying working AI systems. Start with a fast hands-on pass, then return to the foundations in the full roadmap. Use the original roadmap as the curriculum inventory. Every entry is preserved in the appendix.

## Coaching agreement

Be direct about gaps that would hurt in an interview or a customer deployment. Explain the practical consequence and give a concrete exercise. Recognize demonstrated progress and report the next milestone. Avoid predictions about losing a job.

Track progress in `memory/journey.md`. Count a curriculum entry as completed only when its done criteria have evidence. Track bootcamp exercises separately from full curriculum completion. Report completed entries out of the full inventory and identify remaining gaps.

Use a focus check before optional work. A small UI polish pass can help a
demo. Repeated polish that delays the stage evidence should trigger a direct
warning and a return to the next deliverable. If the learner chooses the detour,
record the tradeoff and adjust the plan.

## Sequential bootcamp schedule

This is an intensive first pass. Each stage has a build or lab and evidence to collect. Optional extensions can be explored in a short lab before deeper study. Pretraining uses a tiny model on synthetic data. Production scale training requires separate infrastructure and study.

### Days 1–2 — Foundations and agent harness

Trace a repository, write prompts and tool schemas, build a raw loop and state graph with approval and stop conditions. Compare context compaction and routing.

**Evidence**  Support ticket graph with trace and failure case.

**Roadmap entries**

- Phase 0, entry 1 · 0.1 · Arithmetic & CS Fundamentals
- Phase 0, entry 2 · 0.2 · Math for ML Intuition
- Phase 3, entry 1 · 3.1 · Reading Unfamiliar Codebases & Production Debugging
- Phase 3, entry 2 · 3.1 · Raw Agent Loop & Resilient System Integration — Multi-Tool Ops Agent (Zero Frameworks)
- Phase 3, entry 3 · 3.1 · `[+ Course Pattern]`: Chat Templates, Special Tokens & Agentic Reflection
- Phase 3, entry 4 · 3.1 · `[+ Production Pattern]`: Context Engineering & Compaction
- Phase 3, entry 5 · 3.1 · `[+ Reasoning Model Extension]`: Tiered Routing Inside ReAct

### Days 3–5 — Data and classical ML

Build SQL and Spark style ingestion, validate data, train a classifier and compare error costs. Explore local SLM and synthetic healthcare extensions.

**Evidence**  Versioned dataset, classifier metrics and data checks.

**Roadmap entries**

- Phase 1, entry 1 · 1.0 · Advanced SQL & Production Data Pipelines
- Phase 1, entry 2 · 1.0B · Core Machine Learning Foundations (Paradigms, Tasks & Theory)
- Phase 1, entry 3 · 1.1 · Classical ML vs. LLMs & Asymmetric Error Costs — High-Stakes Event Classifier
- Phase 1, entry 4 · 1.1 · `[+ SLM Extension]`: Local SLM Benchmark Column
- Phase 1, entry 5 · 1.1 · `[Healthcare Extension]`: Synthetic Triage / Readmission Tuning

### Days 6–8 — Embeddings and pretraining

Implement vector search and semantic deduplication. Train a tiny neural network and a small causal transformer on synthetic text. Compare pretraining, fine tuning and inference.

**Evidence**  Tokenizer, training loss, held-out evaluation and embedding search.

**Roadmap entries**

- Phase 1, entry 6 · 1.2 · Embeddings, Vector Math & Semantic Mapping — Semantic Deduplicator & Taxonomy Mapper
- Phase 1, entry 7 · 1.2 · `[Healthcare Extension]`: General vs. Biomedical Embeddings
- Phase 1, entry 8 · 1.3 · PyTorch Mechanics & Neural Network Foundations *(Core for ML Engineer roles; optional for pure FDE)*
- Phase 1, entry 9 · 1.4 · Deep Learning Foundations (The Bridge to Transformers)
- Phase 1, entry 10 · 1.5 · Transformers & LLM Internals

### Days 9–11 — Structured extraction

Build a document-to-JSON pipeline with validation, streaming and human override. Explore image inputs and negation cases.

**Evidence**  Extractor with an error set and review interface.

**Roadmap entries**

- Phase 2, entry 1 · 2.1 · Structured Outputs, Edge Cases & Streaming — Messy Document-to-Database Extractor
- Phase 2, entry 2 · 2.1 · `[+ UX for AI / LUIs]`: Language User Interfaces & Human-Override UX
- Phase 2, entry 3 · 2.1 · `[+ VLM Extension]`: Vision-Language Model Input Path
- Phase 2, entry 4 · 2.1 · `[Healthcare Extension]`: Clinical Negation Test Suite

### Days 12–14 — Custom RAG

Build ingestion, chunking, embeddings, BM25, hybrid retrieval, reranking and citations. Compare long context and graph retrieval on a fixed question set.

**Evidence**  Retrieval recall, grounded answers, latency and cost comparison.

**Roadmap entries**

- Phase 2, entry 5 · 2.2 · Production Hybrid RAG — Citation-Locked Policy & Docs Assistant
- Phase 2, entry 6 · 2.2 · `[+ Long-Context vs. RAG]`: Context-Stuffing vs. Retrieval Trade-Offs
- Phase 2, entry 7 · 2.2 · `[Healthcare Extension]`: CMS / Payer Coverage Guidelines
- Phase 2, entry 8 · 2.2 · `[+ Knowledge Graph Extension]`: Ontologies & GraphRAG

### Days 15 — Real-time inputs

Stream synthetic audio into an extractor. Measure latency and handle interruptions.

**Evidence**  Streaming demo with failure notes.

**Roadmap entries**

- Phase 2, entry 9 · 2.3 · Real-Time Voice & Audio: Streaming Voice-to-Extractor

### Days 16–18 — MCP and agent integration

Inspect Life Mirror, then build scoped MCP tools. Add memory, durable execution, routing, specialist agents, A2A and sandboxed browser work as small labs.

**Evidence**  Tool contracts, recovery demo and permission checks.

**Roadmap entries**

- Phase 3, entry 6 · 3.1 · `[Healthcare Extension]`: Simplified HL7 FHIR Mock Database
- Phase 3, entry 7 · 3.2 · Model Context Protocol (MCP) & Human-in-the-Loop (HITL) — Service-Desk Action Agent over MCP
- Phase 3, entry 8 · 3.2 · `[+ Course Pattern]`: Agent Memory Architectures (Short-Term vs. Long-Term)
- Phase 3, entry 9 · 3.2 · `[+ Production Pattern]`: Durable Execution & Async Queues
- Phase 3, entry 10 · 3.2 · `[+ Multi-Agent Coordination]`: Router + Specialist Sub-Agents
- Phase 3, entry 11 · 3.2 · `[+ Protocol Extension]`: A2A (Agent-to-Agent) Protocol *(Learn after MCP)*
- Phase 3, entry 12 · 3.2 · `[+ Execution Extension]`: Code Execution Sandboxes & Browser Agents
- Phase 3, entry 13 · 3.2 · `[Healthcare Extension]`: Clinical / Billing Review Mode

### Days 19–21 — Inference and model adaptation

Compare local quantization, privacy routing, caching, GPU sizing and serving. Run a small LoRA or distillation experiment and track it in MLflow. Review speculative decoding and reasoning traces.

**Evidence**  Latency, cost, quality and privacy comparison with an experiment record.

**Roadmap entries**

- Phase 4, entry 1 · 4.1 · Local/Quantized Inference & Privacy Routing — Hybrid Privacy & Cost-Routing Gateway
- Phase 4, entry 2 · 4.1 · `[+ Production Pattern]`: Prompt Caching & Semantic Caching
- Phase 4, entry 3 · 4.1 · `[+ GPU & CUDA Basics Extension]`: GPU Profiling, OOM Debugging & Sizing
- Phase 4, entry 4 · 4.1 · `[+ SLM Architecture Extension]`: Dense vs. MoE SLMs & Speculative Decoding
- Phase 4, entry 5 · 4.1 · `[+ Serving Infra Extension]`: Production Inference Serving (vLLM / SGLang) *(Primary for ML/Infra roles)*
- Phase 4, entry 6 · 4.1 · `[Healthcare Extension]`: HIPAA Safe Harbor Preset
- Phase 4, entry 7 · 4.2 · Fine-Tuning & Distillation (LoRA) — Distilled Schema-Extraction Small Model *(Primary for ML Engineer roles)*
- Phase 4, entry 8 · 4.2 · MLOps Experiment Tracking & Model Registry (MLflow) *(Primary for ML Engineer roles)*
- Phase 4, entry 9 · 4.2 · `[+ Reasoning Distillation Extension]`: Chain-of-Thought Trace Subset
- Phase 4, entry 10 · 4.2 · `[Healthcare Extension]`: Clinical-Note-to-JSON Dataset Mix

### Days 22–24 — Evaluation and observability

Build task and trajectory evals, feedback capture, prompt optimization, drift monitoring and model tier traces. Use synthetic cases for domain extensions.

**Evidence**  CI evaluation report with regressions and trace links.

**Roadmap entries**

- Phase 5, entry 1 · 5.1 · Eval-Driven Development & Observability — Automated CI Eval & Trace Harness
- Phase 5, entry 2 · 5.1 · `[+ Production Pattern]`: Automated Feedback-to-Eval Flywheel
- Phase 5, entry 3 · 5.1 · `[+ Agent Evals]`: Agent Trajectory Evals
- Phase 5, entry 4 · 5.1 · `[+ Multi-Model Extension]`: Model-Tier Trace Tagging
- Phase 5, entry 5 · 5.1 · `[+ Course Pattern]`: Programmatic Prompt Optimization (DSPy) & Public Benchmark Evals
- Phase 5, entry 6 · 5.1 · Live Drift Detection (Evidently) & A/B Canary Monitoring
- Phase 5, entry 7 · 5.1 · `[Healthcare Extension]`: Clinical Safety Judge Rubric

### Days 25–27 — Secure customer deployment

Scope a customer problem, implement access controls and scoped agent identity, deploy containers and study cloud networking and infrastructure. Review guardrail and regulated domain extensions.

**Evidence**  Deployment, acceptance plan, security review and handover.

**Roadmap entries**

- Phase 5, entry 8 · 5.2 · AI Security, RBAC & The FDE Handover Pack — Hardened Multi-Tenant Deployment + FDE Handover Brief
- Phase 5, entry 9 · 5.2 · `[+ Hosting & Deployment]`: Containerized Live Deployment
- Phase 5, entry 10 · 5.2 · Customer Discovery, Scoping Under Ambiguity & UAT Plan
- Phase 5, entry 11 · 5.2 · `[+ FDE Delivery]`: 90-Day Adoption Plan & Mock Client Discovery Drills
- Phase 5, entry 12 · 5.2 · `[+ Guardrail Micro-Model Extension]`: Local Sub-50ms Guardrail Classifier
- Phase 5, entry 13 · 5.2 · `[+ Agent Security]`: Non-Human Identity (NHI) & Scoped Agent Auth
- Phase 5, entry 14 · 5.2 · Enterprise Cloud AI Gateways, Kubernetes & VPC Basics
- Phase 5, entry 15 · 5.2 · `[+ Enterprise IaC]`: Infrastructure-as-Code (Terraform) & Secrets Management (Vault) *(Primary for Enterprise FDEs)*
- Phase 5, entry 16 · 5.2 · `[Healthcare Extension]`: Regulated Environment Appendix

### Days 28–30 — Capstone and handover

Integrate the strongest project pieces into a deployed customer workflow. Extract a reusable template and demonstrate recovery.

**Evidence**  Live demo, evaluation results, runbook and next learning plan.

**Roadmap entries**

- Phase 6, entry 1 · 6.1 · End-to-End Deployed Flagship Capstone
- Phase 6, entry 2 · 6.1 · Reusable Pattern Extraction (Template / SDK)

## Frontier engineering track

Use these practices across the month. Pick the simplest architecture that meets the task, then measure where added complexity helps.

| Practice | Build and demonstrate | Industry reference |
|---|---|---|
| Context engineering | Select relevant repository and customer context, track its source, and measure the effect of missing or stale context. | [OpenAI on repository knowledge and harnesses](https://openai.com/index/harness-engineering/) |
| Graph orchestration | Model state, branching, human approval and recovery. Compare a fixed graph with a bounded adaptive agent on the same task. | [Anthropic on agent patterns](https://www.anthropic.com/research/building-effective-agents) |
| Tool design and MCP | Expose narrow typed tools, enforce permissions in code and inspect tool inputs and outputs. Test a failed call. | [MCP development guide](https://modelcontextprotocol.io/docs/develop) |
| Evaluation and tracing | Build a representative task set. Score outcomes and intermediate actions, inspect traces, and detect regressions. | [OpenAI agent evaluations](https://developers.openai.com/api/docs/guides/agent-evals) |
| Long-running execution | Persist state, set budgets and timeouts, resume after interruption, and prevent duplicate writes. | [Anthropic on agent evaluations](https://www.anthropic.com/research/demystifying-evals-for-ai-agents) |
| Security and deployment | Scope credentials, isolate execution, require approval for writes, deploy with health checks and prepare rollback. | [OpenAI on the Codex sandbox](https://openai.com/index/inside-the-codex-sandbox/) |
| Customer delivery | Define a measurable customer outcome, ship a working integration and hand over operations and failure procedures. | Use the delivery and capstone entries in the full roadmap. |

### First sprint

Begin with the prompting and tool-use concepts you already know. Demonstrate them on a synthetic support ticket, then add a state graph, evaluation set and trace. Use Life Mirror to inspect real tool boundaries and identify where an adaptive loop would earn its cost. Continue to retrieval, deployment and customer delivery during the month.

The frontier references describe engineering practices from specific teams. Revisit them as tools change and judge each technique by evidence from your own project.

## Project review

For each project, record the problem, architecture, implementation, deployment steps, evaluation, failure cases and handover. Mark each exercise as planned, in progress or demonstrated. Link evidence in the journey journal.

## Deep study

After the first working pass, use the complete roadmap below to deepen the relevant foundations. Each original entry remains in its original order and wording.

<!-- BEGIN ORIGINAL ROADMAP -->
# FDE Learning Roadmap (foundations → practice → delivery)

# AI / ML / FDE Master Curriculum Checklist (Complete 2026 Edition)

> **Structure:** FDE core path with role-based tracks and advanced extensions. Complete the foundations first, then move through the phases at your own pace; no phase pass gate blocks progress.
> **Tags:** `[Primary]` = Core FDE path | `[Optional]` = Role-specific or advanced extension (Healthcare, ML Engineer, Enterprise FDE, Voice, or model engineering)

---

## Phase 0: Arithmetic & CS Foundations
- [ ] **`[Primary]` Module 0.1: Arithmetic & CS Fundamentals**
  - *Core:* Mental math, fractions, percentages, powers/logs, binary/hex, basic stats (mean, median, variance, probability), and Big-O intuition.
  - *Done Criteria:* Timed self-check with 90%+ accuracy on back-of-the-envelope calculations (e.g., VRAM math, token cost, latency budgets, and complexity estimates).
- [ ] **`[Primary]` Module 0.2: Math for ML Intuition**
  - *Topics:* Linear Algebra (vectors, matrices, matrix multiplication, dot products), Calculus & Optimization (derivatives, gradients, Gradient Descent, learning rates, Chain Rule), and Probability & Statistics (Normal/Binomial distributions, conditional probability, Bayes' Theorem).
  - *Mini-Build:* Write a pure-NumPy script (no ML libraries) that implements a single-variable Gradient Descent loop to fit a line, logs the loss dropping per step, and demonstrates a matrix-vector dot product.
  - *Done Criteria:* You can explain in plain English how a dot product measures similarity and how Gradient Descent updates weights using the Chain Rule.

---

## Phase 1: Data Fluency & Applied ML Foundations
- [ ] **`[Primary]` Module 1.0: Advanced SQL & Production Data Pipelines**
  - *Topics:* PostgreSQL schema design, indexing & `EXPLAIN ANALYZE`, CTEs, window functions (`ROW_NUMBER`, `RANK`, `LAG/LEAD`), deduplication, and strict input data validation (Pydantic / Pandera) before data hits a model. Add Apache Spark fundamentals (DataFrames, partitions, shuffles, joins, caching, and distributed execution), production ETL (batch vs. streaming, orchestration, schema evolution, and data-quality checks), dataset versioning and lineage (DVC / lakeFS), and SQL vs. NoSQL pipeline mechanics (relational joins/guarantees vs. document, key-value, wide-column, and analytical NoSQL patterns).
  - *Mini-Build:* Build a raw-to-clean PostgreSQL ingestion pipeline for messy event/transaction logs with automated schema validation and 5 analytical SQL queries; add a Spark transformation, a versioned dataset snapshot, and a short SQL-versus-NoSQL representation comparison.
- [ ] **`[Primary]` Module 1.0B: Core Machine Learning Foundations (Paradigms, Tasks & Theory)**
  - *Topics:* Learning Paradigms (Supervised, Unsupervised, Self-Supervised, Reinforcement Learning), Core Problem Types (Regression with MSE/MAE/R², Binary & Multi-Class Classification, Clustering with K-Means/DBSCAN, Dimensionality Reduction with PCA/UMAP), Core Algorithms (Linear Regression, Logistic Regression, Decision Trees, Random Forests/Bagging, Gradient Boosting, XGBoost, SVMs), and Core Theory (Bias–Variance Tradeoff, Overfitting vs. Underfitting, L1/L2 Regularization, k-Fold Cross-Validation, Hyperparameter Tuning) for tabular modeling.
  - *Mini-Build:* Build a side-by-side notebook/script on one tabular dataset comparing a Regression task, a Classification task, and an Unsupervised K-Means + PCA clustering visualization, logging k-fold CV scores and overfitting curves; include an XGBoost baseline alongside the linear and tree-based models.
  - *Done Criteria:* You can look at any business problem and immediately classify whether it is Regression, Classification, or Clustering, pick the right evaluation metric, and diagnose high bias vs. high variance.
- [ ] **`[Primary]` Module 1.1: Classical ML vs. LLMs & Asymmetric Error Costs — High-Stakes Event Classifier**
  - *Core:* Build a Python API (`scikit-learn` / `LightGBM`) for event classification and benchmark accuracy, latency, and cost per 10k rows vs. an LLM.
  - *Done Criteria:* Benchmark table + confusion matrix explaining your Precision/Recall threshold choice.
- [ ] **`[Optional]` Module 1.1 `[+ SLM Extension]`: Local SLM Benchmark Column**
  - Add a 3rd benchmark column using a local SLM (e.g., Gemma 4, Qwen 3, or Phi-4 Mini) via Ollama/llama.cpp to map the accuracy/latency/cost curve.
- [ ] **`[Optional]` Module 1.1 `[Healthcare Extension]`: Synthetic Triage / Readmission Tuning**
  - Swap in a public synthetic triage or readmission dataset (e.g., Synthea) and tune the decision threshold to minimize False Negatives.
- [ ] **`[Primary]` Module 1.2: Embeddings, Vector Math & Semantic Mapping — Semantic Deduplicator & Taxonomy Mapper**
  - *Core:* Ingest 500–1,000 messy records, cluster near-duplicates, and map free-text to a standardized taxonomy with an adjustable similarity threshold.
  - *Done Criteria:* Working CLI or mini web UI explaining why records matched or missed without hiding the math.
- [ ] **`[Optional]` Module 1.2 `[Healthcare Extension]`: General vs. Biomedical Embeddings**
  - Benchmark a general embedding model against a biomedical embedding model on synthetic clinical shorthand mapped to ICD-10 descriptions.
- [ ] **`[Optional]` Module 1.3: PyTorch Mechanics & Neural Network Foundations** *(Core for ML Engineer roles; optional for pure FDE)*
  - *Topics:* Tensors, broadcasting, autograd, loss functions, backpropagation, and writing a minimal training/evaluation loop from scratch to bridge `scikit-learn` and LoRA fine-tuning.
  - *Mini-Build:* Rebuild your Module 1.1 classifier as a small multi-layer perceptron (MLP) in raw PyTorch, logging training/validation loss curves and comparing against LightGBM.
- [ ] **`[Primary]` Module 1.4: Deep Learning Foundations (The Bridge to Transformers)**
  - *Topics:* Neural Network Building Blocks (Perceptrons, MLPs, Activation Functions: ReLU, Sigmoid, GELU, SwiGLU; Loss Functions, Backpropagation, Optimizers: SGD vs. AdamW), Training Stability (BatchNorm vs. LayerNorm, Dropout, Residual/Skip Connections, Vanishing/Exploding Gradients), and Pre-Transformer Architectures conceptually (CNNs for spatial/image data; RNNs & LSTMs for sequences and why their sequential bottleneck led to Transformers).
  - *Mini-Build:* Upgrade your Module 1.3 PyTorch MLP with LayerNorm, Dropout, and a Residual Connection, and benchmark convergence stability and validation loss against the vanilla MLP.
  - *Done Criteria:* You can explain why residual connections and LayerNorm stabilize deep networks and why RNNs struggled with long-range context.
- [ ] **`[Primary]` Module 1.5: Transformers & LLM Internals**
  - *Topics:* Self-Attention (Queries, Keys, Values — Q, K, V; scaled dot-product attention), Multi-Head Attention, Positional Encoding (Sinusoidal & RoPE), Transformer Variants (Encoder-only like BERT for embeddings, Decoder-only like GPT/Llama/Gemma/Claude for generation, Encoder-Decoder), the LLM Training Lifecycle (Pre-training next-token prediction -> Supervised Fine-Tuning / SFT -> Alignment via RLHF / DPO), and Decoding Mechanics (Logits, Softmax, Temperature, Top-k, Top-p, and KV Cache memory growth).
  - *Topics:* Modern Transformer Practical Tricks: FlashAttention (IO-aware attention), Grouped-Query / Multi-Query Attention (GQA/MQA for KV-cache reduction), RMSNorm, and SwiGLU.
  - *Topics:* Reasoning in LLMs: Test-Time Compute Scaling, Chain-of-Thought (CoT), and RLVR (Reinforcement Learning with Verifiable Rewards).
  - *Topics:* Long-Context Mechanics: Sliding-Window Attention, Context Rot ("lost-in-the-middle" degradation), and 1M-token context window latency/cost scaling.
  - *Mini-Build:* Implement a minimal single-head Scaled Dot-Product Attention block in raw PyTorch (~30 lines), inspect attention weight matrices on a short sentence, and write a small script demonstrating how Temperature and Top-p alter next-token probabilities.
  - *Done Criteria:* You can trace a prompt from tokenization -> embeddings + positional encoding -> self-attention -> logits -> sampled token, and explain why KV cache grows with context length.
  - *References:*
    - Transformer Fundamentals: https://lnkd.in/gaaRDexT
    - Transformer Models + Practical Tricks: https://lnkd.in/gy4FUwNY
    - Transformers -> Large Language Models: https://lnkd.in/gsPiCrEU
    - How LLMs Are Trained: https://lnkd.in/gvHJvgqP
    - Reasoning in LLMs: https://lnkd.in/gAACSUG6

---

### Beginner's Study Guide: Data Fluency & Applied ML Foundations
> **How to read this guide:** This document assumes you have **zero prior knowledge** of SQL pipelines, Machine Learning, Embeddings, or PyTorch. Every module explains *what* it is, *why* startups care about it, *what* each chapter and sub-chapter means in plain English, the exact sequential terms to learn, and a concrete worked example to walk through.

---

# Module 1.0: Advanced SQL & Production Data Pipelines `[Primary]`

### What is the idea behind it?
Before any AI or Machine Learning model can make a prediction, it needs clean, reliable data. In the real world, data arrives messy—duplicate rows, missing dates, broken formats, and random text. This module teaches you how to store, clean, validate, and query messy data using **PostgreSQL** (the industry-standard database) and Python.

### Why is it required?
A famous rule in AI is **"Garbage In, Garbage Out."** Even the smartest AI model will give wrong answers if you feed it duplicate or corrupted data. As a Forward Deployed Engineer (FDE) or AI Engineer, 50% of your job is plugging into messy company databases and making the data trustworthy.

### What do we cover?
1. Designing clean database tables and making queries fast.
2. Writing advanced SQL queries to analyze trends and remove duplicates.
3. Building a "bouncer" (validation layer) that catches bad data before it enters your system.

### What are the basics you need first?
Know what a **table** (like an Excel sheet), a **row** (one record), a **column** (one field), and basic `SELECT`, `WHERE`, and `JOIN` queries are.

---

## Chapter 1.0.1: PostgreSQL Schema Design & Query Performance
**Chapter Definition:** This chapter is about organizing your database like a well-labeled warehouse so you don't lose data and can find any record in milliseconds instead of minutes.

### Sub-Chapter 1.0.1a — Data Modeling
* **Definition:** Deciding how to split your data into tables and what data type each column should hold (numbers, text, dates, or flexible JSON).
* **Sequential Items to Learn:**
  1. **Raw vs. Clean Tables:** Keeping an untouched copy of incoming data (`raw_events`) separate from your cleaned table (`clean_events`).
  2. **Primary Key (`PRIMARY KEY`):** A unique ID for every row (like an order ID).
  3. **Foreign Key (`FOREIGN KEY`):** A link connecting one table to another (like linking an order to a customer).
  4. **`JSONB`:** A special PostgreSQL column type that stores flexible JSON objects (useful when incoming data changes shape).
  5. **`TIMESTAMPTZ`:** Storing dates *with* time zones so you never mix up IST, UTC, and EST.

### Sub-Chapter 1.0.1b — Indexing Basics
* **Definition:** An index is like the index at the back of a textbook. Instead of reading all 500 pages (rows) to find a topic, the database jumps straight to the exact page.
* **Sequential Items to Learn:**
  1. **Sequential Scan:** Reading every single row in a table (slow on big tables).
  2. **B-Tree Index:** The default index; great for exact matches (`WHERE user_id = 42`) and ranges (`WHERE created_at > '2026-01-01'`).
  3. **GIN Index:** A specialized index used for searching inside `JSONB` columns or full-text search.
  4. **Composite Index:** An index on two or more columns together (order matters!).

### Sub-Chapter 1.0.1c — Query Diagnostics
* **Definition:** Learning how to ask PostgreSQL *"Why is my query slow?"* and reading its answer.
* **Sequential Items to Learn:**
  1. **`EXPLAIN ANALYZE`:** A command you put in front of any SQL query to see the exact steps and milliseconds PostgreSQL took to run it.
  2. **Index Scan vs. Seq Scan:** Checking whether your index was actually used.
  3. **N+1 Query Problem:** Accidentally running 1,000 tiny queries in a loop instead of 1 smart `JOIN` query.

---

## Chapter 1.0.2: Analytical SQL & Deduplication
**Chapter Definition:** This chapter teaches you how to answer complex business questions (like *"What is the 7-day rolling average of errors?"*) and remove duplicate records directly inside SQL.

### Sub-Chapter 1.0.2a — Common Table Expressions (CTEs)
* **Definition:** A way to break a giant, confusing SQL query into clean, named, step-by-step building blocks using the `WITH` keyword.
* **Sequential Items to Learn:**
  1. **`WITH` clause syntax** (creating a temporary named result).
  2. **Chaining multiple CTEs** (Step 1: filter → Step 2: group → Step 3: final select).

### Sub-Chapter 1.0.2b — Window Functions
* **Definition:** Normally, `GROUP BY` squishes multiple rows into one summary row. A **Window Function** lets you calculate totals, rankings, or comparisons *across* rows while keeping every individual row visible.
* **Sequential Items to Learn:**
  1. **`OVER (...)`:** The keyword that turns a function into a window function.
  2. **`PARTITION BY`:** Grouping rows into mini-buckets (e.g., per customer).
  3. **`ORDER BY`:** Sorting rows inside each bucket (e.g., by date).
  4. **`ROW_NUMBER()`, `RANK()`, `DENSE_RANK()`:** Numbering rows inside each bucket.
  5. **`LAG()` and `LEAD()`:** Looking at the previous row's or next row's value (great for calculating day-over-day change).

### Sub-Chapter 1.0.2c — Production Deduplication
* **Definition:** Real-world APIs and webhooks often send the exact same event twice. Deduplication ensures you don't double-count revenue or create duplicate tickets.
* **Sequential Items to Learn:**
  1. **Idempotency:** Designing an operation so running it twice gives the exact same result as running it once.
  2. **`INSERT ... ON CONFLICT DO UPDATE` (Upsert):** Telling PostgreSQL: *"Insert this row; if the ID already exists, just update it instead of crashing."*
  3. **Deduplicating with `ROW_NUMBER()`:** Keeping only `row_num = 1` (the latest record per ID).

---

## Chapter 1.0.3: Defensive Ingestion & Schema Validation
**Chapter Definition:** This chapter teaches you how to inspect incoming data in Python *before* saving it to PostgreSQL, so one bad row doesn't crash your entire pipeline.

### Sub-Chapter 1.0.3a — Data Hygiene
* **Definition:** Anticipating the most common ways real-world data breaks.
* **Sequential Items to Learn:**
  1. Handling `NULL` / `None` / empty strings (`""`).
  2. Standardizing messy text (trimming whitespace, lowercasing emails).
  3. Parsing inconsistent date formats into ISO-8601 (`YYYY-MM-DD`).

### Sub-Chapter 1.0.3b — Strict Validation Layer
* **Definition:** Writing a strict rulebook (schema) in Python that every incoming row must pass.
* **Sequential Items to Learn:**
  1. **Pydantic (`BaseModel`):** Checking one row/JSON object at a time (e.g., `amount` must be a positive float).
  2. **Pandera:** Checking an entire Pandas DataFrame at once.
  3. **Quarantine Table (`quarantine_rows`):** Saving rejected rows alongside the exact error message so engineers can inspect them later without losing data.

### Worked Example — Module 1.0
> **Scenario:** Your startup receives customer support events from a webhook. Sometimes the webhook fires twice for the same `ticket_id`, and sometimes `priority` is missing.
>
> **Step 1 (Validate in Python with Pydantic):**
> If a row has `ticket_id: "T-101"` and `priority: None`, Pydantic rejects it and inserts it into `quarantine_rows` with `error = "priority is required"`.
>
> **Step 2 (Deduplicate in SQL with a CTE + Window Function):**
> ```sql
> WITH ranked_tickets AS (
>     SELECT
>         ticket_id,
>         status,
>         updated_at,
>         ROW_NUMBER() OVER (
>             PARTITION BY ticket_id
>             ORDER BY updated_at DESC
>         ) AS rn
>     FROM raw_events
> )
> SELECT ticket_id, status, updated_at
> FROM ranked_tickets
> WHERE rn = 1;
> ```
> **What just happened?** Even if `T-101` arrived 3 times, `ROW_NUMBER()` numbered the newest one as `1`, and `WHERE rn = 1` kept only the latest clean record.

---

# Module 1.1: Classical ML vs. LLMs & Asymmetric Error Costs `[Primary]`

### What is the idea behind it?
Not every AI problem needs a giant, expensive LLM like GPT or Gemini. **Classical Machine Learning** (models like Logistic Regression or LightGBM) can classify structured data (like spam, fraud, or support urgency) in **2 milliseconds for nearly $0**. This module teaches you how to build a classical ML model, tune it for real-world risk, and benchmark it against a local Small Language Model (SLM) and a Cloud LLM.

### Why is it required?
Startups burn huge amounts of money calling LLMs for simple classification tasks. Knowing when to use Classical ML vs. a local SLM vs. a Cloud LLM—and proving it with a benchmark table—makes you immediately valuable.

### What do we cover?
1. How to split data safely without "cheating" (data leakage).
2. Turning text and tables into numbers a model can learn from.
3. Measuring errors when one type of mistake is much more dangerous than another.
4. Benchmarking Classical ML vs. Local SLM vs. Cloud LLM.

### What are the basics you need first?
Basic Python (lists, dictionaries, functions) and understanding what a spreadsheet/table looks like in **Pandas**.

---

## Chapter 1.1.1: The ML Lifecycle & Data Leakage
**Chapter Definition:** How to train a model fairly and test it honestly, just like a teacher who doesn't give students the exact exam questions to memorize beforehand.

### Sub-Chapter 1.1.1a — Splitting Data Properly
* **Definition:** Dividing your dataset into separate buckets so you can measure how well the model performs on *unseen* data.
* **Sequential Items to Learn:**
  1. **Training Set (~70%):** The textbook the model studies from.
  2. **Validation Set (~15%):** Practice quizzes used to tune settings.
  3. **Test Set (~15%):** The final exam—touched **only once** at the very end.
  4. **Stratified Split:** Ensuring that if 5% of your data is "High Urgency", all three splits also have 5% "High Urgency".

### Sub-Chapter 1.1.1b — Preventing Data Leakage
* **Definition:** Data leakage happens when information from the Test Set accidentally sneaks into the Training Set, making your model look 99% accurate in testing but fail in production.
* **Sequential Items to Learn:**
  1. **Why Leakage Happens:** E.g., calculating the average of the *entire* dataset before splitting.
  2. **`scikit-learn` `Pipeline`:** A container that chains preprocessing + model training so statistics are calculated *only* on the training split.

### Sub-Chapter 1.1.1c — Handling Class Imbalance
* **Definition:** What to do when 95% of your rows are "Normal" and only 5% are "Urgent" (a model that guesses "Normal" every time is 95% accurate—and completely useless).
* **Sequential Items to Learn:**
  1. **The Accuracy Paradox:** Why raw accuracy lies on imbalanced datasets.
  2. **`class_weight="balanced"`:** Telling the model to pay extra attention to rare classes.

---

## Chapter 1.1.2: Feature Engineering & Baseline Models
**Chapter Definition:** Machine Learning models only understand numbers. This chapter teaches you how to convert text and categories into numbers and train your first two models.

### Sub-Chapter 1.1.2a — Tabular & Text Features
* **Definition:** Transforming raw columns (like `"country": "India"` or `"ticket": "server is down"`) into numeric columns.
* **Sequential Items to Learn:**
  1. **One-Hot Encoding:** Turning categories (`Red`, `Blue`) into `0`/`1` columns.
  2. **Scaling (`StandardScaler`):** Putting numeric columns (like `age` and `salary`) on a similar scale.
  3. **TF-IDF (`TfidfVectorizer`):** A fast math formula that turns sentences into numbers by giving higher scores to rare, important words (like `"outage"`) and lower scores to common words (like `"the"`).

### Sub-Chapter 1.1.2b — Training Baselines
* **Definition:** Building a simple model first before trying anything complex.
* **Sequential Items to Learn:**
  1. **`LogisticRegression`:** Fast, simple, easy to interpret linear baseline.
  2. **`LightGBM`:** A powerful Gradient Boosted Decision Tree—the king of tabular data.
  3. **Feature Importance:** Asking the model *"Which columns mattered most for your prediction?"*

---

## Chapter 1.1.3: Asymmetric Error Costs & Threshold Tuning
**Chapter Definition:** In real life, all mistakes are not equal. Missing a heart attack or a critical server outage (False Negative) is far worse than a false alarm (False Positive).

### Sub-Chapter 1.1.3a — Core Metrics
* **Definition:** The four numbers that tell you *how* your model is making mistakes.
* **Sequential Items to Learn:**
  1. **Confusion Matrix:** A 2×2 grid of True Positives (TP), False Positives (FP), True Negatives (TN), and False Negatives (FN).
  2. **Precision:** Out of everything the model flagged as Urgent, how many were *actually* Urgent?
  3. **Recall:** Out of all *actual* Urgent cases, how many did the model catch?
  4. **F1-Score:** A single balanced score combining Precision and Recall.

### Sub-Chapter 1.1.3b — Threshold Optimization
* **Definition:** Models output a probability (e.g., `0.38` chance of being Urgent). By default, anything above `0.50` is flagged. You can lower that bar to `0.25` to catch more urgent cases.
* **Sequential Items to Learn:**
  1. **`predict_proba()`:** Getting raw probabilities instead of hard `0`/`1` guesses.
  2. **Threshold Tuning:** Picking a custom cutoff (e.g., `0.25`) to hit a target Recall (e.g., catch ≥ 95% of emergencies).

---

## Chapter 1.1.4: Three-Way Benchmarking (`[+ SLM Extension]`)
**Chapter Definition:** Putting Classical ML, a Local Small Language Model (SLM), and a Cloud LLM head-to-head on the exact same test set.

### Sub-Chapter 1.1.4a — Serving & Benchmarking
* **Definition:** Measuring speed, cost, and accuracy side by side.
* **Sequential Items to Learn:**
  1. Wrapping your `LightGBM` model in a **FastAPI** endpoint.
  2. Running the same test rows through a **Local SLM** (e.g., Gemma 4 or Qwen 3 via Ollama).
  3. Running the same test rows through a **Cloud LLM API**.
  4. Measuring **p95 Latency** (the speed of the slowest 5% of requests) and **Cost per 10,000 rows**.

### Worked Example — Module 1.1
> **Scenario:** You built a Support Ticket Urgency Classifier on 1,000 test tickets (50 are truly Critical).
>
> | Model | Recall (Critical Caught) | p95 Latency | Cost per 10,000 Tickets |
> | :--- | :--- | :--- | :--- |
> | **LightGBM (threshold = 0.25)** | 94% (47/50) | 4 ms | ~$0.01 (CPU) |
> | **Local SLM (4B via Ollama)** | 96% (48/50) | 420 ms | ~$0.05 (local power) |
> | **Cloud Frontier LLM** | 98% (49/50) | 1,400 ms | ~$8.50 |
>
> **Takeaway:** You can now walk into a startup interview and prove *why* LightGBM or a Local SLM should handle 90% of traffic, escalating only borderline cases to the Cloud LLM.

---

# Module 1.2: Embeddings, Vector Math & Semantic Mapping `[Primary]`

### What is the idea behind it?
Keyword search (`Ctrl+F`) fails when two people use different words for the same thing (e.g., *"my screen is frozen"* vs. *"app is unresponsive"*). **Embeddings** convert sentences into lists of numbers (vectors) where sentences with **similar meanings** live close together in space.

### Why is it required?
Embeddings are the foundation of **RAG (Retrieval-Augmented Generation)**, semantic search, duplicate detection, and recommendation systems. If you understand the math behind embeddings, vector databases will never feel like magic.

### What do we cover?
1. How AI chops text into **tokens**.
2. How to measure similarity between two vectors using basic NumPy math.
3. Finding near-duplicate records and mapping messy text to clean categories.

### What are the basics you need first?
Basic Python and knowing what a list of numbers (an array) is.

---

## Chapter 1.2.1: Tokenization & Vector Math Foundations
**Chapter Definition:** Understanding how text enters an AI model (tokens) and how we measure the distance between two meanings (vectors).

### Sub-Chapter 1.2.1a — Tokenization
* **Definition:** AI models don't read words—they read chunks of characters called **tokens** (roughly ¾ of a word in English).
* **Sequential Items to Learn:**
  1. **Subword Tokenization (BPE):** How rare words get split into smaller pieces.
  2. **Token Count vs. Word Count:** Why API billing and context limits are measured in tokens.
  3. **Truncation:** What happens when your text exceeds the model's max token limit (the end gets silently chopped off!).

### Sub-Chapter 1.2.1b — Vector Geometry
* **Definition:** A vector is just a list of numbers (e.g., `[0.12, -0.45, 0.88, ...]`, often 384 or 1,536 numbers long) representing the "coordinates" of a sentence's meaning.
* **Sequential Items to Learn:**
  1. **Dimensionality:** How many numbers are in each vector.
  2. **Dot Product:** Multiplying matching numbers in two lists and adding them up.
  3. **Cosine Similarity:** Measuring the *angle* between two vectors (`1.0` = identical meaning, `0.0` = unrelated, `-1.0` = opposite).
  4. **L2 Normalization:** Scaling vectors to length `1` so Dot Product equals Cosine Similarity.

---

## Chapter 1.2.2: Generating & Indexing Embeddings
**Chapter Definition:** Turning a folder of 1,000 text records into vectors and searching through them quickly.

### Sub-Chapter 1.2.2a — Local Embeddings & Search
* **Definition:** Running a lightweight embedding model on your own laptop and searching it.
* **Sequential Items to Learn:**
  1. **`sentence-transformers`:** A Python library to generate embeddings locally for free.
  2. **Brute-Force Search:** Comparing your query vector against every vector in NumPy (instant up to ~50,000 rows).
  3. **ANN / HNSW (Concept):** Approximate Nearest Neighbors—the smart shortcut vector databases use when you have millions of rows.

---

## Chapter 1.2.3: Clustering, Deduplication & Taxonomy Mapping
**Chapter Definition:** Using cosine similarity to group duplicate bug reports and automatically tag messy text into fixed categories.

### Sub-Chapter 1.2.3a — Practical Semantic Apps
* **Definition:** Turning raw similarity scores into a useful product feature.
* **Sequential Items to Learn:**
  1. **Pairwise Similarity Matrix:** Comparing every item against every other item.
  2. **Similarity Thresholding:** Deciding that any two bug reports with Cosine Similarity `> 0.85` are duplicates.
  3. **Taxonomy Mapping:** Embedding 10 official categories, embedding a messy user ticket, and picking the closest category.

### Worked Example — Module 1.2
> **Scenario:** You want to know if two customer bug reports are duplicates:
> * **Bug A:** *"Checkout button doesn't respond on iPhone"*
> * **Bug B:** *"Can't click pay on iOS Safari"*
> * **Bug C:** *"How do I change my password?"*
>
> **Step 1:** Convert all 3 into vectors using `sentence-transformers`.
> **Step 2:** Compute Cosine Similarity in NumPy:
> * `similarity(Bug A, Bug B) = 0.87` → **Match! Flag as Duplicate** (above `0.80` threshold).
> * `similarity(Bug A, Bug C) = 0.14` → **Not a duplicate.**
>
> Notice that Bug A and Bug B share **zero important keywords**, yet embeddings caught the match instantly.

---

# Module 1.3: PyTorch Mechanics & Neural Network Foundations `[Primary]` *(Optional for pure FDE)*

### What is the idea behind it?
**PyTorch** is the engine behind almost all modern AI, including LLMs and LoRA fine-tuning. Instead of treating neural networks as a mysterious black box, this module teaches you how PyTorch stores numbers (**tensors**), how it learns from mistakes (**autograd**), and how to write a tiny neural network from scratch in ~50 lines of Python.

### Why is it required?
Even if you don't train giant LLMs from scratch, Phase 4 (GPU/CUDA memory debugging and LoRA fine-tuning) uses PyTorch under the hood. Understanding tensors and the training loop means you won't panic when you see a PyTorch error or a CUDA Out-of-Memory crash.

### What do we cover?
1. Tensors and moving data between CPU and GPU.
2. Automatic differentiation (`autograd`)—how a neural network figures out which weights to adjust.
3. Writing a clean, minimal training loop from scratch.

### What are the basics you need first?
Python classes (`class MyModel:`) and basic NumPy arrays.

---

## Chapter 1.3.1: Tensors & Device Mechanics
**Chapter Definition:** A **Tensor** is just a NumPy array that can run on a GPU and remember the math operations done to it.

### Sub-Chapter 1.3.1a — Tensor Operations
* **Definition:** Creating, inspecting, and reshaping tensors.
* **Sequential Items to Learn:**
  1. **Shape (`tensor.shape`):** E.g., `(32, 10)` means a batch of 32 rows, each with 10 features.
  2. **Data Types (`dtype`):** `float32` (standard), `float16` / `bfloat16` (half-size, faster on GPUs).
  3. **Reshaping:** `.view()`, `.reshape()`, and `.unsqueeze()`.
  4. **Broadcasting:** How PyTorch automatically aligns shapes when adding a small tensor to a big tensor.

### Sub-Chapter 1.3.1b — Host vs. Device
* **Definition:** Your computer has two brains: the **CPU (Host)** and the **GPU (Device)**. Both inputs and the model must live on the *same* brain to do math together.
* **Sequential Items to Learn:**
  1. Checking available hardware (`cuda`, `mps` for Mac, or `cpu`).
  2. Moving data with `.to(device)`.

---

## Chapter 1.3.2: Autograd & Backpropagation
**Chapter Definition:** How a neural network actually *learns*: it makes a guess, measures how wrong the guess was (**Loss**), and works backward (**Backpropagation**) to nudge its internal knobs (**Weights**) in the right direction.

### Sub-Chapter 1.3.2a — Computational Graphs & Gradients
* **Definition:** PyTorch's built-in calculus engine that calculates those nudges automatically.
* **Sequential Items to Learn:**
  1. **`requires_grad=True`:** Telling PyTorch *"Track the math on this tensor so we can learn from it."*
  2. **`.backward()`:** Computing the gradients (the direction and size of each nudge).
  3. **`optimizer.zero_grad()`:** Clearing old gradients before the next step (forgetting this is the #1 beginner bug!).
  4. **`with torch.no_grad():`:** Turning off tracking during evaluation/inference to save memory and run faster.

---

## Chapter 1.3.3: Building & Training an MLP from Scratch
**Chapter Definition:** Putting all the pieces together into a working neural network (a Multi-Layer Perceptron) and training it on your Module 1.1 dataset.

### Sub-Chapter 1.3.3a — Data & Model Abstractions
* **Definition:** PyTorch's standard way of feeding data in batches and defining layers.
* **Sequential Items to Learn:**
  1. **`Dataset` & `DataLoader`:** Feeding 32 or 64 rows at a time (mini-batches) instead of the whole dataset at once.
  2. **`nn.Module`:** The base class for all PyTorch models.
  3. **Core Layers:** `nn.Linear` (weighted math), `nn.ReLU` (activation function), `nn.Dropout` (prevents memorizing/overfitting).

### Sub-Chapter 1.3.3b — The 5-Step Training Loop
* **Definition:** The exact 5 lines of code that power almost every deep learning training run on Earth.
* **Sequential Items to Learn:**
  1. **Loss Functions:** `BCEWithLogitsLoss` (binary yes/no) vs. `CrossEntropyLoss` (multi-class).
  2. **Optimizer (`AdamW`):** The algorithm that updates the weights.
  3. **`model.train()` vs. `model.eval()`:** Switching modes between training and testing.

### Worked Example — Module 1.3
> **The 5-Step PyTorch Training Loop (Memorize this pattern):**
> ```python
> for batch_x, batch_y in train_loader:
>     optimizer.zero_grad()              # 1. Clear old gradients
>     predictions = model(batch_x)       # 2. Forward pass (make a guess)
>     loss = loss_fn(predictions, batch_y) # 3. Measure how wrong the guess was
>     loss.backward()                    # 4. Backward pass (compute nudges)
>     optimizer.step()                   # 5. Update model weights
> ```
> **Mini-Build Goal:** Run this loop for 10–20 epochs on your Module 1.1 dataset, plot the Training Loss vs. Validation Loss, and see how it compares to `LightGBM`.

## Phase 2: Core AI Engineering (Extraction & Hybrid RAG)
- [ ] **`[Primary]` Module 2.1: Structured Outputs, Edge Cases & Streaming — Messy Document-to-Database Extractor**
  - *Core:* Full-stack app extracting structured JSON (Pydantic/Zod) from messy PDFs/text with retries, fallbacks, streaming UI, and low-confidence review flags.
  - *Done Criteria:* 0% malformed JSON crashes across 30 messy test inputs, with per-document latency and token cost logged.
- [ ] **`[Primary]` Module 2.1 `[+ UX for AI / LUIs]`: Language User Interfaces & Human-Override UX**
  - *Topics:* Streaming affordances, surfacing model uncertainty/confidence states, inline citation/evidence previews, and frictionless human-override controls.
  - *Mini-Build:* Upgrade your Module 2.1 frontend so low-confidence extracted fields highlight inline with one-click accept/edit controls and clear partial-failure states.
- [ ] **`[Optional]` Module 2.1 `[+ VLM Extension]`: Vision-Language Model Input Path**
  - Add a second input path accepting images/scanned PDFs directly via a VLM and compare table/layout accuracy against standard PDF text extraction.
- [ ] **`[Optional]` Module 2.1 `[Healthcare Extension]`: Clinical Negation Test Suite**
  - Add a test suite of synthetic clinical notes specifically verifying negation handling (e.g., "patient denies chest pain" is not extracted as active).
- [ ] **`[Primary]` Module 2.2: Production Hybrid RAG — Citation-Locked Policy & Docs Assistant**
  - *Core:* Hybrid search (BM25 + vector) + cross-encoder reranking + metadata filtering over dense docs with clickable inline citations and clean refusals.
  - *Done Criteria:* Zero unsupported claims across a 20-question eval set including 5 unanswerable trap questions.
- [ ] **`[Primary]` Module 2.2 `[+ Long-Context vs. RAG]`: Context-Stuffing vs. Retrieval Trade-Offs**
  - *Topics:* Deciding when to stuff full documents into a 1M-token window (paired with prompt caching) vs. using Hybrid RAG, diagnosing lost-in-the-middle recall drops, and latency/cost break-even math.
  - *Mini-Build:* Benchmark your 20-question eval set using full-context stuffing + prompt caching vs. your Hybrid RAG pipeline, comparing recall, p95 latency, and cost per 1,000 queries.
- [ ] **`[Optional]` Module 2.2 `[Healthcare Extension]`: CMS / Payer Coverage Guidelines**
  - Add a second document collection of public CMS/insurance coverage guidelines to test exact-match keyword retrieval on drug names and procedure codes.
- [ ] **`[Optional]` Module 2.2 `[+ Knowledge Graph Extension]`: Ontologies & GraphRAG**
  - *Topics:* Entity-relationship extraction, lightweight knowledge graphs, multi-hop retrieval where flat vector search fails, and shared business ontologies / semantic layers for reliable Text-to-SQL.
  - *Mini-Build:* Build a small entity-relationship graph over a multi-document policy or product dataset and compare multi-hop question accuracy against standard vector RAG.
- [ ] **`[Optional]` Module 2.3 — Real-Time Voice & Audio: Streaming Voice-to-Extractor**
  - *Topics:* Streaming STT (Whisper / Deepgram Nova-3), speaker diarization, VAD, and TTS latency budgets.
  - *Mini-Build:* Pipe a 2-minute recorded or live conversation into your Module 2.1 extractor to output structured JSON (or SOAP notes in Healthcare mode).

---

## Phase 3: Integration Engineering, Agents & MCP
- [ ] **`[Primary]` Module 3.1: Reading Unfamiliar Codebases & Production Debugging**
  - *Topics:* Navigating unfamiliar open-source AI/MCP repos, reproducing customer bugs locally, interactive debugging (`pdb` / IDE breakpoints), reading async stack traces, and writing minimal regression tests.
  - *Mini-Build:* Clone an open-source AI/MCP repo (e.g., an MCP server or LiteLLM/LangGraph sample), reproduce a real or injected bug with a debugger, and write a clean fix + unit test.
- [ ] **`[Primary]` Module 3.1: Raw Agent Loop & Resilient System Integration — Multi-Tool Ops Agent (Zero Frameworks)**
  - *Core:* Plain-code ReAct loop calling 3 tools (SQLite DB, REST API, file/report generator) with step budgets, trace logging, and graceful 500/timeout recovery.
  - *Done Criteria:* Clean execution trace for every run + verified error recovery when a downstream tool fails.
  - *References:*
    - Agentic LLMs (tools, planning, workflows): https://lnkd.in/gVm6js9z
    - Reasoning in LLMs: https://lnkd.in/gAACSUG6
- [ ] **`[Optional]` Module 3.1 `[+ Course Pattern]`: Chat Templates, Special Tokens & Agentic Reflection**
  - *Topics:* Inspecting raw chat templates and special tokens that drive tool calling under the hood, plus self-reflection/critique loops before final output.
  - *Mini-Build:* Add a pre-output reflection step to your raw ReAct loop that critiques tool results for missing constraints and retries once if needed.
- [ ] **`[Optional]` Module 3.1 `[+ Production Pattern]`: Context Engineering & Compaction**
  - *Topics:* Token-budget management, preventing context rot in long sessions, and summarizing/pruning stale tool outputs while preserving core state.
  - *Mini-Build:* Add a context-compaction manager to your raw ReAct loop so multi-turn sessions stay within a strict token ceiling.
- [ ] **`[Optional]` Module 3.1 `[+ Reasoning Model Extension]`: Tiered Routing Inside ReAct**
  - Use a fast model/SLM for routine tool calls, and escalate to a Reasoning Model (test-time compute) only on tool failures, conflicts, or multi-step root-cause planning.
- [ ] **`[Optional]` Module 3.1 `[Healthcare Extension]`: Simplified HL7 FHIR Mock Database**
  - Structure the mock SQLite database using simplified HL7 FHIR resources (`Patient`, `Observation`, `MedicationRequest`).
- [ ] **`[Primary]` Module 3.2: Model Context Protocol (MCP) & Human-in-the-Loop (HITL) — Service-Desk Action Agent over MCP**
  - *Core:* Wrap a mock CRM/ticketing DB behind an MCP server; auto-run reads, pause writes for UI approval cards.
  - *Done Criteria:* Write mutations are architecturally impossible without explicit UI approval, and human edits are stored as feedback.
- [ ] **`[Optional]` Module 3.2 `[+ Course Pattern]`: Agent Memory Architectures (Short-Term vs. Long-Term)**
  - *Topics:* Separating single-session working memory from cross-session persistent memory (user preferences, entity facts, episodic recall) with TTL and user-scoped isolation.
  - *Mini-Build:* Add a persistent long-term memory store (SQLite/Postgres + vector lookup) to your MCP agent so it recalls prior user preferences and resolved tickets across sessions.
- [ ] **`[Optional]` Module 3.2 `[+ Production Pattern]`: Durable Execution & Async Queues**
  - *Topics:* Persisting agent state across server restarts/timeouts, idempotent write-backs, and async job queues (PostgreSQL state tables, Redis/Celery, Inngest, or Temporal).
  - *Mini-Build:* Persist paused HITL approval workflows to DB/queue so an agent resumes cleanly even if the backend restarts hours later.
  - *Demo:* n8n + LLM enrichment demo — Receive a synthetic support ticket through an n8n webhook. Ask an LLM for a summary, category, and priority. Validate the returned JSON and show the proposed changes for human approval. Replay the same ticket ID to verify that the workflow saves only one approved update.
- [ ] **`[Optional]` Module 3.2 `[+ Multi-Agent Coordination]`: Router + Specialist Sub-Agents**
  - Add a graph-based router (e.g., LangGraph) that delegates tasks to specialized sub-agents (e.g., Retrieval Agent vs. Action/Write Agent) with shared state and handoff limits.
- [ ] **`[Optional]` Module 3.2 `[+ Protocol Extension]`: A2A (Agent-to-Agent) Protocol** *(Learn after MCP)*
  - *Topics:* Agent Cards (`/.well-known/agent-card.json`), task lifecycle states, cross-vendor agent delegation, and signed-card trust boundaries (A2A v1.0).
  - *Mini-Build:* Expose one specialist agent as an A2A server with an Agent Card and have a second client agent delegate a task to it over HTTP.
- [ ] **`[Optional]` Module 3.2 `[+ Execution Extension]`: Code Execution Sandboxes & Browser Agents**
  - *Topics:* Running untrusted LLM-generated code inside isolated sandboxes (E2B / Docker / Firecracker microVMs), and automating web UIs without APIs using Playwright + DOM/accessibility trees and computer-use loops.
  - *Mini-Build:* Give your agent a sandboxed Python execution tool (for data analysis/charting) or a Playwright browser tool with strict domain allowlists and step caps.
- [ ] **`[Optional]` Module 3.2 `[Healthcare Extension]`: Clinical / Billing Review Mode**
  - Add a mode where the agent drafts structured codes or chart updates and requires a signed human-approval token before writing back.

---

## Phase 4: Inference Optimization, Privacy & Distillation
- [ ] **`[Primary]` Module 4.1: Local/Quantized Inference & Privacy Routing — Hybrid Privacy & Cost-Routing Gateway**
  - *Core:* Local proxy that detects/redacts PII locally, routes simple tasks to a local 3B–8B quantized model, and sends only scrubbed complex prompts to cloud APIs.
  - *Done Criteria:* Network logs confirm zero raw PII leaves localhost + latency and cost-per-1,000-requests comparison.
- [ ] **`[Optional]` Module 4.1 `[+ Production Pattern]`: Prompt Caching & Semantic Caching**
  - *Topics:* Provider prompt caching (for repeated system prompts/docs) and embedding-based semantic caching (Redis/SQLite) to cut latency and LLM bills by 50–80%.
  - *Mini-Build:* Add prompt caching + a semantic cache layer to your gateway and log cache hit rates and cost savings.
- [ ] **`[Optional]` Module 4.1 `[+ GPU & CUDA Basics Extension]`: GPU Profiling, OOM Debugging & Sizing**
  - *Topics:* CPU vs. GPU parallelism, Host/Device transfers, Tensor Cores, prefill (compute-bound) vs. decode (memory-bandwidth-bound), KV cache growth, `nvidia-smi`, and `torch.cuda` memory profiling.
  - *Mini-Build:* Build a VRAM/GPU-sizing calculator (T4/L4 vs. A10G vs. A100/H100), profile your inference runs, and intentionally trigger and fix a CUDA OOM error.
- [ ] **`[Optional]` Module 4.1 `[+ SLM Architecture Extension]`: Dense vs. MoE SLMs & Speculative Decoding**
  - Expand the local routing layer to benchmark Dense vs. Mixture-of-Experts (MoE) SLMs (e.g., Gemma 4 26B A4B) and Speculative Decoding throughput.
- [ ] **`[Optional]` Module 4.1 `[+ Serving Infra Extension]`: Production Inference Serving (vLLM / SGLang)** *(Primary for ML/Infra roles)*
  - *Topics:* Moving from single-user local runners (Ollama/llama.cpp) to high-throughput multi-user serving with vLLM / SGLang—PagedAttention, Continuous Batching, Prefix Caching, and TTFT vs. ITL throughput metrics.
  - *Mini-Build:* Run a small open-weights model behind vLLM or SGLang (local or cloud GPU) and load-test concurrent requests to compare throughput and tail latency against Ollama.
- [ ] **`[Optional]` Module 4.1 `[Healthcare Extension]`: HIPAA Safe Harbor Preset**
  - Add a HIPAA Safe Harbor rule preset redacting all 18 PHI identifiers (DOB, MRN, etc.) as a learning exercise; this preset alone does not establish HIPAA compliance or authorize hospital deployment.
- [ ] **`[Optional]` Module 4.2: Fine-Tuning & Distillation (LoRA) — Distilled Schema-Extraction Small Model** *(Primary for ML Engineer roles)*
  - *Core:* Generate 300–500 strict JSON extraction pairs with a frontier model, fine-tune a 3B–8B open-weights model with LoRA, and benchmark vs. base and frontier.
  - *Done Criteria:* Fine-tuned small model beats the untuned base model on schema accuracy locally at a fraction of cloud cost.
  - *References:*
    - Tuning & Adaptation (fine-tuning, etc.): https://lnkd.in/g6kgtPKR
- [ ] **`[Optional]` Module 4.2: MLOps Experiment Tracking & Model Registry (MLflow)** *(Primary for ML Engineer roles)*
  - *Topics:* Reproducible training runs, logging hyperparameters/metrics/dataset versions, and model registry stage transitions (`Staging` -> `Production`) via MLflow (or Weights & Biases); introduce Kubeflow Pipelines for repeatable training and evaluation orchestration.
  - *Mini-Build:* Wire your LoRA fine-tuning and Phase 1.1 classical ML runs into a local MLflow server so every adapter weight and eval metric is versioned and comparable; orchestrate the train -> evaluate -> register workflow with Kubeflow or document the equivalent pipeline.
- [ ] **`[Optional]` Module 4.2 `[+ Reasoning Distillation Extension]`: Chain-of-Thought Trace Subset**
  - Include a small subset of chain-of-thought / reasoning traces from your frontier teacher model to test how reasoning distillation improves edge cases.
- [ ] **`[Optional]` Module 4.2 `[Healthcare Extension]`: Clinical-Note-to-JSON Dataset Mix**
  - Include 100 synthetic clinical-note-to-JSON pairs in your training dataset to test domain adaptation on specialized medical terminology.

---

## Phase 5: Forward Deployed Engineering (Evals, Security & Delivery)
- [ ] **`[Primary]` Module 5.1: Eval-Driven Development & Observability — Automated CI Eval & Trace Harness**
  - *Core:* Wire your Phase 2 (RAG) or Phase 3 (MCP Agent) project into a 30+ case eval suite (Promptfoo) with Langfuse/OpenTelemetry trace logging.
  - *Done Criteria:* Single CLI/CI command grading accuracy, latency, and safety—failing the build on regressions.
  - *References:*
    - Evaluation: what "good" really means: https://lnkd.in/gJhbFQ4s
- [ ] **`[Primary]` Module 5.1 `[+ Production Pattern]`: Automated Feedback-to-Eval Flywheel**
  - *Topics:* Turning production user corrections, thumbs-down ratings, and HITL edits into permanent regression tests so eval suites never go stale.
  - *Mini-Build:* Wire your Module 3.2 HITL edits so rejected/edited outputs automatically export as new test cases into your Promptfoo eval suite.
- [ ] **`[Primary]` Module 5.1 `[+ Agent Evals]`: Agent Trajectory Evals**
  - *Topics:* Grading the full agent execution path rather than just the final string—tool-selection accuracy, argument validity, step efficiency, infinite-loop detection, and cost-per-resolution.
  - *Mini-Build:* Extend your Promptfoo / trace eval harness to assert expected tool-call sequences, maximum step counts, and recovery behavior across 15+ multi-step agent scenarios.
- [ ] **`[Optional]` Module 5.1 `[+ Multi-Model Extension]`: Model-Tier Trace Tagging**
  - Tag Langfuse/OpenTelemetry traces by model tier (Classical ML vs. SLM vs. VLM vs. Reasoning LLM) so eval reports break down cost and failure rates per tier.
- [ ] **`[Optional]` Module 5.1 `[+ Course Pattern]`: Programmatic Prompt Optimization (DSPy) & Public Benchmark Evals**
  - *Topics:* Defining typed DSPy Signatures/Modules, compiling prompts against a metric using `BootstrapFewShot` / `MIPROv2` / `GEPA`, and evaluating agents on a public benchmark subset (e.g., GAIA).
  - *Mini-Build:* Optimize one extraction or RAG module with DSPy against your held-out eval split and benchmark your agent on 10–20 GAIA Level-1 questions.
- [ ] **`[Optional]` Module 5.1: Live Drift Detection (Evidently) & A/B Canary Monitoring**
  - *Topics:* Input data drift, model/prediction drift, and concept drift (Evidently), production latency/error-rate alerts, traffic splitting (shadow & canary rollouts comparing Prompt/Model v1 vs. v2), and automated retraining triggers with holdout validation, model registration, promotion, and rollback.
  - *Mini-Build:* Add a scheduled drift report job and a 90/10 traffic-split router to your eval harness to safely compare two model/prompt versions before promotion; trigger a reproducible retraining run when drift thresholds are crossed, evaluate the candidate, promote it only when it beats the current model, and retain the previous version for rollback.
- [ ] **`[Optional]` Module 5.1 `[Healthcare Extension]`: Clinical Safety Judge Rubric**
  - Add a clinical safety rubric to your LLM-as-a-Judge grader penalizing omitted allergies, hallucinated dosages, or out-of-scope medical advice.
- [ ] **`[Primary]` Module 5.2: AI Security, RBAC & The FDE Handover Pack — Hardened Multi-Tenant Deployment + FDE Handover Brief**
  - *Core:* Add RBAC / multi-tenant isolation and input/output guardrails to your best project + write a 2-page Client Handover & Failure Analysis Brief.
  - *Done Criteria:* Red-team tests confirm prompt injections & cross-tenant queries are blocked/logged; non-technical stakeholder can read the ROI brief in 3 minutes.
- [ ] **`[Primary]` Module 5.2 `[+ Hosting & Deployment]`: Containerized Live Deployment**
  - Dockerize the app + MCP server, deploy to a live cloud environment (e.g., Fly.io, Railway, Cloud Run, or VPS) with CI/CD, secrets management, health checks, and HTTPS.
- [ ] **`[Primary]` Module 5.2: Customer Discovery, Scoping Under Ambiguity & UAT Plan**
  - *Topics:* Running discovery with non-technical SMEs, turning vague asks into a strict 2-week MVP scope & Definition of Done, speed vs. quality vs. scope trade-offs, and User Acceptance Testing (UAT).
  - *Mini-Build:* Add a 1-page Scoping & UAT Plan to your FDE Handover Brief with concrete acceptance criteria and a feedback loop back to the core product team.
- [ ] **`[Primary]` Module 5.2 `[+ FDE Delivery]`: 90-Day Adoption Plan & Mock Client Discovery Drills**
  - *Topics:* Post-launch change management, 30/60/90-day adoption milestones, demo craft, and running structured client discovery/decomposition calls.
  - *Mini-Build:* Append a 90-Day Adoption Plan to your Handover Brief and complete 2 timed mock client discovery/scoping drills (e.g., turning a vague executive ask into an architecture + SOW).
- [ ] **`[Optional]` Module 5.2 `[+ Guardrail Micro-Model Extension]`: Local Sub-50ms Guardrail Classifier**
  - Implement input/output prompt-injection and toxicity checks using a dedicated lightweight local guardrail classifier instead of a slow cloud LLM.
- [ ] **`[Primary]` Module 5.2 `[+ Agent Security]`: Non-Human Identity (NHI) & Scoped Agent Auth**
  - *Topics:* Replacing static over-privileged API keys with scoped Non-Human Identities (NHI), OAuth delegation / on-behalf-of (OBO) tokens, short-lived least-privilege credentials per tool call, and immutable audit trails for autonomous actions.
  - *Mini-Build:* Refactor your MCP server and action agent so write tools require short-lived, user-scoped tokens with per-tool permission checks and an append-only audit log of every mutation.
- [ ] **`[Optional]` Module 5.2: Enterprise Cloud AI Gateways, Kubernetes & VPC Basics**
  - *Topics:* One major cloud (AWS, GCP, or Azure), managed AI gateways (AWS Bedrock / Vertex AI / Azure AI Foundry) with IAM/managed identity, VPC private-endpoint networking, and Kubernetes basics (Pods, Deployments, Services, HPA autoscaling).
  - *Mini-Build:* Deploy your containerized service to one major cloud behind an IAM-authenticated gateway and diagram the private VPC architecture.
- [ ] **`[Optional]` Module 5.2 `[+ Enterprise IaC]`: Infrastructure-as-Code (Terraform) & Secrets Management (Vault)** *(Primary for Enterprise FDEs)*
  - *Topics:* Provisioning reproducible cloud/VPC infrastructure via Terraform, managing API keys and credentials via HashiCorp Vault or cloud secret managers, and air-gapped deployment patterns.
  - *Mini-Build:* Write a minimal Terraform config that spins up your containerized app + managed secret store reproducibly in one command.
- [ ] **`[Optional]` Module 5.2 `[Healthcare Extension]`: Regulated Environment Appendix**
  - Append a 1-page Regulated Environment Appendix mapping data residency, PHI boundaries, and role permissions (Doctor vs. Billing Coder vs. Admin).

---

## Phase 6: End-to-End Capstone
- [ ] **`[Primary]` Module 6.1: End-to-End Deployed Flagship Capstone**
  - *Core:* Unify your MCP server, durable multi-agent HITL orchestration, hybrid local-SLM/cloud caching router, automated CI eval flywheel, RBAC guardrails, and live Docker/Cloud hosting into one cohesive public repo.
  - *Done Criteria:* Live URL + GitHub repo with a config toggle for General SaaS mode vs. Healthcare mode, full trace dashboard, and a 3-minute demo video + FDE ROI brief.
  - *References:*
    - Recap + What's trending now: https://lnkd.in/g5JMNTsf
- [ ] **`[Primary]` Module 6.1: Reusable Pattern Extraction (Template / SDK)**
  - *Topics:* Turning one-off client glue code into reusable product infrastructure (the core FDE-vs-consultant differentiator).
  - *Mini-Build:* Package one core layer of your Capstone (e.g., your MCP server, Privacy Gateway, or CI Eval harness) as a clean, configurable template/package with a 5-minute quickstart README.

### Portfolio Project Ladder

Projects are the proof. Build them in order: Level 1 proves you can build and measure a model; Level 2 proves you can connect models to documents and tools; Level 3 proves you can run a system other people can depend on.

#### Level 1 — Model and application fundamentals

- AI-powered chatbot — prompting, API use, and conversation memory.
- Image classification system — PyTorch, CNNs, training, evaluation, and transfer learning.
- Speech-to-text application — audio handling, an open model, Python, and a simple UI.
- Recommendation engine — embeddings, similarity, ranking, and vector representations.

#### Level 2 — Connected AI systems

- Document Q&A system — chunking, retrieval, and grounded answers.
- RAG search engine — hybrid search, reranking, and evaluation.
- AI research assistant — agents, web tools, citations, and structured output.
- AI coding assistant — context building, tool use, code parsing, and sandbox safety.

#### Level 3 — Production systems

- Multi-agent research system — orchestration, handoffs, and trajectory evaluation.
- AI customer-support agent — tools, guardrails, queues, and human handoff.
- Production AI workflow automation — retries, queues, monitoring, and alerts.
- AI SaaS platform — authentication, billing, cost controls, cloud deployment, and MLOps.

### Finished Project Checklist

Use this checklist for every portfolio project. A finished project has evidence another person can inspect.

- [ ] Public repository with clean commits.
- [ ] README with a problem statement, architecture diagram, and setup steps.
- [ ] Live demo anyone can open, or a short screen recording.
- [ ] Evaluation numbers on held-out test data that was not used for training.
- [ ] Cost per request and latency per answer.
- [ ] A short list of known failures and what you would fix next.
- [ ] A short public write-up describing what you built and learned.

### Role Pathways

The same foundation supports different directions. Choose a pathway by the work you want to practice, not by a separate curriculum.

- ML Engineer — Phases 1, 4, and 5.
- Deep Learning Engineer — Phases 1 and 4.
- LLM Engineer — Phases 1, 2, and 4.
- AI Infrastructure Engineer — Phases 4 and 5.
- Generative AI Engineer — Phases 1, 2, and 3.
- RAG Engineer — Phase 2, with evaluation in Phase 5.
- AI Agent Engineer — Phases 3 and 5.
- MLOps Engineer — Phases 4 and 5.
- Applied AI Engineer — Phases 1–3 plus the Phase 6 capstone.
- AI Research Engineer — Phases 1 and 4, with deeper evaluation and experimentation in Phase 5.

- **Optional:** foundational cloud certification (see `cloud-cert.md`).

<!-- END ORIGINAL ROADMAP -->
