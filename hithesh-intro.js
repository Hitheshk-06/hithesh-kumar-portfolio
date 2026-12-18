/*
 * Portfolio intro. Load this file once with a deferred script.
 * The timed line indicates intro playback, not network progress.
 */
(() => {
  'use strict';

  function createArtwork(canvas, light) {
    const ctx = canvas.getContext('2d');
    if (!ctx) return null;

    const TAU = 2 * Math.PI;
    const {sin, cos, min, max} = Math;
    const clamp = x => max(0, min(1, x));
    const ease = x => x * x * (3 - 2 * x);
    const palette = light ? {
      paper: '#f7f9fc', glow: '#e3f3f6', ink: '#283c52', rail: '#cbd9e3',
      colors: ['#3349b9', '#2769b4', '#166c85', '#008978', '#117b7b']
    } : {
      paper: '#080d15', glow: '#0f2331', ink: '#d5e4ef', rail: '#263848',
      colors: ['#6481eb', '#89bcff', '#cef8fc', '#65eedc', '#23bbaa']
    };
    const points = Array.from({length: 97}, (_, i) => {
      const a = i * TAU / 96;
      return [cos(2*a), sin(2*a), cos(3*a), sin(3*a)];
    });
    const count = 18;
    let width, height, ratio, radius, centerY, field, stroke, label, tracking;

    function resize(w, h, pixelRatio) {
      width = max(1, w);
      height = max(1, h);
      ratio = min(2, pixelRatio || 1, Math.sqrt(3000000 / (width * height)));
      canvas.width = Math.round(width * ratio);
      canvas.height = Math.round(height * ratio);
      ctx.setTransform(ratio, 0, 0, ratio, 0, 0);
      radius = min(116, width * .173, height * .219);
      centerY = height / 2 - min(29, height * .078);
      field = ctx.createRadialGradient(0, 0, 0, 0, 0, radius * 2.6);
      field.addColorStop(0, palette.glow);
      field.addColorStop(1, palette.paper);
      stroke = ctx.createLinearGradient(-radius, -radius * .4, radius, radius * .38);
      palette.colors.forEach((color, i) => stroke.addColorStop(i / 4, color));
      const size = max(12, min(14, radius * .15));
      ctx.font = '500 ' + size + 'px "Segoe UI", Arial, "Liberation Sans", sans-serif';
      ctx.textBaseline = 'middle';
      tracking = size * .23;
      label = [...'R HITHESH KUMAR'].map(char => [char, ctx.measureText(char).width]);
    }

    function draw(fraction) {
      const p = clamp(fraction);
      const enter = 1 - (1 - clamp(p / .26)) ** 3;
      const exit = ease(clamp((p - .82) / .18));
      const travel = ease(clamp(p / .82));
      const phase = -.38 + 2.25 * p;
      const phaseCos = cos(phase), phaseSin = sin(phase);
      const r = radius * (.89 + .11 * enter + .055 * exit);

      ctx.save();
      ctx.translate(width / 2, centerY);
      ctx.fillStyle = field;
      ctx.fillRect(-width / 2 - 1, -centerY - 1, width + 2, height + 2);
      ctx.save();
      ctx.rotate(-1.10 + 1.28 * travel);
      ctx.strokeStyle = stroke;
      ctx.lineWidth = max(.65, radius / 112);
      ctx.lineJoin = 'round';

      // Each filament is a closed curve on the same rotating torus.
      for (let j = 0; j < count; j++) {
        const u = j / (count - 1);
        const a = phase + u * 3.2;
        const ca = cos(a), sa = sin(a);
        const highlight = Math.exp(-(((u - travel) * 6) ** 2));
        ctx.globalAlpha = (.18 + .40 * enter) * (.61 + .39 * cos(u * 5 + phase))
                        + .34 * highlight;
        ctx.beginPath();
        for (const [x, y, c, s] of points) {
          const bend = .68 + .275 * (c * ca - s * sa);
          const depth = .265 * (s * ca + c * sa);
          ctx.lineTo(r * (bend * x + .08 * (s * phaseCos + c * phaseSin)),
                     r * (bend * y * .94 + depth));
        }
        ctx.closePath();
        ctx.stroke();
      }
      ctx.restore();

      const labelY = radius * 1.15 + min(26, height * .065);
      const textWidth = label.reduce((n, item) => n + item[1] + tracking, -tracking);
      ctx.fillStyle = palette.ink;
      ctx.globalAlpha = (.73 + .27 * enter) * (1 - exit);
      let x = -textWidth / 2;
      for (const [char, advance] of label) {
        ctx.fillText(char, x, labelY + 4 * (1 - enter));
        x += advance + tracking;
      }
      const lineWidth = textWidth * 1.16;
      const lineY = Math.round(labelY + min(20, height * .057));
      ctx.fillStyle = palette.rail;
      ctx.fillRect(-lineWidth / 2, lineY, lineWidth, 1.35);
      ctx.fillStyle = stroke;
      ctx.fillRect(-lineWidth / 2, lineY, lineWidth * travel, 1.35);
      ctx.restore();
      canvas.style.opacity = String(1 - exit);
    }

    return {resize, draw};
  }

  const motion = window.matchMedia('(prefers-reduced-motion: reduce)');
  if (motion.matches || document.hidden || location.hash) return;
  // Skip intro when navigating between internal portfolio pages (only play on fresh entry or reload)
  try {
    const nav = performance.getEntriesByType && performance.getEntriesByType('navigation')[0];
    const isReload = nav ? nav.type === 'reload' : false;
    const sameOriginRef = document.referrer && new URL(document.referrer).origin === location.origin;
    if (sameOriginRef && !isReload) return;
  } catch {}

  function play() {
    if (document.hidden || document.querySelector('[data-hithesh-intro]')) return;
    const html = document.documentElement;
    const light = html.dataset.theme === 'light';
    const canvas = document.createElement('canvas');
    canvas.setAttribute('data-hithesh-intro', '');
    canvas.setAttribute('aria-hidden', 'true');
    Object.assign(canvas.style, {
      position: 'fixed', inset: '0', width: '100%', height: '100%', display: 'block',
      maxWidth: 'none', maxHeight: 'none', zIndex: '2147483646', pointerEvents: 'none'
    });
    const art = createArtwork(canvas, light);
    if (!art) return;
    const duration = 3000;
    const skipEvents = ['keydown', 'pointerdown', 'wheel', 'touchstart', 'pagehide'];
    let start, frame, timer, dirty = false, ended = false, previous = -100;
    function markDirty() { dirty = true; }
    function resize() {
      art.resize(window.innerWidth, window.innerHeight, window.devicePixelRatio);
      dirty = false;
    }
    function finish() {
      if (ended) return;
      ended = true;
      clearTimeout(timer);
      cancelAnimationFrame(frame);
      canvas.remove();
      for (const name of skipEvents) window.removeEventListener(name, finish, true);
      document.removeEventListener('visibilitychange', finish);
      window.removeEventListener('resize', markDirty);
      motion.removeEventListener?.('change', finish);
    }
    function tick(now) {
      if (ended) return;
      if (start === undefined) start = now;
      const elapsed = Math.max(0, now - start);
      if (elapsed >= duration) { finish(); return; }
      try {
        if (dirty) resize();
        art.draw(elapsed / duration);
        frame = requestAnimationFrame(tick);
      } catch { finish(); }
    }
    try {
      resize();
      art.draw(0);
      (document.body || document.documentElement).appendChild(canvas);
      timer = setTimeout(finish, duration + 200);
      for (const name of skipEvents) window.addEventListener(name, finish, {capture:true, passive:true});
      document.addEventListener('visibilitychange', finish);
      window.addEventListener('resize', markDirty);
      motion.addEventListener?.('change', finish);
      start = undefined;
      frame = requestAnimationFrame(tick);
    } catch { finish(); }
  }
  play();
})();
