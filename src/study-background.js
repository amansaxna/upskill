// The sunrise reflects recorded stages. Previewing never changes progress.
const scene = document.querySelector('.study-atmosphere');
const toggle = document.getElementById('background-motion');
const night = document.getElementById('scene-night');
const morning = document.getElementById('scene-morning');
const preference = window.matchMedia('(prefers-reduced-motion: reduce)');
const meter = document.getElementById('stage-progress');
// The page is static HTML; load the companion sheet relative to this module.
if (scene) {
  const depthStyle = document.createElement('link');
  depthStyle.rel = 'stylesheet';
  depthStyle.href = new URL('./study-depth.css?v=descent-2', import.meta.url).href;
  document.head.append(depthStyle);
}
let paused = preference.matches;
let progress = Math.min(1, Math.max(0, Number(meter?.getAttribute('aria-valuenow') || 0) /
  Number(meter?.getAttribute('aria-valuemax') || 10)));
let previewing = false;
let sceneTarget = progress;
let currentDaylight = progress;
let frame = 0;
let depthFrame = 0;
let birdsLoading = false;

function setControl(button, icon, name, tooltip, pressed) {
  if (!button) return;
  button.textContent = tooltip;
  button.dataset.icon = icon;
  button.dataset.tooltip = tooltip;
  button.setAttribute('aria-label', name);
  button.setAttribute('aria-pressed', String(pressed));
}

function updateSceneControls() {
  night?.setAttribute('aria-pressed', String(sceneTarget === 0));
  morning?.setAttribute('aria-pressed', String(sceneTarget === 1));
}

function loadBirds() {
  if (!scene || preference.matches || birdsLoading) return;
  birdsLoading = true;
  import('./study-birds.js?v=depth-9').then(({ mountBirds }) => {
    if (preference.matches) { birdsLoading = false; return; }
    mountBirds(scene);
  }).catch(() => { birdsLoading = false; });
}

function updateDepth() {
  depthFrame = 0;
  if (!scene || paused || preference.matches || document.hidden) return;
  const range = document.documentElement.scrollHeight - window.innerHeight;
  const fraction = range > 0 ? Math.min(1, Math.max(0, window.scrollY / range)) : 0;
  // Spend most of the first viewport's travel early; retain travel across the page.
  const early = 1 - Math.exp(-Math.max(0, window.scrollY) / Math.max(1, window.innerHeight * .65));
  const descent = range > 0 ? .65 * early + .35 * fraction : 0;
  scene.style.setProperty('--forest-scroll', String(descent));
}

function queueDepth() {
  if (scene && !paused && !preference.matches && !document.hidden && !depthFrame) {
    depthFrame = requestAnimationFrame(updateDepth);
  }
}

function daylight(value) {
  currentDaylight = value;
  scene?.style.setProperty('--daylight', String(value));
  const birds = String(Math.min(4, Math.floor((value + 0.00001) * 5)));
  if (scene && scene.dataset.birds !== birds) scene.dataset.birds = birds;
}

function updateMotion() {
  scene?.classList.toggle('is-paused', paused);
  if (paused || preference.matches) {
    if (frame) cancelAnimationFrame(frame);
    frame = 0;
    if (previewing) daylight(sceneTarget);
    if (depthFrame) cancelAnimationFrame(depthFrame);
    depthFrame = 0;
    if (preference.matches) scene?.style.removeProperty('--forest-scroll');
  } else queueDepth();
  if (!toggle) return;
  setControl(toggle, paused && !preference.matches ? 'play' : 'pause', 'Pause background motion',
    preference.matches ? 'Background motion disabled by reduced motion preference'
      : paused ? 'Resume background' : 'Pause background', paused);
  toggle.setAttribute('aria-disabled', String(preference.matches));
}

function animateDaylight(target) {
  if (frame) cancelAnimationFrame(frame);
  frame = 0;
  if (paused || preference.matches) { daylight(target); return; }
  const initial = currentDaylight;
  let start;
  function step(time) {
    if (start === undefined) start = time;
    const t = Math.min(1, (time - start) / 3500);
    const eased = t * t * (3 - 2 * t);
    daylight(initial + (target - initial) * eased);
    frame = t < 1 ? requestAnimationFrame(step) : 0;
  }
  frame = requestAnimationFrame(step);
}

function endPreview() {
  previewing = false;
  sceneTarget = progress;
  updateSceneControls();
  animateDaylight(progress);
}

function selectScene(target) {
  previewing = true;
  sceneTarget = target;
  updateSceneControls();
  animateDaylight(target);
}

toggle?.addEventListener('click', () => {
  if (preference.matches) return;
  paused = !paused;
  updateMotion();
});
night?.addEventListener('click', () => selectScene(0));
morning?.addEventListener('click', () => selectScene(1));
window.addEventListener('bootcamp-progress', event => {
  progress = Math.min(1, Math.max(0, event.detail.fraction));
  endPreview();
});
preference.addEventListener('change', () => {
  paused = preference.matches;
  if (previewing) daylight(sceneTarget);
  updateMotion();
  loadBirds();
});
document.addEventListener('visibilitychange', () => {
  if (document.hidden && frame) {
    cancelAnimationFrame(frame);
    frame = 0;
    daylight(sceneTarget);
  }
});
window.addEventListener('scroll', queueDepth, { passive: true });
window.addEventListener('resize', queueDepth);
window.addEventListener('pageshow', queueDepth);
document.addEventListener('visibilitychange', queueDepth);
daylight(progress);
updateSceneControls();
updateMotion();

// Load the local renderer only when motion is allowed. SVG wings are the fallback.
loadBirds();

// Keep the sunrise in frame on narrow screens while preserving landscape proportions.
const narrow = window.matchMedia('(max-width: 600px)');
const landscape = document.querySelector('.forest-landscape');
function frameLandscape() {
  landscape?.setAttribute('viewBox', narrow.matches ? '750 0 850 900' : '0 0 1600 900');
  // Anchor the descent near the sun in both the cropped and full view.
  scene?.style.setProperty('--horizon-x', narrow.matches ? '47.06%' : '71.875%');
  queueDepth();
}
narrow.addEventListener('change', frameLandscape);
frameLandscape();
