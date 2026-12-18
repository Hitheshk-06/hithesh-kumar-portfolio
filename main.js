// Icons from Lucide, see lucide-license.txt.
const icons = { "sun": "<circle cx=\"12\" cy=\"12\" r=\"4\"/><path d=\"M12 2v2\"/><path d=\"M12 20v2\"/><path d=\"m4.93 4.93 1.41 1.41\"/><path d=\"m17.66 17.66 1.41 1.41\"/><path d=\"M2 12h2\"/><path d=\"M20 12h2\"/><path d=\"m6.34 17.66-1.41 1.41\"/><path d=\"m19.07 4.93-1.41 1.41\"/>", "moon": "<path d=\"M20.985 12.486a9 9 0 1 1-9.473-9.472c.405-.022.617.46.402.803a6 6 0 0 0 8.268 8.268c.344-.215.825-.004.803.401\"/>", "mail": "<path d=\"m22 7-8.991 5.727a2 2 0 0 1-2.009 0L2 7\"/><rect x=\"2\" y=\"4\" width=\"20\" height=\"16\" rx=\"2\"/>", "menu": "<path d=\"M4 5h16\"/><path d=\"M4 12h16\"/><path d=\"M4 19h16\"/>", "x": "<path d=\"M18 6 6 18\"/><path d=\"m6 6 12 12\"/>", "file-text": "<path d=\"M6 22a2 2 0 0 1-2-2V4a2 2 0 0 1 2-2h8a2.4 2.4 0 0 1 1.704.706l3.588 3.588A2.4 2.4 0 0 1 20 8v12a2 2 0 0 1-2 2z\"/><path d=\"M14 2v5a1 1 0 0 0 1 1h5\"/><path d=\"M10 9H8\"/><path d=\"M16 13H8\"/><path d=\"M16 17H8\"/>", "panels-top-left": "<rect width=\"18\" height=\"18\" x=\"3\" y=\"3\" rx=\"2\"/><path d=\"M3 9h18\"/><path d=\"M9 21V9\"/>", "plus": "<path d=\"M5 12h14\"/><path d=\"M12 5v14\"/>", "shapes": "<path d=\"M8.3 10a.7.7 0 0 1-.626-1.079L11.4 3a.7.7 0 0 1 1.198-.043L16.3 8.9a.7.7 0 0 1-.572 1.1Z\"/><rect x=\"3\" y=\"14\" width=\"7\" height=\"7\" rx=\"1\"/><circle cx=\"17.5\" cy=\"17.5\" r=\"3.5\"/>", "shield-check": "<path d=\"M20 13c0 5-3.5 7.5-7.66 8.95a1 1 0 0 1-.67-.01C7.5 20.5 4 18 4 13V6a1 1 0 0 1 1-1c2 0 4.5-1.2 6.24-2.72a1.17 1.17 0 0 1 1.52 0C14.51 3.81 17 5 19 5a1 1 0 0 1 1 1z\"/><path d=\"m9 12 2 2 4-4\"/>", "code-xml": "<path d=\"m18 16 4-4-4-4\"/><path d=\"m6 8-4 4 4 4\"/><path d=\"m14.5 4-5 16\"/>", "graduation-cap": "<path d=\"M21.42 10.922a1 1 0 0 0-.019-1.838L12.83 5.18a2 2 0 0 0-1.66 0L2.6 9.08a1 1 0 0 0 0 1.832l8.57 3.908a2 2 0 0 0 1.66 0z\"/><path d=\"M22 10v6\"/><path d=\"M6 12.5V16a6 3 0 0 0 12 0v-3.5\"/>", "badge-check": "<path d=\"M3.85 8.62a4 4 0 0 1 4.78-4.77 4 4 0 0 1 6.74 0 4 4 0 0 1 4.78 4.78 4 4 0 0 1 0 6.74 4 4 0 0 1-4.77 4.78 4 4 0 0 1-6.75 0 4 4 0 0 1-4.78-4.77 4 4 0 0 1 0-6.76Z\"/><path d=\"m9 12 2 2 4-4\"/>", "copy": "<rect width=\"14\" height=\"14\" x=\"8\" y=\"8\" rx=\"2\" ry=\"2\"/><path d=\"M4 16c-1.1 0-2-.9-2-2V4c0-1.1.9-2 2-2h10c1.1 0 2 .9 2 2\"/>", "check": "<path d=\"M20 6 9 17l-5-5\"/>", "briefcase": "<rect width=\"20\" height=\"14\" x=\"2\" y=\"7\" rx=\"2\" ry=\"2\"/><path d=\"M16 21V5a2 2 0 0 0-2-2h-4a2 2 0 0 0-2 2v16\"/>", "award": "<circle cx=\"12\" cy=\"8\" r=\"6\"/><path d=\"M15.477 12.89 17 22l-5-3-5 3 1.523-9.11\"/>", "map-pin": "<path d=\"M20 10c0 6-8 12-8 12s-8-6-8-12a8 8 0 0 1 16 0Z\"/><circle cx=\"12\" cy=\"10\" r=\"3\"/>", "message-circle": "<path d=\"M7.9 20A9 9 0 1 0 4 16.1L2 22Z\"/>", "linkedin": "<path d=\"M16 8a6 6 0 0 1 6 6v7h-4v-7a2 2 0 0 0-2-2 2 2 0 0 0-2 2v7h-4v-7a6 6 0 0 1 6-6z\"/><rect width=\"4\" height=\"12\" x=\"2\" y=\"9\"/><circle cx=\"4\" cy=\"4\" r=\"2\"/>", "github": "<path d=\"M15 22v-4a4.8 4.8 0 0 0-1-3.5c3 0 6-2 6-5.5.08-1.25-.27-2.48-1-3.5.28-1.15.28-2.35 0-3.5 0 0-1 0-3 1.5-2.64-.5-5.36-.5-8 0C6 2 5 2 5 2c-.3 1.15-.3 2.35 0 3.5A5.403 5.403 0 0 0 4 9c0 3.5 3 5.5 6 5.5-.39.49-.68 1.05-.85 1.65-.17.6-.22 1.23-.15 1.85v4\"/><path d=\"M9 18c-4.51 2-5-2-7-2\"/>" };
(() => {
  'use strict';
  const $ = s => document.querySelector(s);
  const $$ = s => Array.from(document.querySelectorAll(s));
  function icon(container, name) {
    container.innerHTML = '<svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.85" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">' + icons[name] + '</svg>';
  }
  $$('i[data-icon]').forEach(i => icon(i, i.dataset.icon));
  const theme = $('#theme'), html = document.documentElement;
  function sync() {
    const light = html.dataset.theme === 'light';
    theme.setAttribute('aria-label', light ? 'Switch to dark mode' : 'Switch to light mode');
    icon(theme.querySelector('i'), light ? 'moon' : 'sun');
    $('meta[name="theme-color"]').content = light ? '#f7f9f6' : '#090b0d';
  }
  sync();
  theme.onclick = () => {
    html.dataset.theme = html.dataset.theme === 'light' ? 'dark' : 'light';
    try { sessionStorage.setItem('rhk-appearance', html.dataset.theme) } catch { }
    sync();
  };
  const menu = $('#menu'), links = $('#links');
  function showMenu(open) {
    links.classList.toggle('shown', open);
    menu.setAttribute('aria-expanded', String(open));
    menu.setAttribute('aria-label', open ? 'Close menu' : 'Open menu');
    icon(menu.querySelector('i'), open ? 'x' : 'menu');
  }
  menu.onclick = e => {
    e.stopPropagation();
    const open = !links.classList.contains('shown');
    showMenu(open);
    if (open && e.detail === 0) links.querySelector('a').focus();
  };
  document.addEventListener('click', e => { if (!menu.contains(e.target) && links.classList.contains('shown')) showMenu(false) });
  document.addEventListener('keydown', e => { if (e.key === 'Escape' && links.classList.contains('shown')) { showMenu(false); menu.focus() } });
  document.addEventListener('focusin', e => { if (links.classList.contains('shown') && !links.contains(e.target) && !menu.contains(e.target)) showMenu(false) });
  const navLinks = $$('#links a[href^="#"]');
  const sections = navLinks.map(el => $(el.getAttribute('href'))).filter(Boolean);
  function activeNav() {
    if (!sections.length) return;
    const last = window.innerHeight + window.scrollY >= html.scrollHeight - 3;
    let index = last ? sections.length - 1 : 0;
    if (!last) sections.forEach((el, i) => { if (el.getBoundingClientRect().top <= window.innerHeight * .34) index = i });
    navLinks.forEach((a, i) => { if (i === index) a.setAttribute('aria-current', 'location'); else a.removeAttribute('aria-current') });
  }
  activeNav();
  window.addEventListener('scroll', activeNav, { passive: true });
  window.addEventListener('resize', activeNav);
  $$('.filters button').forEach(button => button.onclick = () => {
    $$('.filters button').forEach(b => b.setAttribute('aria-pressed', String(b === button)));
    const filter = button.dataset.filter;
    $$('.project').forEach(el => el.hidden = filter !== 'all' && el.dataset.kind !== filter);
    const n = $$('.project:not([hidden])').length;
    $('#filter-note').textContent = n + ' project' + (n === 1 ? '' : 's') + ' shown';
  });
  const content = {
    aegis: {
      subject: 'Application security', title: 'AegisScan',
      intro: 'A reviewer needs to know where a potential problem appears and how to verify it. AegisScan puts the source location, severity and suggested fix together so a person can decide what to change.',
      label: 'Review a finding',
      examples: [
        ['Credentials', 'Possible hardcoded credential', 'The example configuration includes a masked value. Check whether it is an active secret, move it to secure storage and rotate it if exposed.'],
        ['Dependencies', 'Package review pending', 'An advisory lookup was unavailable for this package. The report keeps it marked as unverified until a reviewer can check it.'],
        ['Database', 'Review the query builder', 'The example uses a string to construct a database query. A reviewer can verify where the values come from and switch to parameter binding.']
      ],
      build: 'The FastAPI backend uses Python syntax trees and JavaScript pattern checks to flag code for review. The React dashboard groups results by severity and can export PDF or JSON reports. Static checks can miss issues that span multiple files.',
      stack: ['Python', 'FastAPI', 'React', 'SQLite']
    },
    study: {
      subject: 'Education', title: 'StudyHive',
      intro: 'A classmate looking for one topic should be able to find it without scrolling through a semester of shared messages. StudyHive organises student uploads in one searchable library.',
      label: 'Browse by topic',
      examples: [
        ['Networking', 'Subnetting worksheet', 'Practice problems on choosing a subnet mask and assigning host ranges. Filed under Networking and IPv4.'],
        ['Algorithms', 'Sliding window notes', 'A walkthrough of a running sum, with a worked array example. Filed under Algorithms and Arrays.'],
        ['Theory', 'Pushdown automata', 'A diagram and a step-by-step stack trace. Filed under Theory of Computation and Automata.']
      ],
      build: 'Students sign in, upload a resource and give it searchable tags. React handles the resource view. The backend supports file uploads, downloads and topic-based discovery.',
      stack: ['React', 'Node.js', 'Python', 'Gemini API']
    },
    dine: {
      subject: 'Commerce', title: 'DineDash',
      intro: 'Customers need to follow their orders, while restaurant staff need to update them. DineDash separates those tasks with role-based access and keeps them tied to the same order.',
      label: 'View an order by role',
      examples: [
        ['Customer', 'Order #1042 · Preparing', 'The customer can check the total of ₹320, see the payment method and follow the status of their own order.'],
        ['Admin', 'Order #1042 · Kitchen queue', 'The restaurant can update the order status and check the payment record. The customer sees the new status when it changes.']
      ],
      build: 'The Node.js and Express backend uses a normalised MySQL database with separate records for users, items and orders. The app includes a digital wallet and an admin view for order and revenue analytics.',
      stack: ['Node.js', 'Express', 'MySQL', 'Tailwind CSS']
    }
  };
  const dialog = $('#case'), choices = $('#sample-choices'), detail = $('#sample-detail');
  function textEl(tag, str) { const node = document.createElement(tag); node.textContent = str; return node }
  $$('.open-case').forEach(btn => btn.onclick = () => {
    const data = content[btn.dataset.case];
    $('#case-subject').textContent = data.subject;
    $('#case-title').textContent = data.title;
    $('#case-body').textContent = data.intro;
    $('#sample-title').textContent = data.label;
    $('#case-build').textContent = data.build;
    $('#case-tools').replaceChildren(...data.stack.map(t => textEl('span', t)));
    const buttons = data.examples.map(([label, title, text]) => {
      const b = textEl('button', label); b.type = 'button';
      b.onclick = () => {
        buttons.forEach(opt => opt.setAttribute('aria-pressed', String(opt === b)));
        detail.replaceChildren(textEl('strong', title), textEl('p', text));
      };
      return b;
    });
    choices.replaceChildren(...buttons); buttons[0].click();
    dialog.showModal(); dialog.scrollTop = 0;
    $('#close').focus({ preventScroll: true });
  });
  $('#close').onclick = () => dialog.close();
  dialog.addEventListener('click', e => {
    const b = dialog.getBoundingClientRect();
    if (e.clientX < b.left || e.clientX > b.right || e.clientY < b.top || e.clientY > b.bottom) dialog.close();
  });
  let timer;
  if ($('#copy')) $('#copy').onclick = async () => {
    const address = $('#email').textContent;
    let success = false;
    try { await navigator.clipboard.writeText(address); success = true } catch {
      const range = document.createRange(); range.selectNodeContents($('#email'));
      const sel = getSelection(); sel.removeAllRanges(); sel.addRange(range);
      try { success = document.execCommand('copy') } catch { }
      if (success) sel.removeAllRanges();
    }
    $('#copied').textContent = success ? 'Email copied' : 'Email selected. Use your device’s copy command.';
    if (success) icon($('#copy i'), 'check');
    clearTimeout(timer); timer = setTimeout(() => { icon($('#copy i'), 'copy'); $('#copied').textContent = '' }, 3200);
  };
})();

