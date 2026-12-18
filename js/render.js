/**
 * ============================================================================
 * CYBER BRUTALISM PORTFOLIO RENDERER & EFFECTS (js/render.js)
 * ============================================================================
 */
(function () {
  const data = window.PORTFOLIO_DATA;
  if (!data) {
    console.error("PORTFOLIO_DATA not found.");
    return;
  }

  function esc(str) {
    if (str === undefined || str === null) return "";
    return String(str)
      .replace(/&/g, "&amp;")
      .replace(/</g, "&lt;")
      .replace(/>/g, "&gt;")
      .replace(/"/g, "&quot;")
      .replace(/'/g, "&#39;");
  }

  // ==========================================================================
  // 1. LIVE SYS.TIME CLOCK
  // ==========================================================================
  const sysTimeEl = document.getElementById("live-sys-time");
  function updateClock() {
    if (!sysTimeEl) return;
    const now = new Date();
    const hh = String(now.getHours()).padStart(2, "0");
    const mm = String(now.getMinutes()).padStart(2, "0");
    const ss = String(now.getSeconds()).padStart(2, "0");
    sysTimeEl.textContent = `${hh}:${mm}:${ss} IST`;
  }
  updateClock();
  setInterval(updateClock, 1000);

  // ==========================================================================
  // 2. HERO & ABOUT
  // ==========================================================================
  if (data.personal) {
    document.title = data.personal.pageTitle || document.title;
  }
  if (data.hero) {
    const sub = document.getElementById("hero-subheadline");
    if (sub) sub.textContent = data.hero.subheadline;
  }

  if (data.about) {
    const bio = document.getElementById("about-bio");
    if (bio && Array.isArray(data.about.paragraphs)) {
      bio.textContent = data.about.paragraphs.join(" ");
    }
    const obj = document.getElementById("about-objective");
    if (obj && data.about.objective) {
      obj.textContent = data.about.objective.text;
    }

    const principlesGrid = document.getElementById("about-principles-grid");
    if (principlesGrid && Array.isArray(data.about.quickFacts)) {
      const icons = ["school", "location_on", "verified", "security"];
      principlesGrid.innerHTML = data.about.quickFacts
        .map(
          (fact, i) => `
          <div class="cyber-card bg-cyber-surface dark:bg-cyber-dark-surface border border-black/10 dark:border-white/10 rounded-sm p-5">
            <span class="material-symbols-outlined text-[22px] text-electric-violet dark:text-acid-lime mb-3 block">${icons[i % icons.length]}</span>
            <div class="font-mono text-xs font-bold uppercase mb-1">${esc(fact.label)}</div>
            <div class="font-body text-xs text-cyber-muted dark:text-zinc-400">${esc(fact.value)}</div>
          </div>`
        )
        .join("");
    }
  }

  // ==========================================================================
  // 3. PROJECTS (#projects)
  // ==========================================================================
  if (data.projects) {
    const filterBar = document.getElementById("project-filters");
    if (filterBar && Array.isArray(data.projects.filters)) {
      filterBar.innerHTML = data.projects.filters
        .map((f, idx) => {
          const active = idx === 0;
          const cls = active
            ? "project-filter-btn px-3 py-1.5 bg-cyber-ink dark:bg-acid-lime text-white dark:text-cyber-ink font-mono text-xs uppercase rounded-sm"
            : "project-filter-btn px-3 py-1.5 bg-cyber-surface dark:bg-cyber-dark-surface border border-black/15 dark:border-white/15 font-mono text-xs uppercase rounded-sm hover:border-electric-violet";
          return `<button type="button" role="tab" aria-selected="${active}" data-filter="${esc(f.key)}" class="${cls}">${esc(f.label)}</button>`;
        })
        .join("");
    }

    const projectsGrid = document.getElementById("projects-grid");
    if (projectsGrid && Array.isArray(data.projects.items)) {
      projectsGrid.innerHTML = data.projects.items
        .map(
          (proj, idx) => `
          <article class="project-card cyber-card bg-cyber-surface dark:bg-cyber-dark-surface border border-black/10 dark:border-white/10 rounded-sm p-6 flex flex-col justify-between" data-category="${esc(proj.category)}">
            <div>
              <div class="flex items-center justify-between font-mono text-[11px] text-cyber-muted dark:text-zinc-400 mb-3">
                <span>${esc(proj.code)}</span>
                <span class="px-2 py-0.5 bg-electric-violet/10 dark:bg-acid-lime/15 text-electric-violet dark:text-acid-lime rounded-sm uppercase">${esc(proj.categoryLabel)}</span>
              </div>
              <h3 class="font-headline text-lg font-bold mb-2">${esc(proj.title)}</h3>
              <p class="font-body text-xs text-cyber-muted dark:text-zinc-400 mb-4 leading-relaxed">${esc(proj.summary)}</p>
              <div class="flex flex-wrap gap-1.5 mb-4">
                ${(proj.stack || [])
                  .map((t) => `<span class="px-2 py-0.5 border border-black/10 dark:border-white/10 font-mono text-[10px] rounded-sm">${esc(t)}</span>`)
                  .join("")}
              </div>
            </div>
            <div class="pt-3 border-t border-black/10 dark:border-white/10 flex items-center justify-between font-mono text-xs">
              <a href="${esc(proj.repoUrl || "#")}" target="_blank" rel="noopener noreferrer" class="underline underline-offset-4 hover:text-electric-violet dark:hover:text-acid-lime">GITHUB ↗</a>
              <button type="button" class="case-study-btn px-3 py-1 border border-black/15 dark:border-white/15 rounded-sm hover:bg-cyber-ink hover:text-white dark:hover:bg-acid-lime dark:hover:text-cyber-ink transition-colors" data-project-index="${idx}">
                CASE STUDY
              </button>
            </div>
          </article>`
        )
        .join("");
    }
  }

  // ==========================================================================
  // 4. EXPERIENCE & EDUCATION (/04)
  // ==========================================================================
  const expList = document.getElementById("experience-list");
  if (expList) {
    const expHtml = (data.experience?.items || [])
      .map(
        (exp) => `
        <div class="border-l-2 border-electric-violet dark:border-acid-lime pl-3">
          <div class="font-mono text-[10px] text-electric-violet dark:text-acid-lime">${esc(exp.period)}</div>
          <div class="font-headline text-sm font-bold">${esc(exp.role)}</div>
          <div class="font-mono text-[11px] text-cyber-muted dark:text-zinc-400">${esc(exp.organization)}</div>
        </div>`
      )
      .join("");

    const eduHtml = (data.education?.items || [])
      .map(
        (edu) => `
        <div class="border-l-2 border-black/20 dark:border-white/20 pl-3">
          <div class="font-mono text-[10px] text-cyber-muted dark:text-zinc-400">${esc(edu.period)}</div>
          <div class="font-headline text-sm font-bold">${esc(edu.degree)}</div>
          <div class="font-mono text-[11px] text-cyber-muted dark:text-zinc-400">${esc(edu.institution)} • ${esc(edu.details)}</div>
        </div>`
      )
      .join("");

    expList.innerHTML = expHtml + eduHtml;
  }

  // ==========================================================================
  // 5. SYSTEM STATUS / SKILLS (/05)
  // ==========================================================================
  const skillsBars = document.getElementById("skills-bars");
  if (skillsBars && data.skills && Array.isArray(data.skills.categories)) {
    const levels = [88, 84, 78];
    skillsBars.innerHTML = data.skills.categories
      .map((cat, i) => {
        const pct = levels[i % levels.length];
        return `
        <div>
          <div class="flex items-center justify-between font-mono text-[11px] mb-1">
            <span class="uppercase font-semibold">${esc(cat.title)}</span>
            <span class="text-electric-violet dark:text-acid-lime">${pct}%</span>
          </div>
          <div class="w-full h-2 bg-black/10 dark:bg-white/10 rounded-sm overflow-hidden mb-1.5">
            <div class="h-full bg-electric-violet dark:bg-acid-lime" style="width: ${pct}%"></div>
          </div>
          <div class="font-mono text-[10px] text-cyber-muted dark:text-zinc-400">${(cat.items || []).map(esc).join(" • ")}</div>
        </div>`;
      })
      .join("");
  }

  // ==========================================================================
  // 6. DIRECT TRANSMISSION / CONTACT (/06)
  // ==========================================================================
  const contactDetails = document.getElementById("contact-details");
  if (contactDetails && data.contact) {
    const github = (data.contact.socials || []).find((s) => s.label.toUpperCase().includes("GITHUB"));
    const linkedin = (data.contact.socials || []).find((s) => s.label.toUpperCase().includes("LINKEDIN"));
    contactDetails.innerHTML = `
      <div><span class="text-cyber-muted dark:text-zinc-400">EMAIL:</span> <a href="mailto:${esc(data.contact.email)}" class="underline">${esc(data.contact.email)}</a></div>
      <div><span class="text-cyber-muted dark:text-zinc-400">LOC:</span> ${esc(data.personal?.location || "")}</div>
      ${github ? `<div><span class="text-cyber-muted dark:text-zinc-400">GITHUB:</span> <a href="${esc(github.url)}" target="_blank" rel="noopener noreferrer" class="underline">Hitheshk-06 ↗</a></div>` : ""}
      ${linkedin ? `<div><span class="text-cyber-muted dark:text-zinc-400">LINKEDIN:</span> <a href="${esc(linkedin.url)}" target="_blank" rel="noopener noreferrer" class="underline">Profile ↗</a></div>` : ""}
    `;
  }

  const footerSocials = document.getElementById("footer-socials");
  if (footerSocials && data.contact && Array.isArray(data.contact.socials)) {
    footerSocials.innerHTML = data.contact.socials
      .map((s) => `<a href="${esc(s.url)}" target="_blank" rel="noopener noreferrer" class="hover:text-electric-violet dark:hover:text-acid-lime">${esc(s.label)}</a>`)
      .join("");
  }

  // ==========================================================================
  // 7. CERTIFICATIONS & ACHIEVEMENTS (/07)
  // ==========================================================================
  const certsGrid = document.getElementById("certs-grid");
  if (certsGrid) {
    const certCards = (data.certifications?.items || []).map(
      (c) => `
      <div class="cyber-card bg-cyber-surface dark:bg-cyber-dark-surface border border-black/10 dark:border-white/10 rounded-sm p-4">
        <div class="font-mono text-[10px] text-electric-violet dark:text-acid-lime mb-1">${esc(c.code)} • ${esc(c.date)}</div>
        <div class="font-headline text-sm font-bold mb-1">${esc(c.title)}</div>
        <div class="font-mono text-[11px] text-cyber-muted dark:text-zinc-400">${esc(c.issuer)}</div>
      </div>`
    );
    const achCards = (data.achievements?.items || []).map(
      (a) => `
      <div class="cyber-card bg-cyber-surface dark:bg-cyber-dark-surface border border-black/10 dark:border-white/10 rounded-sm p-4">
        <div class="font-mono text-[10px] text-electric-violet dark:text-acid-lime mb-1">ACH_${esc(a.badge)}</div>
        <div class="font-headline text-sm font-bold mb-1">${esc(a.title)}</div>
        <div class="font-body text-xs text-cyber-muted dark:text-zinc-400">${esc(a.description)}</div>
      </div>`
    );
    certsGrid.innerHTML = [...certCards, ...achCards].join("");
  }

  // ==========================================================================
  // 8. RESUME (/08)
  // ==========================================================================
  if (data.resume) {
    const rDesc = document.getElementById("resume-desc");
    if (rDesc) rDesc.textContent = data.resume.description;
  }

  // ==========================================================================
  // 9. GENERATIVE CYBER-MATRIX CANVAS (Hero Right Visual)
  // ==========================================================================
  const canvas = document.getElementById("cyber-matrix-canvas");
  if (canvas && canvas.getContext) {
    const ctx = canvas.getContext("2d");
    let frame = 0;

    function resizeCanvas() {
      canvas.width = canvas.clientWidth;
      canvas.height = canvas.clientHeight;
    }
    resizeCanvas();
    window.addEventListener("resize", resizeCanvas);

    function drawMatrix() {
      const w = canvas.width;
      const h = canvas.height;
      ctx.clearRect(0, 0, w, h);

      const isDark = document.documentElement.classList.contains("dark");
      const size = 22;
      const cols = Math.floor(w / size);
      const rows = Math.floor(h / size);
      const cx = cols / 2;
      const cy = rows / 2;

      for (let y = 1; y < rows - 1; y++) {
        for (let x = 2; x < cols - 2; x++) {
          const dx = (x - cx) / (cols * 0.35);
          const dy = (y - cy) / (rows * 0.4);
          const dist = Math.sqrt(dx * dx + dy * dy);
          const wave = Math.sin(dist * 3.5 - frame * 0.04) * 0.5 + 0.5;

          if (dist < 1.05 && wave > 0.25) {
            const rand = Math.sin(x * 12.9898 + y * 78.233 + Math.floor(frame / 18)) * 43758.5453;
            const frac = rand - Math.floor(rand);

            if (frac > 0.92) {
              ctx.fillStyle = "#D4FF3F"; // acid-lime
            } else if (frac > 0.80) {
              ctx.fillStyle = "#8B5CF6"; // electric-violet
            } else {
              const shade = isDark
                ? `rgba(255,255,255,${(0.12 + wave * 0.45).toFixed(2)})`
                : `rgba(16,16,20,${(0.12 + wave * 0.65).toFixed(2)})`;
              ctx.fillStyle = shade;
            }
            ctx.fillRect(x * size + 1, y * size + 1, size - 2, size - 2);
          }
        }
      }
      frame++;
      requestAnimationFrame(drawMatrix);
    }
    drawMatrix();
  }

  // ==========================================================================
  // 10. TEXT SCRAMBLE & DECRYPTION EFFECT ON SCROLL
  // ==========================================================================
  const CHARS = "ABCDEFGHIJKLMNOPQRSTUVWXYZ0123456789!@#$%&*";
  function scrambleElement(el) {
    if (el.dataset.scrambled === "true") return;
    el.dataset.scrambled = "true";
    const original = el.textContent;
    let iteration = 0;
    const interval = setInterval(() => {
      el.textContent = original
        .split("")
        .map((char, idx) => {
          if (char === " " || char === "\n") return char;
          if (idx < iteration) return original[idx];
          return CHARS[Math.floor(Math.random() * CHARS.length)];
        })
        .join("");
      if (iteration >= original.length) {
        clearInterval(interval);
        el.textContent = original;
      }
      iteration += Math.max(1, original.length / 18);
    }, 28);
  }

  if ("IntersectionObserver" in window) {
    const scrambleObserver = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            scrambleElement(entry.target);
            scrambleObserver.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.2 }
    );
    document.querySelectorAll(".scramble-text").forEach((el) => scrambleObserver.observe(el));

    const revealObserver = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.remove("is-hidden-init");
            revealObserver.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.08 }
    );
    document.querySelectorAll(".reveal-section").forEach((sec) => revealObserver.observe(sec));
  }

  // ==========================================================================
  // 11. INTERACTIVE CONTROLS (Theme, Mobile Nav, Filters, Modals, Spotlight)
  // ==========================================================================
  const htmlEl = document.documentElement;
  const themeBtn = document.getElementById("theme-toggle");
  const themeIcon = document.getElementById("theme-icon");

  // Always start in Dark Mode (#080C14) by default
  htmlEl.classList.add("dark");
  if (themeIcon) themeIcon.textContent = "light_mode";

  if (themeBtn) {
    themeBtn.addEventListener("click", () => {
      const isDark = htmlEl.classList.toggle("dark");
      if (themeIcon) themeIcon.textContent = isDark ? "light_mode" : "dark_mode";
      try {
        localStorage.setItem("portfolio-theme", isDark ? "dark" : "light");
      } catch (e) {}
    });
  }

  // Mobile Menu
  const mobileBtn = document.getElementById("mobile-menu-btn");
  const mobileDrawer = document.getElementById("mobile-nav-drawer");
  if (mobileBtn && mobileDrawer) {
    mobileBtn.addEventListener("click", () => {
      const isHidden = mobileDrawer.hasAttribute("hidden");
      if (isHidden) mobileDrawer.removeAttribute("hidden");
      else mobileDrawer.setAttribute("hidden", "");
    });
    document.querySelectorAll(".mobile-nav-link").forEach((l) =>
      l.addEventListener("click", () => mobileDrawer.setAttribute("hidden", ""))
    );
  }

  // Project Filters
  const filterBtns = document.querySelectorAll(".project-filter-btn");
  const projectCards = document.querySelectorAll(".project-card");
  filterBtns.forEach((btn) => {
    btn.addEventListener("click", () => {
      const filter = btn.getAttribute("data-filter");
      filterBtns.forEach((b) => {
        b.setAttribute("aria-selected", "false");
        b.className = "project-filter-btn px-3 py-1.5 bg-cyber-surface dark:bg-cyber-dark-surface border border-black/15 dark:border-white/15 font-mono text-xs uppercase rounded-sm hover:border-electric-violet";
      });
      btn.setAttribute("aria-selected", "true");
      btn.className = "project-filter-btn px-3 py-1.5 bg-cyber-ink dark:bg-acid-lime text-white dark:text-cyber-ink font-mono text-xs uppercase rounded-sm";
      projectCards.forEach((card) => {
        if (filter === "all" || card.getAttribute("data-category") === filter) card.removeAttribute("hidden");
        else card.setAttribute("hidden", "");
      });
    });
  });

  // Modal
  const modal = document.getElementById("detail-modal");
  const modalTitle = document.getElementById("modal-title");
  const modalEyebrow = document.getElementById("modal-eyebrow");
  const modalBody = document.getElementById("modal-body");
  const modalCloseBtn = document.getElementById("modal-close-btn");

  function openModal(eyebrow, title, bodyHtml) {
    if (!modal) return;
    if (modalEyebrow) modalEyebrow.textContent = eyebrow;
    if (modalTitle) modalTitle.textContent = title;
    if (modalBody) modalBody.innerHTML = bodyHtml;
    modal.removeAttribute("hidden");
  }

  document.querySelectorAll(".case-study-btn").forEach((btn) => {
    btn.addEventListener("click", () => {
      const idx = Number(btn.getAttribute("data-project-index"));
      const proj = data.projects?.items?.[idx];
      if (!proj) return;
      openModal(
        "CASE STUDY // EXPANDED VIEW",
        proj.caseStudyTitle || proj.title,
        `<p class="mb-4 leading-relaxed">${esc(proj.caseStudyDetails || proj.summary)}</p>
         <a href="${esc(proj.repoUrl || "#")}" target="_blank" rel="noopener noreferrer" class="font-mono text-xs uppercase underline text-electric-violet dark:text-acid-lime">VIEW GITHUB REPOSITORY ↗</a>`
      );
    });
  });

  function openResumeModal() {
    const pdfPath = data.assets?.resumePdfPath;
    if (pdfPath) {
      openModal(
        "CURRICULUM VITAE // PREVIEW",
        data.personal?.fullName || "Resume",
        `<iframe src="${esc(pdfPath)}#toolbar=0&navpanes=0&view=FitH" class="w-full h-[70vh] rounded-sm border-0"></iframe>`
      );
    }
  }

  const viewResumeBtn = document.getElementById("view-resume-btn");
  const heroViewResumeBtn = document.getElementById("hero-view-resume-btn");
  if (viewResumeBtn) viewResumeBtn.addEventListener("click", openResumeModal);
  if (heroViewResumeBtn) heroViewResumeBtn.addEventListener("click", openResumeModal);

  const downloadPdfBtn = document.getElementById("download-pdf-btn");
  const resumeFeedback = document.getElementById("resume-feedback");
  if (downloadPdfBtn) {
    downloadPdfBtn.addEventListener("click", () => {
      const pdfPath = data.assets?.resumePdfPath;
      if (pdfPath) {
        const a = document.createElement("a");
        a.href = pdfPath;
        a.download = data.assets?.resumeFileName || "Resume.pdf";
        document.body.appendChild(a);
        a.click();
        document.body.removeChild(a);
        if (resumeFeedback) {
          resumeFeedback.textContent = "Downloading resume PDF...";
          resumeFeedback.removeAttribute("hidden");
        }
      }
    });
  }

  if (modalCloseBtn && modal) {
    modalCloseBtn.addEventListener("click", () => modal.setAttribute("hidden", ""));
    modal.addEventListener("click", (e) => {
      if (e.target === modal) modal.setAttribute("hidden", "");
    });
  }

  // Contact Form
  const contactForm = document.getElementById("contact-form");
  const contactStatus = document.getElementById("contact-status");
  if (contactForm && contactStatus) {
    contactForm.addEventListener("submit", (e) => {
      e.preventDefault();
      contactStatus.textContent = "Transmission logged locally — connect Formspree for live delivery.";
      contactStatus.removeAttribute("hidden");
      contactForm.reset();
    });
  }

  // Cursor Spotlight & Scroll Progress Bar
  const spotlight = document.createElement("div");
  spotlight.id = "cursor-spotlight";
  spotlight.setAttribute("aria-hidden", "true");
  document.body.appendChild(spotlight);

  const progressBar = document.createElement("div");
  progressBar.id = "scroll-progress";
  progressBar.setAttribute("aria-hidden", "true");
  document.body.appendChild(progressBar);

  window.addEventListener("mousemove", (e) => {
    spotlight.style.setProperty("--mouse-x", e.clientX + "px");
    spotlight.style.setProperty("--mouse-y", e.clientY + "px");
  });

  window.addEventListener(
    "scroll",
    () => {
      const scrollTop = window.scrollY || document.documentElement.scrollTop;
      const docHeight = document.documentElement.scrollHeight - window.innerHeight;
      const pct = docHeight > 0 ? Math.min(100, (scrollTop / docHeight) * 100) : 0;
      progressBar.style.width = pct + "%";
    },
    { passive: true }
  );
})();
