# Module 5.2

Phase 5: Forward Deployed Engineering (Evals, Security & Delivery)

Status: [ ] not started

## [Primary] AI Security, RBAC & The FDE Handover Pack — Hardened Multi-Tenant Deployment + FDE Handover Brief
- *Core:* Add RBAC / multi-tenant isolation and input/output guardrails to your best project + write a 2-page Client Handover & Failure Analysis Brief.
- *Done Criteria:* Red-team tests confirm prompt injections & cross-tenant queries are blocked/logged; non-technical stakeholder can read the ROI brief in 3 minutes.

## [Primary] `[+ Hosting & Deployment]`: Containerized Live Deployment
- Dockerize the app + MCP server, deploy to a live cloud environment (e.g., Fly.io, Railway, Cloud Run, or VPS) with CI/CD, secrets management, health checks, and HTTPS.

## [Primary] Customer Discovery, Scoping Under Ambiguity & UAT Plan
- *Topics:* Running discovery with non-technical SMEs, turning vague asks into a strict 2-week MVP scope & Definition of Done, speed vs. quality vs. scope trade-offs, and User Acceptance Testing (UAT).
- *Mini-Build:* Add a 1-page Scoping & UAT Plan to your FDE Handover Brief with concrete acceptance criteria and a feedback loop back to the core product team.

## [Primary] `[+ FDE Delivery]`: 90-Day Adoption Plan & Mock Client Discovery Drills
- *Topics:* Post-launch change management, 30/60/90-day adoption milestones, demo craft, and running structured client discovery/decomposition calls.
- *Mini-Build:* Append a 90-Day Adoption Plan to your Handover Brief and complete 2 timed mock client discovery/scoping drills (e.g., turning a vague executive ask into an architecture + SOW).

## [Optional] `[+ Guardrail Micro-Model Extension]`: Local Sub-50ms Guardrail Classifier
- Implement input/output prompt-injection and toxicity checks using a dedicated lightweight local guardrail classifier instead of a slow cloud LLM.

## [Primary] `[+ Agent Security]`: Non-Human Identity (NHI) & Scoped Agent Auth
- *Topics:* Replacing static over-privileged API keys with scoped Non-Human Identities (NHI), OAuth delegation / on-behalf-of (OBO) tokens, short-lived least-privilege credentials per tool call, and immutable audit trails for autonomous actions.
- *Mini-Build:* Refactor your MCP server and action agent so write tools require short-lived, user-scoped tokens with per-tool permission checks and an append-only audit log of every mutation.

## [Optional] Enterprise Cloud AI Gateways, Kubernetes & VPC Basics
- *Topics:* One major cloud (AWS, GCP, or Azure), managed AI gateways (AWS Bedrock / Vertex AI / Azure AI Foundry) with IAM/managed identity, VPC private-endpoint networking, and Kubernetes basics (Pods, Deployments, Services, HPA autoscaling).
- *Mini-Build:* Deploy your containerized service to one major cloud behind an IAM-authenticated gateway and diagram the private VPC architecture.

## [Optional] `[+ Enterprise IaC]`: Infrastructure-as-Code (Terraform) & Secrets Management (Vault) *(Primary for Enterprise FDEs)*
- *Topics:* Provisioning reproducible cloud/VPC infrastructure via Terraform, managing API keys and credentials via HashiCorp Vault or cloud secret managers, and air-gapped deployment patterns.
- *Mini-Build:* Write a minimal Terraform config that spins up your containerized app + managed secret store reproducibly in one command.

## [Optional] `[Healthcare Extension]`: Regulated Environment Appendix
- Append a 1-page Regulated Environment Appendix mapping data residency, PHI boundaries, and role permissions (Doctor vs. Billing Coder vs. Admin).

## Log
- (date, minutes, what moved)
