const stages = [
  { dates: 'Days 1–2', title: 'Foundations and agent harness', work: 'Trace a repository, write prompts and tool schemas, build a raw loop and state graph with approval and stop conditions. Compare context compaction and routing.', evidence: 'Support ticket graph with trace and failure case.' },
  { dates: 'Days 3–5', title: 'Data and classical ML', work: 'Build SQL and Spark style ingestion, validate data, train a classifier and compare error costs. Explore local SLM and synthetic healthcare extensions.', evidence: 'Versioned dataset, classifier metrics and data checks.' },
  { dates: 'Days 6–8', title: 'Embeddings and pretraining', work: 'Implement vector search and semantic deduplication. Train a tiny neural network and a small causal transformer on synthetic text. Compare pretraining, fine tuning and inference.', evidence: 'Tokenizer, training loss, held-out evaluation and embedding search.' },
  { dates: 'Days 9–11', title: 'Structured extraction', work: 'Build a document-to-JSON pipeline with validation, streaming and human override. Explore image inputs and negation cases.', evidence: 'Extractor with an error set and review interface.' },
  { dates: 'Days 12–14', title: 'Custom RAG', work: 'Build ingestion, chunking, embeddings, BM25, hybrid retrieval, reranking and citations. Compare long context and graph retrieval on a fixed question set.', evidence: 'Retrieval recall, grounded answers, latency and cost comparison.' },
  { dates: 'Day 15', title: 'Real-time inputs', work: 'Stream synthetic audio into an extractor. Measure latency and handle interruptions.', evidence: 'Streaming demo with failure notes.' },
  { dates: 'Days 16–18', title: 'MCP and agent integration', work: 'Inspect Life Mirror, then build scoped MCP tools. Add memory, durable execution, routing, specialist agents, A2A and sandboxed browser work as small labs.', evidence: 'Tool contracts, recovery demo and permission checks.' },
  { dates: 'Days 19–21', title: 'Inference and model adaptation', work: 'Compare local quantization, privacy routing, caching, GPU sizing and serving. Run a small LoRA or distillation experiment and track it in MLflow. Review speculative decoding and reasoning traces.', evidence: 'Latency, cost, quality and privacy comparison with an experiment record.' },
  { dates: 'Days 22–24', title: 'Evaluation and observability', work: 'Build task and trajectory evals, feedback capture, prompt optimization, drift monitoring and model tier traces. Use synthetic cases for domain extensions.', evidence: 'CI evaluation report with regressions and trace links.' },
  { dates: 'Days 25–30', title: 'Secure deployment and capstone', work: 'On days 25–27, scope a customer problem, implement access controls and scoped agent identity, deploy containers and study cloud networking and infrastructure. Review guardrail and regulated domain extensions. On days 28–30, integrate the strongest project pieces into a deployed customer workflow. Extract a reusable template and demonstrate recovery.', evidence: 'Deployment, acceptance plan, security review, handover, live demo, evaluation results, runbook and next learning plan.' }
];

const storageKey = 'upskill-bootcamp-evidence-v1';
const nav = document.getElementById('stage-nav');
const detail = document.getElementById('stage-detail');
const count = document.getElementById('stage-count');
const progress = document.getElementById('stage-progress');
let selected = 0;
let completed = new Set();

function readCompleted() {
  const saved = JSON.parse(localStorage.getItem(storageKey) || '[]');
  return Array.isArray(saved) ? new Set(saved.filter(i => Number.isInteger(i) && i >= 0 && i < stages.length)) : new Set();
}
try { completed = readCompleted(); } catch { /* Storage may be unavailable or contain invalid data. */ }

function element(tag, text, className) {
  const node = document.createElement(tag);
  if (text) node.textContent = text;
  if (className) node.className = className;
  return node;
}

function updateProgress() {
  const percent = Math.round(completed.size / stages.length * 100);
  window.dispatchEvent(new CustomEvent('bootcamp-progress', { detail: { fraction: completed.size / stages.length } }));
  if (count) count.textContent = `${completed.size} / ${stages.length} stages`;
  if (progress) {
    if (progress.tagName === 'PROGRESS') {
      progress.max = stages.length;
      progress.value = completed.size;
    } else {
      const fill = document.getElementById('progress-fill');
      if (fill) fill.style.width = `${percent}%`;
      progress.setAttribute('role', 'progressbar');
      progress.setAttribute('aria-valuemin', '0');
      progress.setAttribute('aria-valuemax', String(stages.length));
      progress.setAttribute('aria-valuenow', String(completed.size));
    }
  }
}

const buttons = [];
function render() {
  buttons.forEach((button, i) => {
    button.setAttribute('aria-current', i === selected ? 'step' : 'false');
    button.classList.toggle('active', i === selected);
    button.classList.toggle('completed', completed.has(i));
    button.textContent = `${String(i + 1).padStart(2, '0')} · ${stages[i].title}${completed.has(i) ? ' ✓' : ''}`;
  });
  if (detail) {
    const stage = stages[selected];
    const heading = element('h2', stage.title);
    const evidenceButton = element('button', 'Evidence complete', 'stage-evidence-button');
    evidenceButton.type = 'button';
    evidenceButton.setAttribute('aria-pressed', String(completed.has(selected)));
    evidenceButton.addEventListener('click', () => {
      try { completed = readCompleted(); } catch { /* Keep the current session usable. */ }
      if (completed.has(selected)) completed.delete(selected);
      else completed.add(selected);
      try { localStorage.setItem(storageKey, JSON.stringify([...completed])); }
      catch {
        const message = document.getElementById('evidence-storage-status');
        if (message) message.textContent = 'Browser storage is unavailable. Evidence changes may be lost on reload.';
      }
      render();
      detail.querySelector('.stage-evidence-button')?.focus();
    });
    detail.replaceChildren(
      element('p', `Stage ${selected + 1} of ${stages.length} · ${stage.dates}`, 'stage-dates'),
      heading, element('h3', 'Work'), element('p', stage.work),
      element('h3', 'Evidence'), element('p', stage.evidence), evidenceButton
    );
  }
  updateProgress();
}

window.addEventListener('storage', event => {
  if (event.key !== storageKey && event.key !== null) return;
  try { completed = readCompleted(); render(); } catch { /* Retain the current view. */ }
});

if (nav && detail) {
  nav.replaceChildren();
  nav.setAttribute('aria-label', 'Bootcamp stages');
  detail.setAttribute('aria-live', 'polite');
  stages.forEach((stage, i) => {
    const button = element('button', '', 'stage-button');
    button.type = 'button';
    button.addEventListener('click', () => { selected = i; render(); });
    button.addEventListener('keydown', event => {
      const destinations = { ArrowRight: (i + 1) % stages.length, ArrowDown: (i + 1) % stages.length, ArrowLeft: (i + stages.length - 1) % stages.length, ArrowUp: (i + stages.length - 1) % stages.length, Home: 0, End: stages.length - 1 };
      if (!Object.hasOwn(destinations, event.key)) return;
      event.preventDefault();
      selected = destinations[event.key];
      render();
      buttons[selected].focus();
    });
    buttons.push(button);
    nav.append(button);
  });
  render();
}
