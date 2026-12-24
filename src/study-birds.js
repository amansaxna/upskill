// Optional Three.js birds. SVG silhouettes remain available if WebGL fails.
import * as THREE from './vendor/three.module.min.js';

export function mountBirds(host) {
  const canvasHost = document.getElementById('bird-canvas');
  if (!canvasHost) return;
  const renderer = new THREE.WebGLRenderer({ alpha: true, antialias: true });
  renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 1.5));
  canvasHost.append(renderer.domElement);
  const scene = new THREE.Scene();
  const camera = new THREE.OrthographicCamera(-1, 1, 1, -1, 0.1, 20);
  camera.position.z = 5;
  const color = getComputedStyle(document.documentElement).getPropertyValue('--forest-bird').trim();
  const material = new THREE.MeshBasicMaterial({ color, side: THREE.DoubleSide, transparent: true, opacity: .85 });
  const wingShape = new THREE.Shape();
  wingShape.moveTo(0, .02);
  wingShape.quadraticCurveTo(.38, .4, .85, .18);
  wingShape.quadraticCurveTo(.43, .18, .06, -.09);
  wingShape.lineTo(0, .02);
  const wingGeometry = new THREE.ShapeGeometry(wingShape, 12);
  const bodyGeometry = new THREE.CircleGeometry(1, 16);
  const positions = [[.035,.16],[.94,.32],[.035,.43],[.87,.18]];
  const birds = positions.map((position, index) => {
    const root = new THREE.Group();
    const right = new THREE.Mesh(wingGeometry, material);
    const left = new THREE.Mesh(wingGeometry, material);
    left.scale.x = -1;
    root.add(right, left);
    const body = new THREE.Mesh(bodyGeometry, material);
    body.scale.set(.085, .17, 1);
    body.position.y = -.035;
    root.add(body);
    root.scale.setScalar(index % 2 ? .062 : .075);
    scene.add(root);
    return { root, right, left, position };
  });
  let frame = 0;
  let elapsed = 0;
  let last = 0;
  let aspect = 1;
  function render(time) {
    frame = 0;
    if (last && !host.classList.contains('is-paused') && !document.hidden) elapsed += Math.min(time - last, 50);
    last = time;
    const count = Number(host.dataset.birds || 0);
    birds.forEach(({root, right, left, position}, i) => {
      root.visible = i < count;
      if (!root.visible) return;
      const t = elapsed * .001 + i * 1.7;
      const flap = Math.sin(t * 5) * .48;
      right.rotation.z = flap;
      left.rotation.z = -flap;
      right.rotation.y = Math.cos(t * 5) * .17;
      left.rotation.y = -Math.cos(t * 5) * .17;
      root.position.set((position[0] * 2 - 1) * aspect + Math.sin(t * .45) * .035,
        1 - position[1] * 2 + Math.cos(t * .6) * .025, 0);
    });
    renderer.render(scene, camera);
    if (count && !host.classList.contains('is-paused') && !document.hidden) frame = requestAnimationFrame(render);
  }
  function refresh() {
    if (frame) cancelAnimationFrame(frame);
    frame = 0;
    last = 0;
    render(performance.now());
  }
  function resize() {
    const width = Math.max(1, host.clientWidth);
    const height = Math.max(1, host.clientHeight);
    aspect = width / height;
    camera.left = -aspect;
    camera.right = aspect;
    camera.updateProjectionMatrix();
    renderer.setSize(width, height, false);
    refresh();
  }
  const observer = new MutationObserver(refresh);
  observer.observe(host, { attributes: true, attributeFilter: ['data-birds', 'class'] });
  const sizeObserver = new ResizeObserver(resize);
  sizeObserver.observe(host);
  document.addEventListener('visibilitychange', refresh);
  renderer.domElement.addEventListener('webglcontextlost', () => {
    if (frame) cancelAnimationFrame(frame);
    host.classList.remove('has-webgl-birds');
    observer.disconnect();
    sizeObserver.disconnect();
    document.removeEventListener('visibilitychange', refresh);
  });
  host.classList.add('has-webgl-birds');
  resize();
  window.addEventListener('pagehide', event => {
    if (event.persisted) return;
    if (frame) cancelAnimationFrame(frame);
    observer.disconnect();
    sizeObserver.disconnect();
    document.removeEventListener('visibilitychange', refresh);
    wingGeometry.dispose();
    bodyGeometry.dispose();
    material.dispose();
    renderer.dispose();
  }, { once: true });
}
