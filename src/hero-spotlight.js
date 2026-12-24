/* A decorative contrast lens on the title only. */
(() => {
  const title = document.querySelector('.boot-hero .hero-copy h1');
  if (!title) return;
  const eligible = matchMedia('(hover: hover) and (pointer: fine) and (prefers-reduced-motion: no-preference)');
  const overlay = document.createElement('span');
  overlay.className = 'hero-spotlight__overlay';
  overlay.setAttribute('aria-hidden', 'true');
  overlay.textContent = title.textContent;
  title.classList.add('hero-spotlight');
  title.append(overlay);

  function clear() { title.classList.remove('hero-spotlight--active'); }
  function move(event) {
    if (!eligible.matches || !['mouse', 'pen'].includes(event.pointerType)) { clear(); return; }
    const rect = title.getBoundingClientRect();
    overlay.style.setProperty('--spot-x', (event.clientX - rect.left) + 'px');
    overlay.style.setProperty('--spot-y', (event.clientY - rect.top) + 'px');
    title.classList.add('hero-spotlight--active');
  }
  title.addEventListener('pointerenter', move);
  title.addEventListener('pointermove', move, { passive: true });
  title.addEventListener('pointerleave', clear);
  title.addEventListener('pointercancel', clear);
  window.addEventListener('blur', clear);
  eligible.addEventListener('change', clear);
})();
