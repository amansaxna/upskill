const STORAGE_KEY = 'upskill-boot-calendar-v1';
const DAY_MS = 86400000;
const DAY_COUNT = 30;
const mounts = new WeakMap();

// Use UTC only for calendar arithmetic; today comes from the local clock.
function localToday() {
  const now = new Date();
  return Date.UTC(now.getFullYear(), now.getMonth(), now.getDate());
}

function dateKey(day) {
  return new Date(day).toISOString().slice(0, 10);
}

function parseDay(value) {
  if (typeof value !== 'string' || !/^\d{4}-\d{2}-\d{2}$/.test(value)) return null;
  const day = Date.parse(`${value}T00:00:00Z`);
  return Number.isFinite(day) && dateKey(day) === value ? day : null;
}

const fullDate = new Intl.DateTimeFormat(undefined, {
  weekday: 'long', month: 'long', day: 'numeric', year: 'numeric', timeZone: 'UTC'
});
const shortDate = new Intl.DateTimeFormat(undefined, {
  month: 'short', day: 'numeric', year: 'numeric', timeZone: 'UTC'
});
const weekday = new Intl.DateTimeFormat(undefined, { weekday: 'short', timeZone: 'UTC' });

function element(tag, className, text) {
  const node = document.createElement(tag);
  if (className) node.className = className;
  if (text) node.textContent = text;
  return node;
}

/** Mount a local calendar into host. Returns a cleanup function. */
export function mountCalendar(host) {
  if (!host || typeof host.replaceChildren !== 'function') throw new TypeError('A host element is required');
  mounts.get(host)?.();

  let today = localToday();
  let start = today;
  let reviewed = new Set();
  let persistent = true;
  try {
    const saved = JSON.parse(localStorage.getItem(STORAGE_KEY) || 'null');
    const savedStart = parseDay(saved?.start);
    if (savedStart !== null) {
      start = savedStart;
      if (Array.isArray(saved.reviewed)) {
        reviewed = new Set(saved.reviewed.filter(key => {
          const day = parseDay(key);
          return day !== null && day >= start && day < start + DAY_COUNT * DAY_MS;
        }));
      }
    }
  } catch { /* A blocked or invalid store must not prevent calendar use. */ }

  function save() {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify({ start: dateKey(start), reviewed: [...reviewed] }));
      persistent = true;
    } catch { persistent = false; }
  }
  save();

  let selected = Math.max(0, Math.min(DAY_COUNT - 1, (today - start) / DAY_MS));
  const root = element('section', 'boot-calendar');
  root.setAttribute('aria-label', '30 day bootcamp calendar');
  const heading = element('h2', 'boot-calendar__title', 'Bootcamp calendar');
  const range = element('p', 'boot-calendar__range', `${shortDate.format(start)} – ${shortDate.format(start + 29 * DAY_MS)}`);
  const legend = element('p', 'boot-calendar__legend', 'Crossed dates have passed. Highlighted is today; a dot means reviewed.');
  const grid = element('div', 'boot-calendar__grid');
  const detail = element('div', 'boot-calendar__detail');
  const status = element('p', 'boot-calendar__status');
  status.setAttribute('aria-live', 'polite');
  const toggle = element('button', 'boot-calendar__review');
  toggle.type = 'button';
  const storageNote = element('p', 'boot-calendar__storage');
  detail.append(status, toggle);
  root.append(heading, range, legend, grid, detail, storageNote);
  host.replaceChildren(root);
  const buttons = [];
  const offset = new Date(start).getUTCDay();
  const sunday = Date.UTC(2023, 0, 1);
  for (let i = 0; i < 7; i++) {
    grid.append(element('span', 'boot-calendar__weekday', weekday.format(sunday + i * DAY_MS)));
  }
  const cells = Math.ceil((offset + DAY_COUNT) / 7) * 7;
  for (let cell = 0; cell < cells; cell++) {
    const i = cell - offset;
    if (i < 0 || i >= DAY_COUNT) {
      const blank = element('span', 'boot-calendar__blank');
      blank.setAttribute('aria-hidden', 'true');
      grid.append(blank);
      continue;
    }
    const day = start + i * DAY_MS;
    const button = element('button', 'boot-calendar__day');
    button.type = 'button';
    button.append(element('span', 'boot-calendar__number', String(new Date(day).getUTCDate())));
    button.addEventListener('click', () => { selected = i; render(); });
    button.addEventListener('keydown', event => {
      const moves = { ArrowLeft: i - 1, ArrowRight: i + 1, ArrowUp: i - 7, ArrowDown: i + 7, Home: 0, End: DAY_COUNT - 1 };
      if (!Object.hasOwn(moves, event.key)) return;
      event.preventDefault();
      const next = moves[event.key];
      if (next < 0 || next >= DAY_COUNT) return;
      selected = next;
      render();
      buttons[selected].focus();
    });
    buttons.push(button);
    grid.append(button);
  }

  function render() {
    buttons.forEach((button, i) => {
      const day = start + i * DAY_MS;
      const past = day < today;
      const marked = reviewed.has(dateKey(day));
      button.classList.toggle('is-past', past);
      button.classList.toggle('is-today', day === today);
      button.classList.toggle('is-reviewed', marked);
      button.setAttribute('aria-pressed', String(i === selected));
      if (day === today) button.setAttribute('aria-current', 'date');
      else button.removeAttribute('aria-current');
      button.setAttribute('aria-label', [fullDate.format(day), `Day ${i + 1}`, past ? 'Elapsed' : '', day === today ? 'Today' : '', marked ? 'Reviewed' : 'Not reviewed'].filter(Boolean).join(', '));
      button.tabIndex = i === selected ? 0 : -1;
    });
    const day = start + selected * DAY_MS;
    const marked = reviewed.has(dateKey(day));
    status.textContent = `Day ${selected + 1} · ${fullDate.format(day)} · ${marked ? 'Reviewed' : 'Not reviewed'}`;
    toggle.textContent = marked ? 'Remove review mark' : 'Mark reviewed';
    toggle.setAttribute('aria-pressed', String(marked));
    storageNote.textContent = persistent ? '' : 'Local storage unavailable; changes will last for this visit only.';
  }

  toggle.addEventListener('click', () => {
    const key = dateKey(start + selected * DAY_MS);
    if (reviewed.has(key)) reviewed.delete(key);
    else reviewed.add(key);
    save();
    render();
  });

  let timer;
  function refreshToday() {
    today = localToday();
    render();
    clearTimeout(timer);
    const midnight = new Date();
    midnight.setHours(24, 0, 0, 0);
    timer = setTimeout(refreshToday, Math.max(1000, midnight.getTime() - Date.now() + 100));
  }
  function onVisibility() { if (!document.hidden) refreshToday(); }
  document.addEventListener('visibilitychange', onVisibility);
  refreshToday();
  function cleanup() {
    clearTimeout(timer);
    document.removeEventListener('visibilitychange', onVisibility);
    root.remove();
    mounts.delete(host);
  }
  mounts.set(host, cleanup);
  return cleanup;
}
