# FDE Learning Roadmap (foundations → practice → delivery)

# AI / ML / FDE Master Curriculum Checklist (Complete 2026 Edition)

> **Structure:** FDE core path with role-based tracks and advanced extensions. Complete the foundations first, then move through the phases at your own pace; no phase pass gate blocks progress.
> **Tags:** `[Primary]` = Core FDE path | `[Optional]` = Role-specific or advanced extension (Healthcare, ML Engineer, Enterprise FDE, Voice, or model engineering)

---

## Phase 0: Arithmetic & CS Foundations
- [ ] **`[Primary]` Module 0.1: Arithmetic & CS Fundamentals**
  - *Core:* Mental math, fractions, percentages, powers/logs, binary/hex, basic stats (mean, median, variance, probability), and Big-O intuition.
  - *Done Criteria:* Timed self-check with 90%+ accuracy on back-of-the-envelope calculations (e.g., VRAM math, token cost, latency budgets, and complexity estimates).

---

## Phase 1: Data Fluency & Applied ML Foundations
- [ ] **`[Primary]` Module 1.0: Advanced SQL & Production Data Pipelines**
  - *Topics:* PostgreSQL schema design, indexing & `EXPLAIN ANALYZE`, CTEs, window functions (`ROW_NUMBER`, `RANK`, `LAG/LEAD`), deduplication, and strict input data validation (Pydantic / Pandera) before data hits a model.
  - *Mini-Build:* Build a raw-to-clean PostgreSQL ingestion pipeline for messy event/transaction logs with automated schema validation and 5 analytical SQL queries.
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

---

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
- [ ] **`[Optional]` Module 2.2 `[Healthcare Extension]`: CMS / Payer Coverage Guidelines**
  - Add a second document collection of public CMS/insurance coverage guidelines to test exact-match keyword retrieval on drug names and procedure codes.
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
- [ ] **`[Optional]` Module 3.2 `[+ Multi-Agent Coordination]`: Router + Specialist Sub-Agents**
  - Add a graph-based router (e.g., LangGraph) that delegates tasks to specialized sub-agents (e.g., Retrieval Agent vs. Action/Write Agent) with shared state and handoff limits.
- [ ] **`[Optional]` Module 3.2 `[+ Protocol Extension]`: A2A (Agent-to-Agent) Protocol** *(Learn after MCP)*
  - *Topics:* Agent Cards (`/.well-known/agent-card.json`), task lifecycle states, cross-vendor agent delegation, and signed-card trust boundaries (A2A v1.0).
  - *Mini-Build:* Expose one specialist agent as an A2A server with an Agent Card and have a second client agent delegate a task to it over HTTP.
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
- [ ] **`[Optional]` Module 4.1 `[Healthcare Extension]`: HIPAA Safe Harbor Preset**
  - Add a HIPAA Safe Harbor rule preset redacting all 18 PHI identifiers (DOB, MRN, etc.) as a learning exercise; this preset alone does not establish HIPAA compliance or authorize hospital deployment.
- [ ] **`[Optional]` Module 4.2: Fine-Tuning & Distillation (LoRA) — Distilled Schema-Extraction Small Model** *(Primary for ML Engineer roles)*
  - *Core:* Generate 300–500 strict JSON extraction pairs with a frontier model, fine-tune a 3B–8B open-weights model with LoRA, and benchmark vs. base and frontier.
  - *Done Criteria:* Fine-tuned small model beats the untuned base model on schema accuracy locally at a fraction of cloud cost.
- [ ] **`[Optional]` Module 4.2: MLOps Experiment Tracking & Model Registry (MLflow)** *(Primary for ML Engineer roles)*
  - *Topics:* Reproducible training runs, logging hyperparameters/metrics/dataset versions, and model registry stage transitions (`Staging` -> `Production`) via MLflow (or Weights & Biases).
  - *Mini-Build:* Wire your LoRA fine-tuning and Phase 1.1 classical ML runs into a local MLflow server so every adapter weight and eval metric is versioned and comparable.
- [ ] **`[Optional]` Module 4.2 `[+ Reasoning Distillation Extension]`: Chain-of-Thought Trace Subset**
  - Include a small subset of chain-of-thought / reasoning traces from your frontier teacher model to test how reasoning distillation improves edge cases.
- [ ] **`[Optional]` Module 4.2 `[Healthcare Extension]`: Clinical-Note-to-JSON Dataset Mix**
  - Include 100 synthetic clinical-note-to-JSON pairs in your training dataset to test domain adaptation on specialized medical terminology.

---

## Phase 5: Forward Deployed Engineering (Evals, Security & Delivery)
- [ ] **`[Primary]` Module 5.1: Eval-Driven Development & Observability — Automated CI Eval & Trace Harness**
  - *Core:* Wire your Phase 2 (RAG) or Phase 3 (MCP Agent) project into a 30+ case eval suite (Promptfoo) with Langfuse/OpenTelemetry trace logging.
  - *Done Criteria:* Single CLI/CI command grading accuracy, latency, and safety—failing the build on regressions.
- [ ] **`[Primary]` Module 5.1 `[+ Production Pattern]`: Automated Feedback-to-Eval Flywheel**
  - *Topics:* Turning production user corrections, thumbs-down ratings, and HITL edits into permanent regression tests so eval suites never go stale.
  - *Mini-Build:* Wire your Module 3.2 HITL edits so rejected/edited outputs automatically export as new test cases into your Promptfoo eval suite.
- [ ] **`[Optional]` Module 5.1 `[+ Multi-Model Extension]`: Model-Tier Trace Tagging**
  - Tag Langfuse/OpenTelemetry traces by model tier (Classical ML vs. SLM vs. VLM vs. Reasoning LLM) so eval reports break down cost and failure rates per tier.
- [ ] **`[Optional]` Module 5.1 `[+ Course Pattern]`: Programmatic Prompt Optimization (DSPy) & Public Benchmark Evals**
  - *Topics:* Defining typed DSPy Signatures/Modules, compiling prompts against a metric using `BootstrapFewShot` / `MIPROv2` / `GEPA`, and evaluating agents on a public benchmark subset (e.g., GAIA).
  - *Mini-Build:* Optimize one extraction or RAG module with DSPy against your held-out eval split and benchmark your agent on 10–20 GAIA Level-1 questions.
- [ ] **`[Optional]` Module 5.1: Live Drift Detection (Evidently) & A/B Canary Monitoring**
  - *Topics:* Input data drift vs. concept drift (Evidently), production latency/error-rate alerts, and traffic splitting (shadow & canary rollouts comparing Prompt/Model v1 vs. v2).
  - *Mini-Build:* Add a scheduled drift report job and a 90/10 traffic-split router to your eval harness to safely compare two model/prompt versions before promotion.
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
- [ ] **`[Primary]` Module 6.1: Reusable Pattern Extraction (Template / SDK)**
  - *Topics:* Turning one-off client glue code into reusable product infrastructure (the core FDE-vs-consultant differentiator).
  - *Mini-Build:* Package one core layer of your Capstone (e.g., your MCP server, Privacy Gateway, or CI Eval harness) as a clean, configurable template/package with a 5-minute quickstart README.
  
- **Optional:** foundational cloud certification (see `cloud-cert.md`).
