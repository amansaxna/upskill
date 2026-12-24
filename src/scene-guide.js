// First-visit help only. Scene selection and evidence belong to the bootcamp.
const dismissalKey = 'upskill-scene-guide-dismissed-v1';
let dismissed = false;

function isDismissed() {
  try {
    return dismissed || localStorage.getItem(dismissalKey) === 'yes';
  } catch {
    return dismissed;
  }
}

function mountGuide() {
  const controls = document.getElementById('scene-controls');
  if (!controls || isDismissed() || document.getElementById('scene-guide')) return;

  const stylesheet = document.createElement('link');
  stylesheet.rel = 'stylesheet';
  stylesheet.href = new URL('./scene-guide.css', import.meta.url).href;
  document.head.append(stylesheet);

  const guide = document.createElement('aside');
  guide.id = 'scene-guide';
  guide.className = 'scene-guide';
  guide.setAttribute('aria-label', 'Scene guide');

  const title = document.createElement('p');
  title.className = 'scene-guide-title';
  title.textContent = 'From Night to Morning';

  const description = document.createElement('p');
  description.textContent = 'Each recorded stage brings the landscape closer to Morning. Preview either scene without changing your evidence.';

  const progress = document.createElement('p');
  progress.className = 'scene-guide-progress';
  const meter = document.getElementById('stage-progress');
  function showProgress(fraction) {
    const count = Math.round(fraction * 10);
    progress.textContent = `${count} of 10 stages recorded`;
  }
  showProgress(Number(meter?.getAttribute('aria-valuenow') || 0) / 10);
  window.addEventListener('bootcamp-progress', event => showProgress(event.detail.fraction));

  const close = document.createElement('button');
  close.type = 'button';
  close.className = 'scene-guide-close';
  close.textContent = 'Dismiss';
  close.setAttribute('aria-label', 'Dismiss scene guide');
  close.addEventListener('click', () => {
    dismissed = true;
    try { localStorage.setItem(dismissalKey, 'yes'); } catch { /* Keep this visit dismissed. */ }
    const restoreFocus = guide.contains(document.activeElement);
    window.removeEventListener('resize', positionGuide);
    guide.remove();
    if (restoreFocus) controls.querySelector('button')?.focus({ preventScroll: true });
  });

  guide.append(title, description, progress, close);
  controls.after(guide);
}

if (document.readyState === 'loading') {
  document.addEventListener('DOMContentLoaded', mountGuide, { once: true });
} else {
  mountGuide();
}
