// The original stage buttons remain the authority for recorded evidence.
export function mountStages(host, buttons, navigate, compact = false) {
  if (!host || !buttons.length) return null;
  if (host.stageRail) return host.stageRail;

  const rail = document.createElement('nav');
  rail.className = `stage-rail stage-rail--${compact ? 'compact' : 'sequence'}`;
  rail.setAttribute('aria-label', compact ? 'Stage overview' : 'Bootcamp stages');
  const list = document.createElement('ol');
  list.className = 'stage-rail-list';
  let overviewLink;
  if (!compact) {
    const item = document.createElement('li');
    overviewLink = document.createElement('a');
    overviewLink.href = '#bootcamp-overview';
    overviewLink.setAttribute('aria-label', 'Stage 0: Bootcamp overview');
    overviewLink.title = 'Bootcamp overview';
    overviewLink.addEventListener('click', event => {
      if (event.button || event.metaKey || event.ctrlKey || event.shiftKey || event.altKey) return;
      event.preventDefault();
      history.pushState(null, '', '#bootcamp-overview');
      window.scrollTo({ top: 0, behavior: 'instant' });
    });
    overviewLink.addEventListener('keydown', event => {
      if (['ArrowRight', 'ArrowDown', 'End'].includes(event.key)) {
        event.preventDefault();
        const next = event.key === 'End' ? links.length - 1 : 0;
        links[next].focus({ preventScroll: true });
        navigate(next, false);
      }
    });
    const number = document.createElement('span');
    number.className = 'stage-rail-number';
    number.textContent = '00';
    overviewLink.append(number);
    item.append(overviewLink);
    list.append(item);
  }

  const links = buttons.map((button, i) => {
    const item = document.createElement('li');
    const link = document.createElement('a');
    link.href = `#bootcamp-stage-${i + 1}`;
    const number = document.createElement('span');
    number.className = 'stage-rail-number';
    number.textContent = String(i + 1).padStart(2, '0');
    const name = document.createElement('span');
    name.className = 'stage-rail-name';
    name.textContent = button.textContent.replace(/^\s*\d+\s*·\s*/, '').replace(/\s*✓\s*$/, '');
    const status = document.createElement('span');
    status.className = 'stage-rail-status';
    for (const node of [number, name, status]) node.setAttribute('aria-hidden', 'true');
    link.append(number, status, name);
    link.addEventListener('click', event => {
      if (event.button || event.metaKey || event.ctrlKey || event.shiftKey || event.altKey) return;
      event.preventDefault();
      navigate(i);
    });
    link.addEventListener('keydown', event => {
      const length = buttons.length;
      if (!compact && (event.key === 'Home' || (i === 0 && ['ArrowLeft', 'ArrowUp'].includes(event.key)))) {
        event.preventDefault();
        overviewLink.focus({ preventScroll: true });
        overviewLink.click();
        return;
      }
      const destinations = {
        ArrowRight: (i + 1) % length, ArrowDown: (i + 1) % length,
        ArrowLeft: (i + length - 1) % length, ArrowUp: (i + length - 1) % length,
        Home: 0, End: length - 1
      };
      if (!Object.hasOwn(destinations, event.key)) return;
      event.preventDefault();
      const next = destinations[event.key];
      links[next].focus({ preventScroll: true });
      reveal(links[next]);
      navigate(next, false);
    });
    item.append(link);
    list.append(item);
    return link;
  });

  function reveal(link) {
    if (!matchMedia('(max-width: 760px)').matches || compact) return;
    const outer = list.getBoundingClientRect();
    const inner = link.getBoundingClientRect();
    if (inner.left < outer.left) list.scrollLeft += inner.left - outer.left;
    else if (inner.right > outer.right) list.scrollLeft += inner.right - outer.right;
  }

  rail.append(list);
  const caption = document.createElement('div');
  caption.className = 'stage-rail-caption';
  caption.setAttribute('aria-hidden', 'true');
  if (!compact) rail.append(caption);
  host.append(rail);
  function sync() {
    links.forEach((link, i) => {
      const done = buttons[i].classList.contains('completed');
      link.classList.toggle('is-recorded', done);
      link.querySelector('.stage-rail-status').textContent = done ? '✓' : '○';
      const name = link.querySelector('.stage-rail-name').textContent;
      const label = `Stage ${i + 1}: ${name}. Evidence ${done ? 'recorded' : 'unrecorded'}`;
      link.setAttribute('aria-label', label);
      link.title = label;
    });
  }
  let current = -1;
  function showName(index = current) {
    if (!compact) caption.textContent = index >= 0
      ? `Stage ${index + 1} · ${links[index].querySelector('.stage-rail-name').textContent}`
      : 'Stages';
  }
  links.forEach((link, i) => {
    link.addEventListener('pointerenter', () => showName(i));
    link.addEventListener('focus', () => showName(i));
    link.addEventListener('pointerleave', () => showName(links.indexOf(document.activeElement) >= 0
      ? links.indexOf(document.activeElement) : current));
    link.addEventListener('blur', () => showName());
  });
  showName();
  function setCurrent(index) {
    if (current === index) return;
    current = index;
    list.style.setProperty('--rail-fraction', String(compact ? Math.max(0, index) / Math.max(1, links.length - 1) : Math.max(0, index + 1) / links.length));
    if (overviewLink) {
      if (index < 0) overviewLink.setAttribute('aria-current', 'step');
      else overviewLink.removeAttribute('aria-current');
    }
    if (!compact && index >= 0 && host.scrollHeight > host.clientHeight) {
      const item = links[index].getBoundingClientRect();
      const bounds = host.getBoundingClientRect();
      if (item.top < bounds.top) host.scrollTop += item.top - bounds.top;
      else if (item.bottom > bounds.bottom) host.scrollTop += item.bottom - bounds.bottom;
    }
    showName(links.indexOf(document.activeElement) >= 0 ? links.indexOf(document.activeElement) : index);
    links.forEach((link, i) => {
      if (i === index) link.setAttribute('aria-current', 'step');
      else link.removeAttribute('aria-current');
    });
    if (index >= 0) reveal(links[index]);
  }
  sync();
  const observer = new MutationObserver(sync);
  buttons.forEach(button => observer.observe(button, { attributes: true, attributeFilter: ['class'] }));
  const controller = { setCurrent, sync, rail };
  host.stageRail = controller;
  return controller;
}
