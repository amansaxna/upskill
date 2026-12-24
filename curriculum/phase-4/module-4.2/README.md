# Module 4.2

Phase 4: Inference Optimization, Privacy & Distillation

Status: [ ] not started

## [Optional] Fine-Tuning & Distillation (LoRA) — Distilled Schema-Extraction Small Model *(Primary for ML Engineer roles)*
- *Core:* Generate 300–500 strict JSON extraction pairs with a frontier model, fine-tune a 3B–8B open-weights model with LoRA, and benchmark vs. base and frontier.
- *Done Criteria:* Fine-tuned small model beats the untuned base model on schema accuracy locally at a fraction of cloud cost.
- *References:*
- Tuning & Adaptation (fine-tuning, etc.): https://lnkd.in/g6kgtPKR

## [Optional] MLOps Experiment Tracking & Model Registry (MLflow) *(Primary for ML Engineer roles)*
- *Topics:* Reproducible training runs, logging hyperparameters/metrics/dataset versions, and model registry stage transitions (`Staging` -> `Production`) via MLflow (or Weights & Biases); introduce Kubeflow Pipelines for repeatable training and evaluation orchestration.
- *Mini-Build:* Wire your LoRA fine-tuning and Phase 1.1 classical ML runs into a local MLflow server so every adapter weight and eval metric is versioned and comparable; orchestrate the train -> evaluate -> register workflow with Kubeflow or document the equivalent pipeline.

## [Optional] `[+ Reasoning Distillation Extension]`: Chain-of-Thought Trace Subset
- Include a small subset of chain-of-thought / reasoning traces from your frontier teacher model to test how reasoning distillation improves edge cases.

## [Optional] `[Healthcare Extension]`: Clinical-Note-to-JSON Dataset Mix
- Include 100 synthetic clinical-note-to-JSON pairs in your training dataset to test domain adaptation on specialized medical terminology.

## Log
- (date, minutes, what moved)
