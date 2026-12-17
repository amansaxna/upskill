const KEY = "upskill-progress";
const $ = (s) => document.querySelector(s);
const esc = (t) => String(t).replace(/[&<>]/g, (c) => ({"&":"&amp;","<":"&lt;",">":"&gt;"}[c]));
const md = (t) => esc(t).replace(/\*(.+?)\*/g, "<em>$1</em>").replace(/`(.+?)`/g, "<code>$1</code>");
const done = new Set(JSON.parse(localStorage.getItem(KEY) || "[]"));
let data = [];
const idOf = (i) => `${i.module}|${i.title}`;
const allItems = () => data.flatMap((p) => p.items);
const count = () => { const all = allItems(); return {all, completed: all.filter((i) => done.has(idOf(i))).length, primary: all.filter((i) => i.tag === "Primary").length}; };

function renderHome() {
  const {all, completed, primary} = count();
  $("#heroProgress").textContent = `${completed}/${all.length} items complete`;
  $("#stats").innerHTML = [[data.length,"phases"],[all.length,"items"],[primary,"core items"],[completed,"completed"]].map(([n,l]) => `<div class="stat-card"><strong>${n}</strong><span>${l}</span></div>`).join("");
  $("#phaseGrid").innerHTML = data.map((p) => { const n = p.items.filter((i) => done.has(idOf(i))).length; return `<a class="phase-card" href="phases.html#phase-${p.id}"><span class="meta">Phase ${p.id}</span><h3>${md(p.title)}</h3><span class="meta">${n}/${p.items.length} complete</span><div class="bar"><i style="width:${p.items.length ? n / p.items.length * 100 : 0}%"></i></div></a>`; }).join("");
}

function itemMarkup(p, i) {
  const id = idOf(i), checked = done.has(id);
  return `<details class="item"><summary><input type="checkbox" data-id="${esc(id)}" ${checked ? "checked" : ""} aria-label="Mark ${esc(i.title)} complete"><span class="tag ${i.tag}">${i.tag}</span><b>${i.module}</b><span>${md(i.title)}</span></summary><ul>${i.details.map((d) => `<li>${md(d)}</li>`).join("")}</ul></details>`;
}

function renderPhases() { $("#phaseList").innerHTML = data.map((p) => `<section class="phase-section" id="phase-${p.id}"><div class="section-head"><div><p class="kicker">Phase ${p.id}</p><h2>${md(p.title)}</h2></div><span class="meta">${p.items.length} items</span></div>${p.items.map((i) => itemMarkup(p, i)).join("")}</section>`).join(""); }
function renderWorkspace() { const primaryOnly = $("#primaryOnly").checked; const shown = data.map((p) => ({...p, items: p.items.filter((i) => !primaryOnly || i.tag === "Primary")})).filter((p) => p.items.length); $("#app").innerHTML = shown.map((p) => `<section class="phase-section"><div class="section-head"><h2>Phase ${p.id}: ${md(p.title)}</h2></div>${p.items.map((i) => itemMarkup(p, i)).join("")}</section>`).join(""); const items = shown.flatMap((p) => p.items); const n = items.filter((i) => done.has(idOf(i))).length; $("#progress").textContent = `${n}/${items.length} complete`; }
function renderReview() { const next = allItems().filter((i) => !done.has(idOf(i))).slice(0, 8); $("#reviewList").innerHTML = next.length ? next.map((i) => `<a class="review-card" href="workspace.html"><span class="tag ${i.tag}">${i.tag}</span><b>${i.module}</b><span>${md(i.title)}</span></a>`).join("") : `<p class="empty">All checklist items are marked complete in this browser.</p>`; }
function renderEvidence() { $("#evidenceList").innerHTML = data.flatMap((p) => p.items.filter((i, n, a) => a.findIndex((x) => x.module === i.module) === n).map((i) => `<a class="evidence-card" href="../curriculum/phase-${p.id}/module-${i.module}/README.md"><span class="meta">Phase ${p.id} · Module ${i.module}</span><b>${md(i.title)}</b><span>README · build · eval · notes</span></a>`)).join(""); }
function render() { const page = document.body.dataset.page; if (page === "home") renderHome(); if (page === "phases") renderPhases(); if (page === "workspace") renderWorkspace(); if (page === "calendar") renderReview(); if (page === "reminders") renderEvidence(); }
document.addEventListener("change", (e) => { if (e.target.id === "primaryOnly") return renderWorkspace(); const id = e.target.dataset?.id; if (!id) return; e.target.checked ? done.add(id) : done.delete(id); localStorage.setItem(KEY, JSON.stringify([...done])); render(); });
fetch("data/curriculum.json").then((r) => r.json()).then((d) => { data = d; render(); }).catch(() => { const app = $("#app"); if (app) app.textContent = "Could not load curriculum data. Serve this directory over HTTP."; });
