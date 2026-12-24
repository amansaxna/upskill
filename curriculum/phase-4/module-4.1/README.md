# Module 4.1

Phase 4: Inference Optimization, Privacy & Distillation

Status: [ ] not started

## [Primary] Local/Quantized Inference & Privacy Routing — Hybrid Privacy & Cost-Routing Gateway
- *Core:* Local proxy that detects/redacts PII locally, routes simple tasks to a local 3B–8B quantized model, and sends only scrubbed complex prompts to cloud APIs.
- *Done Criteria:* Network logs confirm zero raw PII leaves localhost + latency and cost-per-1,000-requests comparison.

## [Optional] `[+ Production Pattern]`: Prompt Caching & Semantic Caching
- *Topics:* Provider prompt caching (for repeated system prompts/docs) and embedding-based semantic caching (Redis/SQLite) to cut latency and LLM bills by 50–80%.
- *Mini-Build:* Add prompt caching + a semantic cache layer to your gateway and log cache hit rates and cost savings.

## [Optional] `[+ GPU & CUDA Basics Extension]`: GPU Profiling, OOM Debugging & Sizing
- *Topics:* CPU vs. GPU parallelism, Host/Device transfers, Tensor Cores, prefill (compute-bound) vs. decode (memory-bandwidth-bound), KV cache growth, `nvidia-smi`, and `torch.cuda` memory profiling.
- *Mini-Build:* Build a VRAM/GPU-sizing calculator (T4/L4 vs. A10G vs. A100/H100), profile your inference runs, and intentionally trigger and fix a CUDA OOM error.

## [Optional] `[+ SLM Architecture Extension]`: Dense vs. MoE SLMs & Speculative Decoding
- Expand the local routing layer to benchmark Dense vs. Mixture-of-Experts (MoE) SLMs (e.g., Gemma 4 26B A4B) and Speculative Decoding throughput.

## [Optional] `[+ Serving Infra Extension]`: Production Inference Serving (vLLM / SGLang) *(Primary for ML/Infra roles)*
- *Topics:* Moving from single-user local runners (Ollama/llama.cpp) to high-throughput multi-user serving with vLLM / SGLang—PagedAttention, Continuous Batching, Prefix Caching, and TTFT vs. ITL throughput metrics.
- *Mini-Build:* Run a small open-weights model behind vLLM or SGLang (local or cloud GPU) and load-test concurrent requests to compare throughput and tail latency against Ollama.

## [Optional] `[Healthcare Extension]`: HIPAA Safe Harbor Preset
- Add a HIPAA Safe Harbor rule preset redacting all 18 PHI identifiers (DOB, MRN, etc.) as a learning exercise; this preset alone does not establish HIPAA compliance or authorize hospital deployment.

## Log
- (date, minutes, what moved)
