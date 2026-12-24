// Read-only roadmap detail for the bootcamp stage cards.
const groupsByStage = [[1], [2], [3], [4], [5], [6], [7], [8], [9], [10, 11]];
const schedule = document.getElementById('schedule');

function make(tag, text, className) {
  const node = document.createElement(tag);
  if (text) node.textContent = text;
  if (className) node.className = className;
  return node;
}

function validateMap(data) {
  const stages = data?.stages;
  if (!Array.isArray(stages) || stages.length !== 11 ||
      stages.some((group, i) => group.id !== i + 1 || !Array.isArray(group.entries) ||
        !group.entries.length || group.entries.some(entry =>
          !Number.isInteger(entry.number) || typeof entry.title !== 'string' ||
          typeof entry.module !== 'string'))) throw new Error('Invalid roadmap map');
  return stages;
}

function curriculum(stageIndex, groups) {
  const section = make('section', '', 'stage-curriculum');
  section.dataset.curriculumStage = String(stageIndex);
  section.setAttribute('aria-label', 'Original roadmap entries');
  section.append(make('h3', 'Original roadmap entries'));
  if (!groups) {
    section.append(make('p', 'Roadmap entries could not be loaded. Reload the page to try again.'));
    return section;
  }
  for (const id of groupsByStage[stageIndex]) {
    const group = groups[id - 1];
    if (groupsByStage[stageIndex].length > 1) section.append(make('h4', group.title));
    const list = make('ol');
    list.start = group.entries[0].number;
    for (const entry of group.entries) {
      const item = make('li');
      item.value = entry.number;
      item.append(make('span', entry.title), make('small', `Module ${entry.module}`, 'stage-curriculum-module'));
      list.append(item);
    }
    section.append(list);
  }
  return section;
}

async function init() {
  if (!schedule) return;
  let groups = null;
  try {
    const response = await fetch(new URL('./data/bootcamp-map.json', import.meta.url));
    if (!response.ok) throw new Error(`Roadmap request failed: ${response.status}`);
    groups = validateMap(await response.json());
  } catch (error) {
    console.warn('Unable to load bootcamp roadmap entries.', error);
  }

  function mount(card, index) {
    if (!card || index < 0 || index >= groupsByStage.length) return;
    const existing = card.querySelector(':scope > .stage-curriculum');
    if (existing?.dataset.curriculumStage === String(index)) return;
    existing?.remove();
    const button = card.querySelector(':scope > .stage-evidence-button');
    card.insertBefore(curriculum(index, groups), button);
  }

  function sync() {
    const pages = schedule.querySelectorAll('.boot-scroll-stage');
    if (pages.length) {
      pages.forEach((page, i) => mount(page.querySelector('.stage-detail'), i));
    } else {
      const detail = document.getElementById('stage-detail');
      const heading = detail?.querySelector('h2')?.textContent;
      // The fallback panel is rebuilt by bootcamp.js on each selection.
      const index = groups?.slice(0, 9).findIndex(group => group.title === heading) ?? -1;
      const finalIndex = heading === 'Secure deployment and capstone' ? 9 : index;
      if (finalIndex >= 0) mount(detail, finalIndex);
      else if (!groups && detail?.querySelector('h2')) {
        const buttons = [...schedule.querySelectorAll('.stage-button')];
        mount(detail, buttons.findIndex(button => button.getAttribute('aria-current') === 'step'));
      }
    }
  }

  // The scrolling layout and the fallback panel may initialize in either order.
  let queued = false;
  const observer = new MutationObserver(() => {
    if (queued) return;
    queued = true;
    requestAnimationFrame(() => { queued = false; sync(); });
  });
  observer.observe(schedule, { childList: true, subtree: true });
  sync();
}

if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', init, { once: true });
else init();
