import { mountStages } from './stage-rail.js?v=sequence-16';

// Its buttons and storage remain the evidence authority. Module fetches can
// finish in either order, so wait for deferred scripts before reading them.
function initBootcampScroll() {
  const navHeader = document.querySelector('.boot-nav');
  if (navHeader) {
    const measureNav = () => document.documentElement.style.setProperty(
      '--boot-nav-height', `${navHeader.offsetHeight}px`
    );
    measureNav();
    if ('ResizeObserver' in window) new ResizeObserver(measureNav).observe(navHeader);
    window.addEventListener('resize', measureNav);
  }
  const hero = document.querySelector('.boot-hero');
  const schedule = document.getElementById('schedule');
  const nav = document.getElementById('stage-nav');
  const detail = document.getElementById('stage-detail');
  const ledger = document.getElementById('evidence');
  const buttons = nav ? [...nav.querySelectorAll('.stage-button')] : [];

  if (hero && schedule && nav && detail && ledger && buttons.length === 10) {
    const overview = document.createElement('section');
    overview.className = 'boot-scroll-overview';
    overview.id = 'bootcamp-overview';
    overview.tabIndex = -1;
    overview.setAttribute('aria-label', 'Stage 0: Bootcamp overview');
    hero.before(overview);
    overview.append(hero);

    const railStyles = document.createElement('link');
    railStyles.rel = 'stylesheet';
    railStyles.href = new URL('./stage-rail.css?v=rail-21', import.meta.url).href;
    document.head.append(railStyles);

    const sharedHost = document.getElementById('stage-rail');
    const host = document.createElement('div');
    host.className = 'boot-scroll-rail-host';
    const pages = document.createElement('div');
    pages.className = 'boot-scroll-pages';
    schedule.classList.add('boot-scroll-sequence');
    schedule.querySelector('.stage-layout').hidden = true;
    schedule.append(host, pages);
    detail.hidden = true;

    const stages = [];
    const controls = [];
    function select(i) {
      buttons[i].click();
    }
    function link(href, label) {
      const a = document.createElement('a');
      a.href = href;
      a.textContent = label;
      return a;
    }

    buttons.forEach((button, i) => {
      // Read the rendered content so the schedule has one source of truth.
      select(i);
      const section = document.createElement('section');
      section.className = 'boot-section boot-scroll-stage';
      section.id = `bootcamp-stage-${i + 1}`;
      section.tabIndex = -1;
      const card = document.createElement('article');
      card.className = 'stage-detail';
      const children = [...detail.children].filter(child => !child.matches('.stage-evidence-button'));
      const heading = children.find(child => child.matches('h2'))?.cloneNode(true);
      const dates = children.find(child => child.matches('.stage-dates'))?.cloneNode(true);
      if (heading) {
        heading.id = `${section.id}-title`;
        section.setAttribute('aria-labelledby', heading.id);
      }
      const masthead = document.createElement('header');
      masthead.className = 'boot-scroll-heading';
      if (dates) masthead.append(dates);
      if (heading) masthead.append(heading);
      const body = document.createElement('div');
      body.className = 'boot-scroll-body';
      let part;
      for (const child of children) {
        if (child.matches('h3')) {
          part = document.createElement('div');
          body.append(part);
          part.append(child.cloneNode(true));
        } else if (part) {
          part.append(child.cloneNode(true));
        }
      }
      const evidence = document.createElement('button');
      evidence.type = 'button';
      evidence.className = 'stage-evidence-button';
      evidence.addEventListener('click', () => {
        select(i);
        detail.querySelector('.stage-evidence-button')?.click();
        syncEvidence();
        evidence.focus({ preventScroll: true });
      });
      controls.push(evidence);
      card.append(masthead, body, evidence);

      const links = document.createElement('nav');
      links.className = 'boot-scroll-links';
      links.setAttribute('aria-label', `Stage ${i + 1} navigation`);
      links.append(
        link(i ? `#bootcamp-stage-${i}` : '#bootcamp-overview', i ? '← Previous stage' : '← Overview'),
        link(i + 1 < buttons.length ? `#bootcamp-stage-${i + 2}` : '#evidence',
          i + 1 < buttons.length ? 'Next stage →' : 'Evidence ledger →')
      );
      section.append(card, links);
      stages.push(section);
    });
    select(0);
    pages.append(...stages);

    function syncEvidence() {
      controls.forEach((control, i) => {
        const done = buttons[i].classList.contains('completed');
        control.textContent = 'Evidence complete';
        control.setAttribute('aria-pressed', String(done));
      });
    }
    syncEvidence();
    new MutationObserver(syncEvidence).observe(nav, {
      subtree: true, attributes: true, attributeFilter: ['class']
    });

    function go(i, focusStage = true) {
      if (location.hash !== `#${stages[i].id}`) history.pushState(null, '', `#${stages[i].id}`);
      if (focusStage) stages[i].focus({ preventScroll: true });
      stages[i].scrollIntoView({ block: 'start' });
      queueCurrent();
    }
    const rail = mountStages(host, buttons, go);
    mountStages(sharedHost, buttons, go, true);
    // Follow the visible stage without changing evidence or fragment history.
    let pending = false;
    function updateCurrent() {
      pending = false;
      const top = (matchMedia('(max-width: 760px)').matches ? host.offsetHeight : 0) + 24;
      let current = -1;
      const viewport = Math.max(1, window.innerHeight);
      const positions = stages.map(stage => stage.getBoundingClientRect().top);
      positions.forEach((position, i) => {
        if (position <= top) current = i;
        const drift = Math.max(-1, Math.min(1, position / viewport));
        stages[i].style.setProperty('--stage-drift', String(drift));
      });
      if (ledger.getBoundingClientRect().top <= top) current = -1;
      rail?.setCurrent(current);
    }
    function queueCurrent() {
      if (!pending) {
        pending = true;
        requestAnimationFrame(updateCurrent);
      }
    }
    window.addEventListener('scroll', queueCurrent, { passive: true });
    window.addEventListener('resize', queueCurrent);
    queueCurrent();

    const measureRail = () => document.documentElement.style.setProperty(
      '--boot-scroll-rail-height', `${host.offsetHeight}px`
    );
    measureRail();
    if ('ResizeObserver' in window) {
      const sizes = new ResizeObserver(() => { measureRail(); queueCurrent(); });
      sizes.observe(host);
    }
    window.addEventListener('resize', measureRail);

    // Keep old schedule links and direct #schedule URLs working.
    function revealSchedule() {
      if (location.hash === '#schedule') schedule.scrollIntoView({ block: 'start' });
      queueCurrent();
    }
    window.addEventListener('hashchange', revealSchedule);
    document.documentElement.classList.add('boot-scroll-enabled');
    revealSchedule();

    // Fragment targets are created at runtime. Align once after layout and
    // styles load so a direct link clears the sticky controls.
    const initialHash = location.hash;
    const initialStage = stages.find(item => `#${item.id}` === initialHash);
    let initialObserver;
    let followingInitial = Boolean(initialStage);
    function stopInitialAlignment() {
      followingInitial = false;
      initialObserver?.disconnect();
    }
    function alignInitialStage() {
      if (!followingInitial || location.hash !== initialHash) return;
      rail?.setCurrent(stages.indexOf(initialStage));
      measureRail();
      requestAnimationFrame(() => {
        if (!followingInitial || location.hash !== initialHash) return;
        measureRail();
        initialStage.scrollIntoView({ block: 'start', behavior: 'instant' });
        queueCurrent();
      });
    }
    if (initialStage) {
      // Overview widgets and the rail stylesheet can change size after load.
      if ('ResizeObserver' in window) {
        initialObserver = new ResizeObserver(alignInitialStage);
        initialObserver.observe(overview);
      }
      railStyles.addEventListener('load', alignInitialStage, { once: true });
      for (const event of ['wheel', 'touchstart', 'pointerdown', 'keydown', 'hashchange']) {
        window.addEventListener(event, stopInitialAlignment, { once: true, passive: true });
      }
      if (document.readyState === 'complete') alignInitialStage();
      else window.addEventListener('load', alignInitialStage, { once: true });
    }
  }
}

if (document.readyState === 'complete') initBootcampScroll();
else document.addEventListener('DOMContentLoaded', initBootcampScroll, { once: true });