// Continuous Scroll-Driven Reveal + Active Nav Spy
(() => {
  const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  const cards = Array.from(document.querySelectorAll('.project, .arch-card, #experience article, #hackathons article, #focus article, .credential, .edu, #contact a, #contact form'));
  const navLinks = Array.from(document.querySelectorAll('#links a[href^="#"]'));
  const sections = navLinks.map(a => document.querySelector(a.getAttribute('href'))).filter(Boolean);

  if (reduced) return;

  let ticking = false;
  function onScroll() {
    if (ticking) return;
    ticking = true;
    requestAnimationFrame(() => {
      const vh = window.innerHeight || 800;

      // Continuous scroll-linked entrance + glowing border light-up in view
      cards.forEach((el) => {
        const rect = el.getBoundingClientRect();
        const inFocus = rect.top < vh * 0.82 && rect.bottom > vh * 0.18;
        el.classList.toggle('scroll-lit', inFocus);
        if (el.matches(':hover')) return;
        // Progress 0 when top is at 98% of viewport, 1 when top reaches 68% of viewport
        const raw = (vh * 0.98 - rect.top) / (vh * 0.30);
        const p = Math.max(0, Math.min(1, raw));
        const eased = 1 - Math.pow(1 - p, 3);
        el.style.opacity = String(0.12 + 0.88 * eased);
        el.style.transform = `translateY(${((1 - eased) * 42).toFixed(1)}px) scale(${(0.93 + 0.07 * eased).toFixed(3)})`;
      });

      // Active Nav Spy
      const scrollMid = window.scrollY + vh * 0.35;
      let activeId = sections[0]?.id || 'home';
      sections.forEach((sec) => {
        if (sec.offsetTop <= scrollMid) activeId = sec.id;
      });
      navLinks.forEach((a) => {
        if (a.getAttribute('href') === '#' + activeId) a.setAttribute('aria-current', 'location');
        else a.removeAttribute('aria-current');
      });

      ticking = false;
    });
  }

  window.addEventListener('scroll', onScroll, { passive: true });
  window.addEventListener('resize', onScroll, { passive: true });
  onScroll();
})();

