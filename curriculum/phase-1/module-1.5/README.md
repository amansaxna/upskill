# Module 1.5

Phase 1: Data Fluency & Applied ML Foundations

Status: [ ] not started

## [Primary] Transformers & LLM Internals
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

## Log
- (date, minutes, what moved)
