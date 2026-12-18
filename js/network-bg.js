/**
 * ============================================================================
 * CYBERSECURITY NETWORK PARTICLE BACKGROUND (js/network-bg.js)
 * ============================================================================
 * Matches RHK-Portfolio's #090b0d + Acid-Lime (#d4ff3f) & Teal (#65eedc)
 * palette in Dark Mode, and #f7f9f6 + muted teal in Light Mode.
 * ============================================================================
 */
(() => {
  'use strict';
  const prefersReducedMotion =
    window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  const canvas = document.createElement('canvas');
  canvas.id = 'cyber-network-bg';
  canvas.setAttribute('aria-hidden', 'true');
  canvas.style.cssText =
    'position:fixed;inset:0;width:100%;height:100%;z-index:0;pointer-events:none;transition:background-color 300ms ease;';
  document.body.prepend(canvas);

  const ctx = canvas.getContext('2d');
  if (!ctx) return;

  let width = 0, height = 0, particles = [], pulses = [], rafId = null, isPaused = false;
  let scrollY = window.scrollY || 0;
  const mouse = { x: null, y: null, radius: 150 };

  function isDarkMode() {
    return document.documentElement.dataset.theme !== 'light';
  }

  function updateThemeColors() {
    canvas.style.backgroundColor = isDarkMode() ? '#090b0d' : '#F5F0E8';
  }

  function createParticles() {
    const isMobile = width < 768;
    const count = isMobile ? 32 : 76;
    particles = [];

    const darkPalette = [
      { r: 212, g: 255, b: 63 },  // acid-lime (#d4ff3f)
      { r: 101, g: 238, b: 220 }, // teal (#65eedc)
      { r: 163, g: 230, b: 53 },  // soft lime
    ];
    const lightPalette = [
      { r: 29, g: 78, b: 216 },   // cobalt blue
      { r: 194, g: 65, b: 12 },   // warm terracotta
      { r: 120, g: 113, b: 108 }, // warm stone
    ];

    for (let i = 0; i < count; i++) {
      const depth = 0.4 + Math.random() * 0.6;
      const color = (isDarkMode() ? darkPalette : lightPalette)[i % 3];
      particles.push({
        x: Math.random() * width,
        y: Math.random() * height,
        vx: (Math.random() - 0.5) * 0.30 * depth,
        vy: (Math.random() - 0.5) * 0.30 * depth,
        size: (1.7 + Math.random() * 2.1) * depth,
        alpha: (isDarkMode() ? 0.38 + Math.random() * 0.45 : 0.45 + Math.random() * 0.35) * depth,
        depth,
        color,
      });
    }
  }

  function resize() {
    width = window.innerWidth;
    height = window.innerHeight;
    const dpr = Math.min(window.devicePixelRatio || 1, 2);
    canvas.width = width * dpr;
    canvas.height = height * dpr;
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    createParticles();
  }

  function maybeSpawnPulse(a, b) {
    if (pulses.length < 6 && Math.random() < 0.0014) {
      pulses.push({ ax: a.x, ay: a.y, bx: b.x, by: b.y, t: 0, speed: 0.015 + Math.random() * 0.014 });
    }
  }

  function draw() {
    if (isPaused) return;
    ctx.clearRect(0, 0, width, height);

    const dark = isDarkMode();
    const maxDist = width < 768 ? 130 : 175;
    const parallaxOffset = scrollY * 0.06;

    for (let i = 0; i < particles.length; i++) {
      const p = particles[i];
      if (!prefersReducedMotion) {
        p.x += p.vx;
        p.y += p.vy;
        if (p.x < 0 || p.x > width) p.vx *= -1;
        if (p.y < 0 || p.y > height) p.vy *= -1;

        if (mouse.x !== null && mouse.y !== null) {
          const dx = p.x - mouse.x;
          const dy = p.y - mouse.y;
          const dist = Math.sqrt(dx * dx + dy * dy);
          if (dist < mouse.radius && dist > 0) {
            const force = ((mouse.radius - dist) / mouse.radius) * 0.35;
            p.x += (dx / dist) * force;
            p.y += (dy / dist) * force;
          }
        }
      }

      const py = ((p.y - parallaxOffset * p.depth) % height + height) % height;
      const { r, g, b } = p.color;

      ctx.beginPath();
      ctx.arc(p.x, py, p.size, 0, Math.PI * 2);
      ctx.fillStyle = `rgba(${r}, ${g}, ${b}, ${p.alpha})`;
      if (dark) {
        ctx.shadowBlur = 10 * p.depth;
        ctx.shadowColor = `rgba(${r}, ${g}, ${b}, 0.7)`;
      } else {
        ctx.shadowBlur = 0;
      }
      ctx.fill();
      ctx.shadowBlur = 0;

      for (let j = i + 1; j < particles.length; j++) {
        const q = particles[j];
        const qy = ((q.y - parallaxOffset * q.depth) % height + height) % height;
        const dx = p.x - q.x;
        const dy = py - qy;
        const dist = Math.sqrt(dx * dx + dy * dy);

        if (dist < maxDist) {
          const lineAlpha = (1 - dist / maxDist) * (dark ? 0.24 : 0.22);
          ctx.beginPath();
          ctx.moveTo(p.x, py);
          ctx.lineTo(q.x, qy);
          ctx.strokeStyle = dark
            ? `rgba(212, 255, 63, ${lineAlpha})`
            : `rgba(15, 118, 110, ${lineAlpha})`;
          ctx.lineWidth = 0.9;
          ctx.stroke();

          if (!prefersReducedMotion) maybeSpawnPulse({ x: p.x, y: py }, { x: q.x, y: qy });
        }
      }
    }

    for (let k = pulses.length - 1; k >= 0; k--) {
      const pulse = pulses[k];
      pulse.t += pulse.speed;
      if (pulse.t >= 1) { pulses.splice(k, 1); continue; }
      const px = pulse.ax + (pulse.bx - pulse.ax) * pulse.t;
      const py = pulse.ay + (pulse.by - pulse.ay) * pulse.t;
      ctx.beginPath();
      ctx.arc(px, py, 2.2, 0, Math.PI * 2);
      ctx.fillStyle = dark ? 'rgba(212, 255, 63, 0.95)' : 'rgba(15, 118, 110, 0.85)';
      ctx.fill();
    }

    if (!prefersReducedMotion) rafId = requestAnimationFrame(draw);
  }

  window.addEventListener('resize', resize);
  window.addEventListener('scroll', () => { scrollY = window.scrollY || 0; }, { passive: true });
  window.addEventListener('mousemove', (e) => { mouse.x = e.clientX; mouse.y = e.clientY; });
  window.addEventListener('mouseleave', () => { mouse.x = null; mouse.y = null; });

  document.addEventListener('visibilitychange', () => {
    if (document.hidden) { isPaused = true; if (rafId) cancelAnimationFrame(rafId); }
    else { isPaused = false; if (!prefersReducedMotion) rafId = requestAnimationFrame(draw); }
  });

  const themeObserver = new MutationObserver(() => {
    updateThemeColors();
    createParticles();
    if (prefersReducedMotion) draw();
  });
  themeObserver.observe(document.documentElement, { attributes: true, attributeFilter: ['data-theme'] });

  updateThemeColors();
  resize();
  draw();
})();