// Top scroll progress bar
(() => {
  const bar = document.createElement('div');
  bar.id = 'scroll-progress';
  bar.setAttribute('aria-hidden', 'true');
  document.body.appendChild(bar);
  window.addEventListener('scroll', () => {
    const top = window.scrollY || document.documentElement.scrollTop;
    const max = document.documentElement.scrollHeight - window.innerHeight;
    bar.style.width = (max > 0 ? Math.min(100, (top / max) * 100) : 0) + '%';
  }, { passive: true });
})();

// Contact form status feedback (submits natively to FormSubmit in a new tab)
(() => {
  const form = document.getElementById('contact-form');
  const status = document.getElementById('contact-status');
  if (!form || !status) return;
  form.addEventListener('submit', () => {
    status.textContent = 'Sending...';
    setTimeout(() => {
      status.textContent = 'Message sent successfully.';
      form.reset();
    }, 600);
  });
})();

// 3D Card Tilt + Cursor Glow + Heading Scramble + Globe Scroll Parallax
(() => {
  if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;

  // 1. Interactive 3D Tilt & Cursor Glow on cards
  document.querySelectorAll('.project, .arch-card, #experience article, #hackathons article, #focus article, .credential, .edu, #contact a, #contact form').forEach((card) => {
    card.classList.add('tilt-card');
    card.addEventListener('mousemove', (e) => {
      const r = card.getBoundingClientRect();
      const x = e.clientX - r.left;
      const y = e.clientY - r.top;
      const rx = ((y / r.height) - 0.5) * -6;
      const ry = ((x / r.width) - 0.5) * 6;
      card.style.setProperty('--mx', x + 'px');
      card.style.setProperty('--my', y + 'px');
      card.style.transform = 'perspective(900px) rotateX(' + rx + 'deg) rotateY(' + ry + 'deg) translateY(-4px)';
    });
    card.addEventListener('mouseleave', () => {
      card.style.transform = '';
    });
  });

  // 2. Cyber Text Scramble on Section Headings (preserves <br> and <span> tags)
  const CHARS = 'ABCDEFGHIJKLMNOPQRSTUVWXYZ0123456789#$%&*';
  function scrambleTextNode(node) {
    const orig = node.nodeValue;
    if (!orig || !orig.trim()) return;
    let step = 0;
    const id = setInterval(() => {
      node.nodeValue = orig.split('').map((ch, idx) => {
        if (ch === ' ' || ch === '\n' || ch === '\t') return ch;
        if (idx < step) return orig[idx];
        return CHARS[Math.floor(Math.random() * CHARS.length)];
      }).join('');
      if (step >= orig.length) { clearInterval(id); node.nodeValue = orig; }
      step += Math.max(1, orig.length / 16);
    }, 26);
  }
  function scrambleHeading(el) {
    if (el.dataset.scrambled) return;
    el.dataset.scrambled = '1';
    const walker = document.createTreeWalker(el, NodeFilter.SHOW_TEXT, null);
    const nodes = [];
    let n;
    while ((n = walker.nextNode())) nodes.push(n);
    nodes.forEach(scrambleTextNode);
  }
  if ('IntersectionObserver' in window) {
    const hObs = new IntersectionObserver((entries) => {
      entries.forEach((en) => {
        if (en.isIntersecting) { scrambleHeading(en.target); hObs.unobserve(en.target); }
      });
    }, { threshold: 0.25 });
    document.querySelectorAll('main h2').forEach((h) => hObs.observe(h));
  }

})();

