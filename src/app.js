const KEY = "upskill-progress", $ = (s) => document.querySelector(s);
const done = new Set(JSON.parse(localStorage.getItem(KEY) || "[]"));
const esc = (t) => t.replace(/[&<>]/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;" }[c]));
const md = (t) => esc(t).replace(/\*(.+?)\*/g, "<em>$1</em>").replace(/`(.+?)`/g, "<code>$1</code>");
let data = [];

function render() {
  const primaryOnly = $("#primaryOnly").checked;
  let total = 0, got = 0;
  $("#app").innerHTML = data.map((p) => {
    const items = p.items.filter((i) => !primaryOnly || i.tag === "Primary");
    if (!items.length) return "";
    return `<section><h2>Phase ${p.id}: ${md(p.title)}</h2>` + items.map((it) => {
      const id = `${it.module}|${it.title}`;
      total++; if (done.has(id)) got++;
      return `<details><summary><input type="checkbox" data-id="${esc(id).replace(/"/g, "&quot;")}" ${done.has(id) ? "checked" : ""}
        aria-label="done"><span class="tag ${it.tag}">${it.tag}</span><b>${it.module}</b> ${md(it.title)}</summary>
        <ul>${it.details.map((d) => `<li>${md(d)}</li>`).join("")}</ul></details>`;
    }).join("") + "</section>";
  }).join("");
  $("#progress").textContent = `${got}/${total} done (${total ? Math.round(100 * got / total) : 0}%)`;
  landing();
}

function landing() {
  const all = data.flatMap((p) => p.items), prim = all.filter((i) => i.tag === "Primary").length;
  const stat = (n, l) => `<div class="card"><div class="stat">${n}</div>${l}</div>`;
  $("#stats").innerHTML = stat(data.length, "phases") + stat(all.length, "modules") + stat(prim, "primary") + stat(done.size, "completed");
  $("#phaseGrid").innerHTML = data.map((p) => {
    const ids = p.items.map((i) => `${i.module}|${i.title}`), n = ids.filter((i) => done.has(i)).length;
    return `<div class="card"><span class="meta">Phase ${p.id}</span><h3>${md(p.title)}</h3>
      <span class="meta">${n}/${ids.length} modules</span><div class="bar"><i style="width:${100 * n / ids.length}%"></i></div></div>`;
  }).join("");
}

document.addEventListener("change", (e) => {
  if (e.target.id === "primaryOnly") return render();
  const id = e.target.dataset?.id; if (!id) return;
  e.target.checked ? done.add(id) : done.delete(id);
  localStorage.setItem(KEY, JSON.stringify([...done])); render();
});
document.addEventListener("click", (e) => { if (e.target.matches("summary input")) e.stopPropagation(); });

fetch("data/curriculum.json").then((r) => r.json()).then((d) => { data = d; render(); })
  .catch(() => ($("#app").textContent = "Failed to load data. Serve via http (python3 -m http.server -d src)."));
