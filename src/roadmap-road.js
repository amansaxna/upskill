// Mount with: import { mountRoad } from './roadmap-road.js'; mountRoad(host);
// Load roadmap-road.css separately. Entry marks are local self review only.
const storageKey = 'bootcamp-road-entry-marks-v1';
const svgNS = 'http://www.w3.org/2000/svg';

function element(tag, className, text) {
  const node = document.createElement(tag);
  if (className) node.className = className;
  if (text) node.textContent = text;
  return node;
}

function roadPath(points) {
  if (!points.length) return '';
  let path = 'M ' + points[0].join(' ');
  for (let i = 1; i < points.length - 1; i++) {
    const [a, b, c] = [points[i - 1], points[i], points[i + 1]];
    const before = Math.hypot(b[0] - a[0], b[1] - a[1]);
    const after = Math.hypot(c[0] - b[0], c[1] - b[1]);
    const r = Math.min(12, before / 2, after / 2);
    const p = [b[0] + (a[0] - b[0]) * r / before, b[1] + (a[1] - b[1]) * r / before];
    const q = [b[0] + (c[0] - b[0]) * r / after, b[1] + (c[1] - b[1]) * r / after];
    path += ' L ' + p.join(' ') + ' Q ' + b.join(' ') + ' ' + q.join(' ');
  }
  if (points.length > 1) path += ' L ' + points.at(-1).join(' ');
  return path;
}