// Real-time Project Motion Canvases (AegisScan, StudyHive, DineDash)
(() => {
  const canvases = Array.from(document.querySelectorAll('canvas.project-motion'));
  if (!canvases.length) return;
  const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  let t = 0;

  function resizeAll() {
    canvases.forEach((cv) => {
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      cv.width = Math.max(1, cv.clientWidth * dpr);
      cv.height = Math.max(1, cv.clientHeight * dpr);
      cv._ctx = cv.getContext('2d');
      if (cv._ctx) cv._ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    });
  }
  resizeAll();
  window.addEventListener('resize', resizeAll);

  function drawAegis(ctx, w, h, time) {
    ctx.clearRect(0, 0, w, h);
    // Subtle code lines
    for (let i = 0; i < 8; i++) {
      const y = 48 + i * 24;
      const lw = 90 + ((i * 53) % 140);
      ctx.fillStyle = i === 3 ? 'rgba(255, 94, 91, 0.45)' : 'rgba(212, 255, 63, 0.22)';
      ctx.fillRect(36, y, lw, 6);
    }
    // Moving laser scan line
    const scanY = 30 + ((Math.sin(time * 0.03) + 1) / 2) * (h - 60);
    const grad = ctx.createLinearGradient(0, scanY - 24, 0, scanY + 24);
    grad.addColorStop(0, 'rgba(212, 255, 63, 0)');
    grad.addColorStop(0.5, 'rgba(212, 255, 63, 0.35)');
    grad.addColorStop(1, 'rgba(212, 255, 63, 0)');
    ctx.fillStyle = grad;
    ctx.fillRect(0, scanY - 24, w, 48);
    ctx.fillStyle = '#d4ff3f';
    ctx.fillRect(0, scanY, w, 1.5);
    // Live status pill
    ctx.font = '600 11px monospace';
    ctx.fillStyle = '#d4ff3f';
    ctx.fillText('AST_SCAN // ACTIVE', w - 145, 28);
  }

  function drawStudy(ctx, w, h, time) {
    ctx.clearRect(0, 0, w, h);
    const nodes = [
      { x: w * 0.28, y: h * 0.42, r: 6, label: 'NOTES' },
      { x: w * 0.52, y: h * 0.30, r: 8, label: 'GEMINI' },
      { x: w * 0.72, y: h * 0.52, r: 6, label: 'TAGS' },
      { x: w * 0.45, y: h * 0.68, r: 5, label: 'SYNC' }
    ];
    nodes.forEach((n, i) => {
      n.dx = n.x + Math.sin(time * 0.025 + i * 1.6) * 10;
      n.dy = n.y + Math.cos(time * 0.02 + i * 1.2) * 8;
    });
    ctx.strokeStyle = 'rgba(139, 92, 246, 0.45)';
    ctx.lineWidth = 1.2;
    for (let i = 0; i < nodes.length; i++) {
      for (let j = i + 1; j < nodes.length; j++) {
        ctx.beginPath(); ctx.moveTo(nodes[i].dx, nodes[i].dy); ctx.lineTo(nodes[j].dx, nodes[j].dy); ctx.stroke();
      }
    }
    nodes.forEach((n) => {
      ctx.beginPath(); ctx.arc(n.dx, n.dy, n.r, 0, Math.PI * 2);
      ctx.fillStyle = '#a78bfa'; ctx.fill();
      ctx.font = '600 10px monospace'; ctx.fillStyle = '#e9d5ff';
      ctx.fillText(n.label, n.dx + 10, n.dy + 4);
    });
  }

  function drawDine(ctx, w, h, time) {
    ctx.clearRect(0, 0, w, h);
    const ax = w * 0.2, ay = h * 0.62, bx = w * 0.8, by = h * 0.38, cx = w * 0.5, cy = h * 0.22;
    ctx.strokeStyle = 'rgba(0, 229, 255, 0.38)';
    ctx.lineWidth = 1.8;
    ctx.beginPath(); ctx.moveTo(ax, ay); ctx.quadraticCurveTo(cx, cy, bx, by); ctx.stroke();
    const p = (time * 0.008) % 1;
    const inv = 1 - p;
    const px = inv * inv * ax + 2 * inv * p * cx + p * p * bx;
    const py = inv * inv * ay + 2 * inv * p * cy + p * p * by;
    ctx.beginPath(); ctx.arc(px, py, 5, 0, Math.PI * 2);
    ctx.fillStyle = '#00e5ff'; ctx.fill();
    ctx.font = '600 11px monospace';
    ctx.fillStyle = '#00e5ff';
    ctx.fillText('SQL_LATENCY: 3.8ms', w - 155, 28);
  }

  function loop() {
    canvases.forEach((cv) => {
      const ctx = cv._ctx;
      if (!ctx) return;
      const w = cv.clientWidth, h = cv.clientHeight;
      const kind = cv.dataset.motion;
      if (kind === 'aegis') drawAegis(ctx, w, h, t);
      else if (kind === 'study') drawStudy(ctx, w, h, t);
      else if (kind === 'dine') drawDine(ctx, w, h, t);
    });
    t++;
    if (!reduced) requestAnimationFrame(loop);
  }
  loop();
})();


