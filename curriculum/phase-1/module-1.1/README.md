# Module 1.1

Phase 1: Data Fluency & Applied ML Foundations

Status: [ ] not started

## [Primary] Classical ML vs. LLMs & Asymmetric Error Costs — High-Stakes Event Classifier
- *Core:* Build a Python API (`scikit-learn` / `LightGBM`) for event classification and benchmark accuracy, latency, and cost per 10k rows vs. an LLM.
- *Done Criteria:* Benchmark table + confusion matrix explaining your Precision/Recall threshold choice.

## [Optional] `[+ SLM Extension]`: Local SLM Benchmark Column
- Add a 3rd benchmark column using a local SLM (e.g., Gemma 4, Qwen 3, or Phi-4 Mini) via Ollama/llama.cpp to map the accuracy/latency/cost curve.

## [Optional] `[Healthcare Extension]`: Synthetic Triage / Readmission Tuning
- Swap in a public synthetic triage or readmission dataset (e.g., Synthea) and tune the decision threshold to minimize False Negatives.

## Log
- (date, minutes, what moved)