export async function mountRoad(host) {
  let stages;
  try {
    const response = await fetch(new URL('./data/bootcamp-map.json', import.meta.url));
    if (!response.ok) throw new Error('Map unavailable');
    ({ stages } = await response.json());
    if (!Array.isArray(stages) || !stages.length) throw new Error('Invalid map');
  } catch {
    host.replaceChildren(element('p', 'road-error', 'The bootcamp map could not be loaded.'));
    return;
  }

  const entries = stages.flatMap(stage => stage.entries.map(entry => ({ ...entry, stage })));
  const key = entry => entry.phase + ':' + entry.entry;
  const valid = new Set(entries.map(key));
  let marks = new Set();
  function readMarks() {
    try {
      const stored = JSON.parse(localStorage.getItem(storageKey) || '[]');
      return new Set(Array.isArray(stored) ? stored.filter(id => valid.has(id)) : []);
    } catch { return new Set(); }
  }
  marks = readMarks();
  const root = element('section', 'road-map');
  root.setAttribute('aria-label', 'Sequential bootcamp roadmap');
  const intro = element('p', 'road-intro', 'Explore entries in schedule order. Select an entry to review it.');
  const count = element('p', 'road-count');
  const viewport = element('div', 'road-viewport');
  const track = element('div', 'road-track');
  const svg = document.createElementNS(svgNS, 'svg');
  svg.setAttribute('aria-hidden', 'true');
  svg.setAttribute('preserveAspectRatio', 'none');
  svg.classList.add('road-line');
  const path = document.createElementNS(svgNS, 'path');
  svg.append(path);
  track.append(svg);
  viewport.append(track);
  const detail = element('div', 'road-detail');
  const stageText = element('p', 'road-stage');
  const title = element('p', 'road-title');
  const toggle = element('button', 'road-toggle');
  toggle.type = 'button';
  const status = element('p', 'road-status');
  status.setAttribute('role', 'status');
  detail.append(stageText, title, toggle, status);
  root.append(intro, count, viewport, detail);
  host.replaceChildren(root);
  let selected = 0;
  let tabIndex = 0;
  let columns = 0;
  let cell = 0;
  const buttons = entries.map((entry, i) => {
    const button = element('button', 'road-node', String(entry.number));
    button.type = 'button';
    button.tabIndex = i === 0 ? 0 : -1;
    const label = 'Entry ' + entry.number + ': ' + entry.title + '. ' +
      entry.stage.days + ' — ' + entry.stage.title;
    button.title = label;
    button.addEventListener('pointerenter', () => show(i));
    button.addEventListener('focus', () => {
      buttons[tabIndex].tabIndex = -1;
      tabIndex = i;
      button.tabIndex = 0;
      show(i);
    });
    button.addEventListener('click', () => show(i));
    button.addEventListener('keydown', event => {
      const row = Math.floor(i / columns);
      const col = row % 2 ? columns - 1 - i % columns : i % columns;
      const at = (r, c) => r * columns + (r % 2 ? columns - 1 - c : c);
      const targets = {
        ArrowLeft: col > 0 ? at(row, col - 1) : i,
        ArrowRight: col + 1 < columns ? at(row, col + 1) : i,
        ArrowUp: row > 0 ? at(row - 1, col) : i,
        ArrowDown: at(row + 1, col),
        Home: 0, End: entries.length - 1
      };
      if (!Object.hasOwn(targets, event.key)) return;
      event.preventDefault();
      const target = targets[event.key];
      if (target >= 0 && target < buttons.length) buttons[target].focus();
    });
    track.append(button);
    return button;
  });

  function layout() {
    const width = viewport.clientWidth;
    const spacing = matchMedia('(pointer: coarse)').matches ? 44 : width >= 448 ? 32 : 40;
    const next = Math.max(1, Math.min(16, Math.floor(width / spacing)));
    if (next === columns && spacing === cell) return;
    columns = next;
    cell = spacing;
    const rows = Math.ceil(entries.length / columns);
    track.style.setProperty('--road-cols', columns);
    track.style.setProperty('--road-rows', rows);
    track.style.setProperty('--road-cell', cell + 'px');
    svg.setAttribute('viewBox', '0 0 ' + columns * cell + ' ' + rows * cell);
    const points = buttons.map((button, i) => {
      const row = Math.floor(i / columns);
      const col = row % 2 ? columns - 1 - i % columns : i % columns;
      button.style.gridRow = row + 1;
      button.style.gridColumn = col + 1;
      return [col * cell + cell / 2, row * cell + cell / 2];
    });
    path.setAttribute('d', roadPath(points));
  }

  function refresh() {
    count.textContent = marks.size + ' of ' + entries.length + ' entries marked locally · independent of stage evidence';
    buttons.forEach((button, i) => {
      const entry = entries[i];
      const marked = marks.has(key(entry));
      button.classList.toggle('is-marked', marked);
      button.classList.toggle('is-selected', i === selected);
      button.setAttribute('aria-label', 'Entry ' + entry.number + ': ' + entry.title + '. ' +
        entry.stage.days + ' — ' + entry.stage.title + (marked ? '. Marked locally' : '. Unmarked'));
      if (i === selected) button.setAttribute('aria-current', 'true');
      else button.removeAttribute('aria-current');
    });
    const entry = entries[selected];
    stageText.textContent = entry.stage.days + ' — ' + entry.stage.title;
    title.textContent = entry.number + '. ' + entry.title + ' · Module ' + entry.module;
    const marked = marks.has(key(entry));
    toggle.textContent = marked ? 'Remove entry mark' : 'Mark entry complete';
    toggle.setAttribute('aria-pressed', String(marked));
  }
  function show(i) {
    if (selected !== i) {
      selected = i;
      status.textContent = '';
      refresh();
    }
  }
  toggle.addEventListener('click', () => {
    const id = key(entries[selected]);
    if (marks.has(id)) marks.delete(id);
    else marks.add(id);
    try {
      localStorage.setItem(storageKey, JSON.stringify([...marks]));
      status.textContent = 'Entry marks saved on this device.';
    } catch {
      status.textContent = 'Local storage unavailable; this change lasts for this view only.';
    }
    refresh();
  });
  window.addEventListener('storage', event => {
    if (event.key === storageKey || event.key === null) {
      marks = readMarks();
      refresh();
    }
  });
  layout();
  refresh();
  if ('ResizeObserver' in window) new ResizeObserver(layout).observe(viewport);
  else window.addEventListener('resize', layout);
}