// Projects & Architecture: Click anywhere on card or toggle bar to expand/collapse
(() => {
  function toggleCard(card) {
    if (!card) return;
    const btn = card.querySelector('.arch-toggle');
    const drawer = card.querySelector('.arch-drawer');
    const label = btn && btn.querySelector('.arch-toggle-label');
    const chev = btn && btn.querySelector('.arch-chevron');
    if (!drawer) return;
    const open = drawer.hasAttribute('hidden');
    if (open) {
      drawer.removeAttribute('hidden');
      if (btn) btn.setAttribute('aria-expanded', 'true');
      if (label) label.textContent = '[-] COLLAPSE_ARCHITECTURE';
      if (chev) chev.textContent = '^';
      card.style.borderColor = 'rgba(212,255,63,0.55)';
    } else {
      drawer.setAttribute('hidden', '');
      if (btn) btn.setAttribute('aria-expanded', 'false');
      if (label) label.textContent = '[+] INSPECT_ARCHITECTURE';
      if (chev) chev.textContent = 'v';
      card.style.borderColor = 'rgba(255,255,255,0.12)';
    }
  }

  document.querySelectorAll('.arch-card').forEach((card) => {
    card.style.cursor = 'pointer';
    card.addEventListener('click', (e) => {
      if (e.target.closest('a')) return;
      if (e.target.closest('.arch-drawer')) return;
      toggleCard(card);
    });
  });

  const canvases = Array.from(document.querySelectorAll('canvas.arch-telemetry'));
  if (!canvases.length) return;
  const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  let t = 0;

  function resizeAll() {
    canvases.forEach((cv) => {
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      cv.width = Math.max(1, cv.clientWidth * dpr);
      cv.height = Math.max(1, cv.clientHeight * dpr);
      cv._ctx = cv.getContext('2d');
      if (cv._ctx) cv._ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    });
  }
  resizeAll();
  window.addEventListener('resize', resizeAll);

  function drawGrid(ctx, w, h) {
    ctx.strokeStyle = 'rgba(255,255,255,0.04)';
    ctx.lineWidth = 1;
    for (let x = 0; x < w; x += 22) { ctx.beginPath(); ctx.moveTo(x, 0); ctx.lineTo(x, h); ctx.stroke(); }
    for (let y = 0; y < h; y += 22) { ctx.beginPath(); ctx.moveTo(0, y); ctx.lineTo(w, y); ctx.stroke(); }
  }

  function drawPhish(ctx, w, h, time) {
    ctx.clearRect(0, 0, w, h);
    drawGrid(ctx, w, h);

    // URL Bar being scanned
    ctx.strokeStyle = 'rgba(255,255,255,0.18)';
    ctx.fillStyle = 'rgba(255,255,255,0.04)';
    ctx.fillRect(14, 16, w - 28, 26);
    ctx.strokeRect(14, 16, w - 28, 26);
    ctx.font = '600 10px monospace';
    ctx.fillStyle = '#e2e8f0';
    ctx.fillText('https://login-verify-sec[.]xyz/auth', 22, 33);

    // Sweeping laser across URL bar
    const sweepX = 16 + ((time * 2.1) % (w - 32));
    ctx.fillStyle = 'rgba(245,158,11,0.35)';
    ctx.fillRect(sweepX - 8, 16, 16, 26);
    ctx.fillStyle = '#f59e0b';
    ctx.fillRect(sweepX, 16, 2, 26);

    // Heuristic check bars
    const checks = [
      { label: 'LOOKALIKE', pct: 0.92, col: '#f59e0b' },
      { label: 'SSL_TRUST', pct: 0.28, col: '#d4ff3f' },
      { label: 'DOM_FORM', pct: 0.84, col: '#ef4444' }
    ];
    checks.forEach((chk, i) => {
      const y = 58 + i * 22;
      ctx.font = '600 9px monospace';
      ctx.fillStyle = 'rgba(255,255,255,0.65)';
      ctx.fillText(chk.label, 14, y + 8);
      ctx.fillStyle = 'rgba(255,255,255,0.08)';
      ctx.fillRect(82, y, w - 102, 8);
      const anim = chk.pct * (0.85 + 0.15 * Math.sin(time * 0.06 + i));
      ctx.fillStyle = chk.col;
      ctx.fillRect(82, y, (w - 102) * anim, 8);
    });

    ctx.font = '600 10px monospace';
    ctx.fillStyle = '#f59e0b';
    ctx.fillText('RISK: HIGH · PHISHING INDICATORS FOUND', 14, h - 10);
  }

  function drawStudy(ctx, w, h, time) {
    ctx.clearRect(0, 0, w, h);
    drawGrid(ctx, w, h);
    const cx = w * 0.5, cy = h * 0.46;
    const items = ['NOTES', 'PDF', 'GEMINI', 'TAGS', 'LABS'];
    const pts = items.map((label, i) => {
      const a = (i / items.length) * Math.PI * 2 + time * 0.012;
      return { x: cx + Math.cos(a) * (w * 0.28), y: cy + Math.sin(a) * (h * 0.27), label };
    });

    // Connections + flowing sync packets
    pts.forEach((p, i) => {
      ctx.strokeStyle = 'rgba(139,92,246,0.38)';
      ctx.lineWidth = 1.2;
      ctx.beginPath(); ctx.moveTo(cx, cy); ctx.lineTo(p.x, p.y); ctx.stroke();
      const frac = ((time * 0.018 + i * 0.22) % 1);
      const px = cx + (p.x - cx) * frac, py = cy + (p.y - cy) * frac;
      ctx.fillStyle = '#65eedc';
      ctx.beginPath(); ctx.arc(px, py, 2.3, 0, Math.PI * 2); ctx.fill();
    });

    // Center StudyHive Hub
    ctx.fillStyle = 'rgba(139,92,246,0.22)';
    ctx.strokeStyle = '#a78bfa';
    ctx.beginPath(); ctx.arc(cx, cy, 18, 0, Math.PI * 2); ctx.fill(); ctx.stroke();
    ctx.font = '700 9px monospace';
    ctx.fillStyle = '#e9d5ff';
    ctx.fillText('HIVE', cx - 12, cy + 3);

    pts.forEach((p) => {
      ctx.fillStyle = '#0f172a';
      ctx.strokeStyle = '#65eedc';
      ctx.beginPath(); ctx.arc(p.x, p.y, 5, 0, Math.PI * 2); ctx.fill(); ctx.stroke();
      ctx.font = '600 9px monospace';
      ctx.fillStyle = '#cbd5e1';
      ctx.fillText(p.label, p.x + 8, p.y + 3);
    });

    ctx.font = '600 10px monospace';
    ctx.fillStyle = 'rgba(255,255,255,0.6)';
    ctx.fillText('REAL-TIME COLLAB · TOPIC INDEXING', 14, h - 10);
  }

  function drawDine(ctx, w, h, time) {
    ctx.clearRect(0, 0, w, h);
    drawGrid(ctx, w, h);

    const kx = w * 0.18, ky = h * 0.56;
    const cx = w * 0.50, cy = h * 0.20;
    const ux = w * 0.82, uy = h * 0.56;

    // Dashed delivery route arc
    ctx.save();
    ctx.setLineDash([5, 5]);
    ctx.lineDashOffset = -time * 0.7;
    ctx.strokeStyle = 'rgba(101,238,220,0.45)';
    ctx.lineWidth = 1.6;
    ctx.beginPath();
    ctx.moveTo(kx, ky);
    ctx.quadraticCurveTo(cx, cy, ux, uy);
    ctx.stroke();
    ctx.restore();

    // Kitchen Node (left)
    ctx.fillStyle = 'rgba(245,158,11,0.16)';
    ctx.strokeStyle = '#f59e0b';
    ctx.beginPath(); ctx.arc(kx, ky, 15, 0, Math.PI * 2); ctx.fill(); ctx.stroke();
    ctx.font = '700 9px monospace';
    ctx.fillStyle = '#f59e0b';
    ctx.fillText('KITCHEN', kx - 21, ky + 27);

    // Customer Node (right) with pulsing ring
    const ringR = 15 + Math.sin(time * 0.08) * 3;
    ctx.strokeStyle = 'rgba(101,238,220,0.45)';
    ctx.beginPath(); ctx.arc(ux, uy, ringR, 0, Math.PI * 2); ctx.stroke();
    ctx.fillStyle = 'rgba(101,238,220,0.18)';
    ctx.strokeStyle = '#65eedc';
    ctx.beginPath(); ctx.arc(ux, uy, 14, 0, Math.PI * 2); ctx.fill(); ctx.stroke();
    ctx.fillStyle = '#65eedc';
    ctx.fillText('CUSTOMER', ux - 24, uy + 27);

    // Travelling Order Package along the curve
    const p = (time * 0.008) % 1;
    const inv = 1 - p;
    const px = inv * inv * kx + 2 * inv * p * cx + p * p * ux;
    const py = inv * inv * ky + 2 * inv * p * cy + p * p * uy;

    ctx.fillStyle = '#d4ff3f';
    ctx.shadowBlur = 10;
    ctx.shadowColor = '#d4ff3f';
    ctx.beginPath(); ctx.arc(px, py, 5.5, 0, Math.PI * 2); ctx.fill();
    ctx.shadowBlur = 0;

    ctx.font = '600 9px monospace';
    ctx.fillStyle = '#d4ff3f';
    ctx.fillText('ORDER #1042', px - 28, py - 12);

    ctx.font = '600 10px monospace';
    ctx.fillStyle = 'rgba(255,255,255,0.6)';
    ctx.fillText('DISPATCHING · UPI/CARD · 3.8ms SQL', 14, h - 10);
  }

  function drawCampus(ctx, w, h, time) {
    ctx.clearRect(0, 0, w, h);
    drawGrid(ctx, w, h);
    const cx = w * 0.5, cy = h * 0.46;

    // Expanding broadcast signal rings
    for (let r = 0; r < 3; r++) {
      const radius = 14 + ((time * 0.7 + r * 26) % 72);
      const alpha = Math.max(0, 1 - radius / 86) * 0.55;
      ctx.strokeStyle = `rgba(101,238,220,${alpha.toFixed(2)})`;
      ctx.lineWidth = 1.2;
      ctx.beginPath(); ctx.arc(cx, cy, radius, 0, Math.PI * 2); ctx.stroke();
    }

    const targets = [
      { x: w * 0.20, y: h * 0.28, label: 'CLUBS', col: '#d4ff3f' },
      { x: w * 0.80, y: h * 0.28, label: 'HACKS', col: '#f59e0b' },
      { x: w * 0.20, y: h * 0.68, label: 'TALKS', col: '#65eedc' },
      { x: w * 0.80, y: h * 0.68, label: 'FESTS', col: '#c4b5fd' }
    ];
    targets.forEach((tg) => {
      ctx.strokeStyle = 'rgba(255,255,255,0.14)';
      ctx.beginPath(); ctx.moveTo(cx, cy); ctx.lineTo(tg.x, tg.y); ctx.stroke();
      ctx.fillStyle = tg.col;
      ctx.beginPath(); ctx.arc(tg.x, tg.y, 4.5, 0, Math.PI * 2); ctx.fill();
      ctx.font = '600 9px monospace';
      ctx.fillText(tg.label, tg.x - 14, tg.y - 9);
    });

    ctx.fillStyle = 'rgba(212,255,63,0.2)';
    ctx.strokeStyle = '#d4ff3f';
    ctx.beginPath(); ctx.arc(cx, cy, 14, 0, Math.PI * 2); ctx.fill(); ctx.stroke();
    ctx.font = '700 8px monospace';
    ctx.fillStyle = '#d4ff3f';
    ctx.fillText('BUZZ', cx - 11, cy + 3);

    ctx.font = '600 10px monospace';
    ctx.fillStyle = 'rgba(255,255,255,0.6)';
    ctx.fillText('ALL CAMPUS EVENTS · ONE APP', 14, h - 10);
  }

  function loop() {
    canvases.forEach((cv) => {
      const ctx = cv._ctx;
      if (!ctx) return;
      const w = cv.clientWidth, h = cv.clientHeight;
      const k = cv.dataset.telemetry;
      if (k === 'phish') drawPhish(ctx, w, h, t);
      else if (k === 'study') drawStudy(ctx, w, h, t);
      else if (k === 'dine') drawDine(ctx, w, h, t);
      else if (k === 'campus') drawCampus(ctx, w, h, t);
    });
    t++;
    if (!reduced) requestAnimationFrame(loop);
  }
  loop();
})();

