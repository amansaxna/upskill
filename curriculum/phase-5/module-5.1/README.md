# Module 5.1

Phase 5: Forward Deployed Engineering (Evals, Security & Delivery)

Status: [ ] not started

## [Primary] Eval-Driven Development & Observability — Automated CI Eval & Trace Harness
- *Core:* Wire your Phase 2 (RAG) or Phase 3 (MCP Agent) project into a 30+ case eval suite (Promptfoo) with Langfuse/OpenTelemetry trace logging.
- *Done Criteria:* Single CLI/CI command grading accuracy, latency, and safety—failing the build on regressions.
- *References:*
- Evaluation: what "good" really means: https://lnkd.in/gJhbFQ4s

## [Primary] `[+ Production Pattern]`: Automated Feedback-to-Eval Flywheel
- *Topics:* Turning production user corrections, thumbs-down ratings, and HITL edits into permanent regression tests so eval suites never go stale.
- *Mini-Build:* Wire your Module 3.2 HITL edits so rejected/edited outputs automatically export as new test cases into your Promptfoo eval suite.

## [Primary] `[+ Agent Evals]`: Agent Trajectory Evals
- *Topics:* Grading the full agent execution path rather than just the final string—tool-selection accuracy, argument validity, step efficiency, infinite-loop detection, and cost-per-resolution.
- *Mini-Build:* Extend your Promptfoo / trace eval harness to assert expected tool-call sequences, maximum step counts, and recovery behavior across 15+ multi-step agent scenarios.

## [Optional] `[+ Multi-Model Extension]`: Model-Tier Trace Tagging
- Tag Langfuse/OpenTelemetry traces by model tier (Classical ML vs. SLM vs. VLM vs. Reasoning LLM) so eval reports break down cost and failure rates per tier.

## [Optional] `[+ Course Pattern]`: Programmatic Prompt Optimization (DSPy) & Public Benchmark Evals
- *Topics:* Defining typed DSPy Signatures/Modules, compiling prompts against a metric using `BootstrapFewShot` / `MIPROv2` / `GEPA`, and evaluating agents on a public benchmark subset (e.g., GAIA).
- *Mini-Build:* Optimize one extraction or RAG module with DSPy against your held-out eval split and benchmark your agent on 10–20 GAIA Level-1 questions.

## [Optional] Live Drift Detection (Evidently) & A/B Canary Monitoring
- *Topics:* Input data drift, model/prediction drift, and concept drift (Evidently), production latency/error-rate alerts, traffic splitting (shadow & canary rollouts comparing Prompt/Model v1 vs. v2), and automated retraining triggers with holdout validation, model registration, promotion, and rollback.
- *Mini-Build:* Add a scheduled drift report job and a 90/10 traffic-split router to your eval harness to safely compare two model/prompt versions before promotion; trigger a reproducible retraining run when drift thresholds are crossed, evaluate the candidate, promote it only when it beats the current model, and retain the previous version for rollback.

## [Optional] `[Healthcare Extension]`: Clinical Safety Judge Rubric
- Add a clinical safety rubric to your LLM-as-a-Judge grader penalizing omitted allergies, hallucinated dosages, or out-of-scope medical advice.

## Log
- (date, minutes, what moved)
