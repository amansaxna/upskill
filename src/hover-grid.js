(function () {
  var canvas = document.getElementById('hover-crosshair-grid');
  if (!canvas || !canvas.getContext) return;
  var ctx = canvas.getContext('2d');
  var dpr = Math.min(window.devicePixelRatio || 1, 2);
  var width = 0;
  var height = 0;
  var spacing = 24;
  var pointer = { x: -9999, y: -9999, active: false };
  var smooth = { x: 0, y: 0, strength: 0 };
  var rafId = null;
  var reducedMotion = window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  function resize() {
    width = window.innerWidth || 1280;
    height = window.innerHeight || 900;
    canvas.width = Math.floor(width * dpr);
    canvas.height = Math.floor(height * dpr);
    canvas.style.width = width + 'px';
    canvas.style.height = height + 'px';
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    if (!pointer.active) { smooth.x = width * 0.72; smooth.y = height * 0.34; }
    draw();
  }

  function draw() {
    ctx.clearRect(0, 0, width, height);
    var cols = Math.ceil(width / spacing) + 1;
    var rows = Math.ceil(height / spacing) + 1;
    var f1x = width * 0.74, f1y = height * 0.30;
    var f2x = width * 0.18, f2y = height * 0.68;
    for (var r = 0; r < rows; r++) for (var c = 0; c < cols; c++) {
      var x = c * spacing, y = r * spacing;
      var d1 = Math.hypot(x - f1x, y - f1y), d2 = Math.hypot(x - f2x, y - f2y);
      var ambient = Math.max(Math.max(0, 1 - d1 / 280) * 0.42, Math.max(0, 1 - d2 / 240) * 0.34);
      var hoverGlow = smooth.strength > 0.01 ? Math.max(0, 1 - Math.hypot(x - smooth.x, y - smooth.y) / 210) * 0.58 * smooth.strength : 0;
      var alpha = Math.min(0.65, 0.04 + ambient + hoverGlow);
      if (alpha <= 0.045) continue;
      var arm = 2.6 + hoverGlow * 1.4;
      ctx.strokeStyle = 'rgba(20, 21, 24, ' + (alpha * 0.48).toFixed(3) + ')';
      ctx.lineWidth = 1;
      ctx.beginPath(); ctx.moveTo(x - arm, y); ctx.lineTo(x + arm, y); ctx.moveTo(x, y - arm); ctx.lineTo(x, y + arm); ctx.stroke();
      if (ambient > 0.16 || hoverGlow > 0.12) {
        ctx.strokeStyle = 'rgba(255, 255, 255, ' + Math.min(0.85, (ambient + hoverGlow) * 0.95).toFixed(3) + ')';
        ctx.beginPath(); ctx.moveTo(x - arm * 0.85, y - 0.5); ctx.lineTo(x + arm * 0.85, y - 0.5); ctx.moveTo(x - 0.5, y - arm * 0.85); ctx.lineTo(x - 0.5, y + arm * 0.85); ctx.stroke();
      }
    }
  }

  function tick() {
    smooth.strength += ((pointer.active ? 1 : 0) - smooth.strength) * 0.14;
    if (pointer.active) { smooth.x += (pointer.x - smooth.x) * 0.22; smooth.y += (pointer.y - smooth.y) * 0.22; }
    draw();
    if (pointer.active || smooth.strength > 0.01) rafId = requestAnimationFrame(tick); else rafId = null;
  }

  window.addEventListener('resize', resize);
  if (!reducedMotion) {
    window.addEventListener('mousemove', function (e) { pointer.x = e.clientX; pointer.y = e.clientY; pointer.active = true; if (!rafId) rafId = requestAnimationFrame(tick); }, { passive: true });
    document.addEventListener('mouseleave', function () { pointer.active = false; if (!rafId) rafId = requestAnimationFrame(tick); });
  }
  resize();
}());
